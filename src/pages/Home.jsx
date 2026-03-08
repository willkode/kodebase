import React from 'react';
import SEO from '../components/SEO';
import HeroSection from '../components/home/HeroSection';
import LiveCountdown from '../components/home/LiveCountdown';
import RetroGamesSection from '../components/home/RetroGamesSection';
import LatestVideos from '../components/home/LatestVideos';
import TopStreamedGames from '../components/home/TopStreamedGames';

import ProMembership from '../components/home/ProMembership';
import NextEvents from '../components/home/NextEvents';
import TwitterFeed from '../components/home/TwitterFeed';
import LaunchCountdown from '../components/home/LaunchCountdown';

export default function Home() {
  return (
    <div className="bg-[#0a0e17]">
      <SEO pageName="Home" />
      <HeroSection />
      <LaunchCountdown />
      <LiveCountdown />
      <RetroGamesSection />
      <LatestVideos />
      <TopStreamedGames />

      <NextEvents />
      <ProMembership />
      <TwitterFeed />
    </div>
  );
}