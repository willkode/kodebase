import React, { useEffect, useState } from 'react';
import { Heart, MessageCircle, Repeat2, Share, Loader2 } from "lucide-react";
import { base44 } from '@/api/base44Client';

export default function TwitterFeed() {
  const [tweets, setTweets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTweets = async () => {
      try {
        const { data } = await base44.functions.invoke('getXTweets', { username: 'iamwillkode' });
        if (data.success && data.tweets) {
          setTweets(data.tweets);
        }
      } catch (error) {
        console.error('Failed to fetch tweets:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchTweets();
  }, []);
  return (
    <section className="bg-gradient-to-b from-[#0f1923] to-[#1a2942] py-16 lg:py-24">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 text-[#1DA1F2] text-sm font-medium mb-3">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
            </svg>
            COMMUNITY BUZZ
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-white">
            Latest from @iamwillkode
          </h2>
        </div>

        {/* Tweets Grid */}
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="w-8 h-8 text-[#1DA1F2] animate-spin" />
          </div>
        ) : tweets.length === 0 ? (
          <div className="text-center py-20 text-gray-400">
            No tweets found
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tweets.slice(0, 3).map((tweet) => (
              <a 
                key={tweet.id}
                href={`https://x.com/iamwillkode/status/${tweet.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-6 rounded-2xl bg-[#1a2332]/80 backdrop-blur-sm border border-gray-800/50 hover:border-[#1DA1F2]/30 transition-all"
              >
                {/* Header */}
                <div className="flex items-start gap-3 mb-4">
                  <img 
                    src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6929fb00a7a87c74088419c3/3ecc6b06a_wk.png"
                    alt="Will Kode"
                    className="w-12 h-12 rounded-full border-2 border-gray-700 object-cover bg-gray-800"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1">
                      <span className="font-bold text-white truncate">Will Kode</span>
                      <svg className="w-4 h-4 text-[#1DA1F2]" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M22.5 12.5c0-1.58-.875-2.95-2.148-3.6.154-.435.238-.905.238-1.4 0-2.21-1.71-3.998-3.818-3.998-.47 0-.92.084-1.336.25C14.818 2.415 13.51 1.5 12 1.5s-2.816.917-3.437 2.25c-.415-.165-.866-.25-1.336-.25-2.11 0-3.818 1.79-3.818 4 0 .494.083.964.237 1.4-1.272.65-2.147 2.018-2.147 3.6 0 1.495.782 2.798 1.942 3.486-.02.17-.032.34-.032.514 0 2.21 1.708 4 3.818 4 .47 0 .92-.086 1.335-.25.62 1.334 1.926 2.25 3.437 2.25 1.512 0 2.818-.916 3.437-2.25.415.163.865.248 1.336.248 2.11 0 3.818-1.79 3.818-4 0-.174-.012-.344-.033-.513 1.158-.687 1.943-1.99 1.943-3.484zm-6.616-3.334l-4.334 6.5c-.145.217-.382.334-.625.334-.143 0-.288-.04-.416-.126l-.115-.094-2.415-2.415c-.293-.293-.293-.768 0-1.06s.768-.294 1.06 0l1.77 1.767 3.825-5.74c.23-.345.696-.436 1.04-.207.346.23.44.696.21 1.04z"/>
                      </svg>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <span>@iamwillkode</span>
                      <span>•</span>
                      <span>{new Date(tweet.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                    </div>
                  </div>
                  <svg className="w-5 h-5 text-gray-600" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                </div>

                {/* Content */}
                <p className="text-gray-300 mb-4 leading-relaxed">
                  {tweet.text}
                </p>

                {/* Actions */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-800/50">
                  <div className="flex items-center gap-2 text-gray-500">
                    <MessageCircle className="w-4 h-4" />
                    <span className="text-sm">{tweet.public_metrics?.reply_count || 0}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-500">
                    <Repeat2 className="w-4 h-4" />
                    <span className="text-sm">{tweet.public_metrics?.retweet_count || 0}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-500">
                    <Heart className="w-4 h-4" />
                    <span className="text-sm">{tweet.public_metrics?.like_count || 0}</span>
                  </div>
                  <div className="text-gray-500">
                    <Share className="w-4 h-4" />
                  </div>
                </div>
              </a>
            ))}
          </div>
        )}

        {/* Follow CTA */}
        <div className="text-center mt-10">
          <a 
            href="https://x.com/iamwillkode"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#1DA1F2] hover:bg-[#1a8cd8] text-white px-6 py-3 rounded-full font-semibold transition-all"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
            </svg>
            Follow @iamwillkode
          </a>
        </div>
      </div>
    </section>
  );
}