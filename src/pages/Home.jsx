import React from 'react';
import HeroSection from '../components/home/HeroSection';
import LiveCountdown from '../components/home/LiveCountdown';
import RetroGamesSection from '../components/home/RetroGamesSection';
import LatestVideos from '../components/home/LatestVideos';
import TopStreamedGames from '../components/home/TopStreamedGames';
import FeaturedStreams from '../components/home/FeaturedStreams';
import ProMembership from '../components/home/ProMembership';
import NextEvents from '../components/home/NextEvents';
import TwitterFeed from '../components/home/TwitterFeed';

export default function Home() {
  return (
    <div className="bg-[#0a0e17]">
      <HeroSection />
      <LiveCountdown />
      <RetroGamesSection />
      <LatestVideos />
      <TopStreamedGames />
      <FeaturedStreams />
      <ProMembership />
      <NextEvents />
      <TwitterFeed />
    </div>
  );
}