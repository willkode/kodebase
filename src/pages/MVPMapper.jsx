import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { motion } from 'framer-motion';
import { trackEvent } from '@/components/GoogleAnalytics';

import MMHero from '@/components/mvp-mapper/MMHero';
import MMHowItWorks from '@/components/mvp-mapper/MMHowItWorks';
import MMFeatures from '@/components/mvp-mapper/MMFeatures';
import MMIdeaForm from '@/components/mvp-mapper/MMIdeaForm';
import MMProCTA from '@/components/mvp-mapper/MMProCTA';

export default function MVPMapper() {
  const [idea, setIdea] = useState('');
  const navigate = useNavigate();
  const { data: user } = useQuery({
    queryKey: ['user'],
    queryFn: () => base44.auth.me(),
    retry: false,
  });

  const handleGenerate = () => {
    if (!user) {
      base44.auth.redirectToLogin();
      return;
    }
    try {
      trackEvent('tool_started', {
        tool_name: 'MVP Mapper',
        tool_id: 'mvp_mapper',
        has_input: !!idea.trim(),
      });
    } catch (_e) { /* non-blocking */ }
    navigate(`/MVPWizard?idea=${encodeURIComponent(idea)}`);
  };

  return (
    <div className="bg-[#0a0e17] min-h-screen text-white">
      {/* Inter Tight scoped via .font-h2v2 utility, matching Home2 */}
      <Helmet>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </Helmet>
      <style>{`.font-h2v2 { font-family: 'Inter Tight', system-ui, -apple-system, sans-serif; }`}</style>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <MMHero />
        <MMHowItWorks />
        <MMFeatures />
        <MMIdeaForm
          idea={idea}
          setIdea={setIdea}
          onGenerate={handleGenerate}
          isLoggedIn={!!user}
        />
        <MMProCTA />
      </motion.div>
    </div>
  );
}