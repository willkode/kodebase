import React from "react";
import { Helmet } from "react-helmet-async";
import { FileText, AlertTriangle } from "lucide-react";

export default function Terms() {
  const lastUpdated = "May 8, 2026";

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      <Helmet>
        <title>Terms of Service — KodeBase</title>
        <meta name="description" content="KodeBase Terms of Service — the rules for using our products, tools, and services." />
        <meta name="robots" content="index, follow" />
      </Helmet>

      {/* Hero */}
      <div className="relative overflow-hidden border-b border-gray-800/50">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-pink-600/10 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-4xl mx-auto px-6 py-12">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl">
              <FileText className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-white">Terms of Service</h1>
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
              Welcome to KodeBase. By accessing or using kodebase.us, our tools, products, and services (collectively, the "Service"), you agree to these Terms of Service ("Terms"). If you don't agree, please don't use the Service.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">1. Who We Are</h2>
            <p>
              KodeBase is operated by Will Kode and provides educational content, prompt libraries, productivity tools, and professional services for builders using AI to ship apps.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">2. Eligibility & Accounts</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>You must be at least 13 years old to use the Service.</li>
              <li>You're responsible for keeping your account credentials secure.</li>
              <li>You're responsible for all activity that happens under your account.</li>
              <li>You agree to provide accurate, current information when creating an account or making a purchase.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">3. Products & Services</h2>
            <p className="mb-3">KodeBase offers, among other things:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><span className="text-white font-medium">Free tools</span> (MVP Mapper, Code Review, Prompt Analyzer, etc.)</li>
              <li><span className="text-white font-medium">Paid services</span> (Kode Sessions, ER Service, Security Audits, Sentinel Pro, KodeCare, Hire Me, Go To Market)</li>
              <li><span className="text-white font-medium">Digital products</span> (prompt packages, templates, guides)</li>
              <li><span className="text-white font-medium">Educational content</span> (blog posts, videos, livestreams)</li>
            </ul>
            <p className="mt-3">We may add, modify, or remove features at any time. Pricing and availability are subject to change.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">4. Payments</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>Payments are processed by Stripe and Square. By purchasing, you agree to their respective terms.</li>
              <li>Prices are in USD unless otherwise noted.</li>
              <li>You're responsible for any applicable taxes.</li>
              <li>Recurring services (e.g., KodeCare) auto-renew unless cancelled before the next billing cycle.</li>
            </ul>
          </section>

          {/* REFUND POLICY — highlighted */}
          <section>
            <div className="p-6 bg-gradient-to-r from-red-500/10 to-orange-500/10 border-2 border-red-500/30 rounded-2xl">
              <div className="flex items-start gap-3 mb-4">
                <div className="p-2 bg-red-500/20 rounded-lg shrink-0">
                  <AlertTriangle className="w-5 h-5 text-red-400" />
                </div>
                <h2 className="text-xl font-bold text-white">5. Refund Policy</h2>
              </div>

              <p className="mb-4 text-white font-semibold">
                All sales are final. We do not provide refunds for any products or services.
              </p>

              <p className="mb-4">
                This includes — but is not limited to — digital products (prompt packages, templates, guides), one-time professional services (audits, ER fixes, custom project work), and recurring subscriptions (KodeCare, Sentinel Pro).
              </p>

              <h3 className="text-lg font-semibold text-white mt-6 mb-2">Kode Sessions — Special Terms</h3>
              <p className="mb-3">
                When you book a Kode Session, you are paying for a reserved block of time on our calendar. That time is held exclusively for you and is unavailable to other clients.
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>If you do not show up to your scheduled session, we will make a reasonable effort to reschedule you.</li>
                <li>You have <span className="text-white font-semibold">7 days</span> from your original session date to reschedule.</li>
                <li>After 7 days, the session is forfeited and you'll need to purchase a new time slot if you'd like to meet. The original payment is non-refundable, since the time was reserved for you and you chose not to attend or reschedule.</li>
                <li>Rescheduling requests must be sent through our <a href="/Contact" className="text-red-400 hover:text-red-300 underline">contact page</a> or by replying to your booking confirmation email.</li>
              </ul>

              <p className="mt-4 text-sm text-gray-400">
                If a service was not delivered as described due to an error on our end, please contact us — we'll make it right at our discretion.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">6. Acceptable Use</h2>
            <p className="mb-3">You agree not to:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Use the Service for any illegal or unauthorized purpose</li>
              <li>Attempt to break, scrape, or reverse-engineer the platform</li>
              <li>Resell, redistribute, or sublicense paid digital products without permission</li>
              <li>Upload malicious code, harass others, or impersonate anyone</li>
              <li>Abuse, harass, or threaten any KodeBase staff or community members</li>
            </ul>
            <p className="mt-3">We reserve the right to suspend or terminate accounts that violate these Terms.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">7. Intellectual Property</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>All KodeBase content (logos, copy, designs, code, prompt libraries, courses) is owned by KodeBase / Will Kode.</li>
              <li>When you purchase a digital product (e.g., a prompt package), you receive a personal, non-transferable license to use it for your own projects. You may not resell or redistribute the raw content.</li>
              <li>Content you create within the app (your projects, prompts, notes) belongs to you. We don't claim ownership of your work.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">8. Service Delivery</h2>
            <p>
              For paid professional services, delivery timelines and scope are described on the relevant service page or in your order confirmation. We work in good faith to deliver on time and to spec, but external factors (your responsiveness, third-party API outages, scope changes you request) may affect timelines.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">9. Disclaimer of Warranties</h2>
            <p>
              The Service is provided "as is" and "as available" without warranties of any kind. We don't guarantee that the Service will be error-free, uninterrupted, or that any specific results (revenue, traffic, app success) will follow from using our tools or services.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">10. Limitation of Liability</h2>
            <p>
              To the fullest extent permitted by law, KodeBase will not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of the Service. Our total liability for any claim is limited to the amount you paid us in the 12 months prior to the claim.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">11. Termination</h2>
            <p>
              You may stop using the Service at any time. We may suspend or terminate your access if you violate these Terms or for any reason at our discretion. Sections that should survive termination (Refunds, IP, Liability) will continue to apply.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">12. Changes to These Terms</h2>
            <p>
              We may update these Terms from time to time. The "Last updated" date at the top reflects the latest version. Continued use after changes means you accept the updated Terms.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">13. Governing Law</h2>
            <p>
              These Terms are governed by the laws of the United States. Any disputes will be handled in the appropriate courts where KodeBase operates.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">14. Contact</h2>
            <p>
              Questions about these Terms? Reach out via the <a href="/Contact" className="text-red-400 hover:text-red-300 underline">contact page</a>.
            </p>
          </section>

        </div>
      </div>
    </div>
  );
}