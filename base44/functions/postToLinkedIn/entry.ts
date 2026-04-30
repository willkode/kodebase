import { createClientFromRequest } from 'npm:@base44/sdk@0.8.21';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    if (user?.role !== 'admin') {
      return Response.json({ error: 'Forbidden: Admin access required' }, { status: 403 });
    }

    const { postId, content, image_url, target } = await req.json();
    if (!content) {
      return Response.json({ error: 'Content is required' }, { status: 400 });
    }

    const postTarget = target === 'company' ? 'company' : 'personal';
    const statusField = postTarget === 'company' ? 'linkedin_company_status' : 'linkedin_status';
    const postIdField = postTarget === 'company' ? 'linkedin_company_post_id' : 'linkedin_post_id';

    const { accessToken } = await base44.asServiceRole.connectors.getConnection('linkedin');
    if (!accessToken) {
      return Response.json({ error: 'LinkedIn not connected' }, { status: 500 });
    }

    // Determine the author URN based on target
    let authorUrn;
    if (postTarget === 'company') {
      const orgId = Deno.env.get('LINKEDIN_ORG_ID');
      if (!orgId) {
        return Response.json({ error: 'LINKEDIN_ORG_ID not set' }, { status: 500 });
      }
      authorUrn = `urn:li:organization:${orgId}`;
    } else {
      // Get the user's LinkedIn profile to get the person URN
      const profileRes = await fetch('https://api.linkedin.com/v2/userinfo', {
        headers: { 'Authorization': `Bearer ${accessToken}` },
      });

      if (!profileRes.ok) {
        const errData = await profileRes.text();
        console.error('LinkedIn profile error:', errData);
        return Response.json({ error: 'Failed to get LinkedIn profile' }, { status: 500 });
      }

      const profile = await profileRes.json();
      authorUrn = `urn:li:person:${profile.sub}`;
    }
    const personUrn = authorUrn;

    // If there's an image, upload it to LinkedIn first
    let imageAsset = null;
    if (image_url) {
      try {
        // Step 1: Register the image upload
        const registerRes = await fetch('https://api.linkedin.com/v2/assets?action=registerUpload', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${accessToken}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            registerUploadRequest: {
              recipes: ['urn:li:digitalmediaRecipe:feedshare-image'],
              owner: personUrn,
              serviceRelationships: [{
                relationshipType: 'OWNER',
                identifier: 'urn:li:userGeneratedContent',
              }],
            },
          }),
        });

        if (!registerRes.ok) {
          const errText = await registerRes.text();
          console.error('LinkedIn image register error:', errText);
        } else {
          const registerData = await registerRes.json();
          const uploadUrl = registerData.value?.uploadMechanism?.['com.linkedin.digitalmedia.uploading.MediaUploadHttpRequest']?.uploadUrl;
          imageAsset = registerData.value?.asset;

          if (uploadUrl && imageAsset) {
            // Step 2: Download the image from our URL
            const imageRes = await fetch(image_url);
            if (imageRes.ok) {
              const imageBuffer = await imageRes.arrayBuffer();

              // Step 3: Upload the image to LinkedIn
              const uploadRes = await fetch(uploadUrl, {
                method: 'PUT',
                headers: {
                  'Authorization': `Bearer ${accessToken}`,
                  'Content-Type': 'image/png',
                },
                body: imageBuffer,
              });

              if (!uploadRes.ok) {
                console.error('LinkedIn image upload failed:', await uploadRes.text());
                imageAsset = null; // Fall back to text-only post
              }
            } else {
              console.error('Failed to download image from URL');
              imageAsset = null;
            }
          }
        }
      } catch (imgErr) {
        console.error('Image upload error:', imgErr.message);
        imageAsset = null; // Fall back to text-only post
      }
    }

    // Build the post payload
    const shareContent = imageAsset
      ? {
          shareCommentary: { text: content },
          shareMediaCategory: 'IMAGE',
          media: [{
            status: 'READY',
            media: imageAsset,
          }],
        }
      : {
          shareCommentary: { text: content },
          shareMediaCategory: 'NONE',
        };

    // Create the LinkedIn post
    const postRes = await fetch('https://api.linkedin.com/v2/ugcPosts', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
        'X-Restli-Protocol-Version': '2.0.0',
      },
      body: JSON.stringify({
        author: personUrn,
        lifecycleState: 'PUBLISHED',
        specificContent: {
          'com.linkedin.ugc.ShareContent': shareContent,
        },
        visibility: {
          'com.linkedin.ugc.MemberNetworkVisibility': 'PUBLIC',
        },
      }),
    });

    if (!postRes.ok) {
      const errData = await postRes.text();
      console.error('LinkedIn post error:', errData);
      if (postId) {
        await base44.asServiceRole.entities.SocialPost.update(postId, {
          [statusField]: 'failed',
          error_message: errData || 'LinkedIn posting failed',
        });
      }
      return Response.json({ error: 'Failed to post to LinkedIn', details: errData }, { status: postRes.status });
    }

    const postData = await postRes.json();
    const linkedinPostId = postData.id || '';

    if (postId) {
      await base44.asServiceRole.entities.SocialPost.update(postId, {
        [postIdField]: linkedinPostId,
        [statusField]: 'posted',
      });
    }

    return Response.json({ success: true, linkedin_post_id: linkedinPostId, target: postTarget });
  } catch (error) {
    console.error('postToLinkedIn error:', error.message);
    return Response.json({ error: error.message }, { status: 500 });
  }
});