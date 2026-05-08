import React from "react";
import { Helmet } from "react-helmet-async";
import { Cookie } from "lucide-react";

export default function Cookies() {
  const lastUpdated = "May 8, 2026";

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      <Helmet>
        <title>Cookie Policy — KodeBase</title>
        <meta name="description" content="KodeBase Cookie Policy — how and why we use cookies." />
        <meta name="robots" content="index, follow" />
      </Helmet>

      {/* Hero */}
      <div className="relative overflow-hidden border-b border-gray-800/50">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-600/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-orange-600/10 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-4xl mx-auto px-6 py-12">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-gradient-to-br from-amber-500 to-orange-500 rounded-xl">
              <Cookie className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-white">Cookie Policy</h1>
              <p className="text-gray-400 mt-1">Last updated: {lastUpdated}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-6 py-10">
        <div className="bg-[#161b22] border border-gray-800 rounded-2xl p-8 md:p-10 space-y-8 text-gray-300 leading-relaxed">

          <section>
            <p>
              This Cookie Policy explains how KodeBase ("we", "us", "our") uses cookies and similar technologies on kodebase.us. By using the site, you agree to the use of cookies as described here.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">1. What Are Cookies?</h2>
            <p>
              Cookies are small text files stored on your device when you visit a website. They help the site remember things about your visit — like that you're logged in or what's in your cart — and help us understand how the site is being used.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">2. Types of Cookies We Use</h2>

            <div className="space-y-5 mt-4">
              <div className="p-5 bg-[#0d1117] border border-gray-800 rounded-xl">
                <h3 className="text-lg font-semibold text-white mb-2">Essential Cookies</h3>
                <p>
                  Required for the site to work. These handle login sessions, authentication, security, and core functionality (like the shopping cart). Without them, the site won't work properly.
                </p>
              </div>

              <div className="p-5 bg-[#0d1117] border border-gray-800 rounded-xl">
                <h3 className="text-lg font-semibold text-white mb-2">Analytics Cookies</h3>
                <p>
                  Help us understand how visitors use the site — which pages are popular, where users come from, and how to improve. We use Google Analytics for this. The data is aggregated and not used to identify you personally.
                </p>
              </div>

              <div className="p-5 bg-[#0d1117] border border-gray-800 rounded-xl">
                <h3 className="text-lg font-semibold text-white mb-2">Functional Cookies</h3>
                <p>
                  Remember your preferences (like dismissed popups or "you've already visited" state) so the experience feels smoother on repeat visits.
                </p>
              </div>

              <div className="p-5 bg-[#0d1117] border border-gray-800 rounded-xl">
                <h3 className="text-lg font-semibold text-white mb-2">Marketing & Affiliate Cookies</h3>
                <p>
                  If you arrive via an affiliate link, we set a cookie to track the referral so we can credit the affiliate if you make a purchase. We may also use cookies for retargeting via ad platforms.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">3. Third-Party Cookies</h2>
            <p className="mb-3">Some cookies are set by third-party services we use:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><span className="text-white font-medium">Google Analytics</span> — usage analytics</li>
              <li><span className="text-white font-medium">Stripe / Square</span> — fraud prevention during checkout</li>
              <li><span className="text-white font-medium">YouTube</span> — when embedded videos are played</li>
            </ul>
            <p className="mt-3">These third parties manage their own cookies under their own privacy policies.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">4. How to Control Cookies</h2>
            <p className="mb-3">You can control or delete cookies through your browser settings. Most browsers let you:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>See what cookies are stored and clear them</li>
              <li>Block cookies from specific sites or all sites</li>
              <li>Set the browser to ask before accepting cookies</li>
            </ul>
            <p className="mt-3">
              <span className="text-white font-medium">Note:</span> blocking essential cookies may break functionality (you may not be able to log in, complete purchases, or save data).
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">5. Local Storage</h2>
            <p>
              In addition to cookies, we use browser local storage and session storage to keep things like cart state, dismissed popups, and visit-tracking flags. These work similarly to cookies but live entirely on your device.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">6. Changes to This Policy</h2>
            <p>
              We may update this Cookie Policy as our practices evolve. The "Last updated" date at the top reflects the latest version.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">7. Contact</h2>
            <p>
              Questions about cookies? Reach out via the <a href="/Contact" className="text-red-400 hover:text-red-300 underline">contact page</a>.
            </p>
          </section>

        </div>
      </div>
    </div>
  );
}