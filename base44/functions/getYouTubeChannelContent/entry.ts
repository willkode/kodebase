// Fetches public YouTube channel content for @kodebaseofficial:
// - currently live broadcast (if any)
// - upcoming scheduled livestreams
// - past videos / past live replays
//
// Public data only — uses YOUTUBE_API_KEY (Data API v3).
// No auth required from caller (the page renders public content).

const HANDLE = "@kodebaseofficial";
const YT = "https://www.googleapis.com/youtube/v3";

async function ytFetch(path, params, apiKey) {
  const url = new URL(`${YT}/${path}`);
  Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));
  url.searchParams.set("key", apiKey);
  const res = await fetch(url.toString());
  const data = await res.json();
  if (!res.ok) {
    const msg = data?.error?.message || `YouTube API error ${res.status}`;
    throw new Error(msg);
  }
  return data;
}

async function resolveChannelId(handle, apiKey) {
  // forHandle is supported on channels.list
  const handleClean = handle.startsWith("@") ? handle.slice(1) : handle;
  const data = await ytFetch(
    "channels",
    { part: "id,snippet", forHandle: `@${handleClean}` },
    apiKey
  );
  const channel = data.items?.[0];
  if (!channel) throw new Error(`Channel not found for handle ${handle}`);
  return { id: channel.id, title: channel.snippet?.title };
}

function mapSearchItem(item) {
  return {
    id: item.id?.videoId,
    title: item.snippet?.title,
    description: item.snippet?.description,
    publishedAt: item.snippet?.publishedAt,
    thumbnail:
      item.snippet?.thumbnails?.maxres?.url ||
      item.snippet?.thumbnails?.high?.url ||
      item.snippet?.thumbnails?.medium?.url ||
      item.snippet?.thumbnails?.default?.url,
    channelTitle: item.snippet?.channelTitle,
    liveBroadcastContent: item.snippet?.liveBroadcastContent, // "live" | "upcoming" | "none"
    url: item.id?.videoId ? `https://www.youtube.com/watch?v=${item.id.videoId}` : null,
  };
}

async function searchChannel(channelId, eventType, apiKey, maxResults = 12) {
  // eventType: "live" | "upcoming" | "completed"
  const params = {
    part: "snippet",
    channelId,
    type: "video",
    eventType,
    order: eventType === "completed" ? "date" : "date",
    maxResults: String(maxResults),
  };
  const data = await ytFetch("search", params, apiKey);
  return (data.items || []).map(mapSearchItem).filter((v) => v.id);
}

async function fetchVideoDetails(videoIds, apiKey) {
  if (!videoIds.length) return {};
  const data = await ytFetch(
    "videos",
    {
      part: "liveStreamingDetails,contentDetails,snippet",
      id: videoIds.join(","),
    },
    apiKey
  );
  const map = {};
  for (const item of data.items || []) {
    map[item.id] = {
      scheduledStartTime: item.liveStreamingDetails?.scheduledStartTime || null,
      actualStartTime: item.liveStreamingDetails?.actualStartTime || null,
      actualEndTime: item.liveStreamingDetails?.actualEndTime || null,
      duration: item.contentDetails?.duration || null,
    };
  }
  return map;
}

Deno.serve(async (req) => {
  try {
    if (req.method !== "GET" && req.method !== "POST") {
      return Response.json({ error: "Method not allowed" }, { status: 405 });
    }

    const apiKey = Deno.env.get("YOUTUBE_API_KEY");
    if (!apiKey) {
      return Response.json({ error: "YOUTUBE_API_KEY not configured" }, { status: 500 });
    }

    const channel = await resolveChannelId(HANDLE, apiKey);

    // Fetch all three buckets in parallel
    const [live, upcoming, past] = await Promise.all([
      searchChannel(channel.id, "live", apiKey, 5),
      searchChannel(channel.id, "upcoming", apiKey, 8),
      searchChannel(channel.id, "completed", apiKey, 12),
    ]);

    // Enrich upcoming with scheduledStartTime, past with actual end time
    const enrichIds = [...upcoming.map((v) => v.id), ...past.map((v) => v.id)];
    const details = await fetchVideoDetails(enrichIds, apiKey);

    const upcomingEnriched = upcoming
      .map((v) => ({
        ...v,
        scheduledStartTime: details[v.id]?.scheduledStartTime || null,
      }))
      .sort((a, b) => {
        const ta = a.scheduledStartTime ? new Date(a.scheduledStartTime).getTime() : 0;
        const tb = b.scheduledStartTime ? new Date(b.scheduledStartTime).getTime() : 0;
        return ta - tb;
      });

    const pastEnriched = past.map((v) => ({
      ...v,
      actualEndTime: details[v.id]?.actualEndTime || null,
      actualStartTime: details[v.id]?.actualStartTime || null,
      isLiveReplay: !!details[v.id]?.actualStartTime,
    }));

    return Response.json(
      {
        success: true,
        channel: {
          id: channel.id,
          title: channel.title,
          handle: HANDLE,
          url: `https://www.youtube.com/${HANDLE}`,
        },
        live: live[0] || null,
        upcoming: upcomingEnriched,
        past: pastEnriched,
        fetchedAt: new Date().toISOString(),
      },
      {
        headers: {
          // Cache at the edge for 5 min, allow stale for 10 min while revalidating
          "Cache-Control": "public, max-age=300, stale-while-revalidate=600",
        },
      }
    );
  } catch (error) {
    return Response.json(
      { success: false, error: error.message || "Unknown error" },
      { status: 500 }
    );
  }
});