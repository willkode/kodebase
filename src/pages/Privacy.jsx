import React from "react";
import { Helmet } from "react-helmet-async";
import { Shield } from "lucide-react";

export default function Privacy() {
  const lastUpdated = "May 8, 2026";

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      <Helmet>
        <title>Privacy Policy — KodeBase</title>
        <meta name="description" content="KodeBase Privacy Policy — how we collect, use, and protect your information." />
        <meta name="robots" content="index, follow" />
      </Helmet>

      {/* Hero */}
      <div className="relative overflow-hidden border-b border-gray-800/50">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-4xl mx-auto px-6 py-12">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl">
              <Shield className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-white">Privacy Policy</h1>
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
              KodeBase ("we", "us", "our") respects your privacy. This Privacy Policy explains what information we collect when you visit kodebase.us or use our products, tools, and services, how we use it, and the choices you have.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">1. Information We Collect</h2>
            <p className="mb-3">We collect information you provide directly to us and information collected automatically when you use the site.</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><span className="text-white font-medium">Account info:</span> name, email, and authentication details when you sign up or log in.</li>
              <li><span className="text-white font-medium">Order info:</span> billing details, service selections, and order metadata when you purchase a product or service.</li>
              <li><span className="text-white font-medium">Content you create:</span> projects, MVPs, prompts, notes, and other data you save inside the app.</li>
              <li><span className="text-white font-medium">Communication:</span> messages, feedback, and support requests you send us.</li>
              <li><span className="text-white font-medium">Usage data:</span> pages visited, clicks, device/browser info, and approximate location based on IP.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">2. How We Use Your Information</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>To provide, operate, and improve KodeBase tools, content, and services.</li>
              <li>To process payments and deliver purchased services.</li>
              <li>To send transactional emails (receipts, account notices, service updates).</li>
              <li>To send marketing emails (newsletters, product updates) — only if you've opted in. You can unsubscribe at any time.</li>
              <li>To respond to support requests and prevent fraud or abuse.</li>
              <li>To analyze usage and improve the platform.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">3. Third-Party Services</h2>
            <p className="mb-3">We use trusted third-party providers to run KodeBase:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><span className="text-white font-medium">Stripe & Square</span> — payment processing</li>
              <li><span className="text-white font-medium">Resend</span> — transactional and newsletter email</li>
              <li><span className="text-white font-medium">Google Analytics</span> — site analytics</li>
              <li><span className="text-white font-medium">Base44</span> — backend infrastructure and authentication</li>
            </ul>
            <p className="mt-3">These services may collect information governed by their own privacy policies.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">4. Cookies & Tracking</h2>
            <p>
              We use cookies and similar technologies for authentication, analytics, and to remember your preferences. See our <a href="/cookies" className="text-red-400 hover:text-red-300 underline">Cookie Policy</a> for details.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">5. Data Retention</h2>
            <p>
              We keep your information for as long as your account is active or as needed to provide services. You may request deletion of your account and associated data at any time by contacting us.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">6. Your Rights</h2>
            <p className="mb-3">Depending on your location, you may have the right to:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Access the personal data we hold about you</li>
              <li>Request correction or deletion</li>
              <li>Opt out of marketing emails</li>
              <li>Request a copy of your data</li>
            </ul>
            <p className="mt-3">To exercise these rights, email us using the contact info below.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">7. Security</h2>
            <p>
              We use reasonable administrative, technical, and physical safeguards to protect your information. No method of transmission over the internet is 100% secure, but we work hard to keep your data safe.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">8. Children's Privacy</h2>
            <p>
              KodeBase is not intended for users under 13. We do not knowingly collect data from children under 13.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">9. Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. The "Last updated" date at the top reflects the latest version. Continued use of KodeBase after changes means you accept the updated policy.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">10. Contact Us</h2>
            <p>
              Questions about this Privacy Policy? Reach out via the <a href="/Contact" className="text-red-400 hover:text-red-300 underline">contact page</a>.
            </p>
          </section>

        </div>
      </div>
    </div>
  );
}