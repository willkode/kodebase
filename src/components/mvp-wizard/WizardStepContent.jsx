import React from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

function ArrayInputs({ field, items, placeholder, maxItems, updateArrayField, addArrayItem, removeArrayItem }) {
  return (
    <div className="space-y-3">
      {items.map((item, idx) => (
        <div key={idx} className="flex gap-3">
          <Input
            value={item}
            onChange={(e) => updateArrayField(field, idx, e.target.value)}
            placeholder={`${placeholder} ${idx + 1}`}
            className="bg-[#0d1117] border-gray-700 hover:border-gray-600 text-white placeholder-gray-500 h-12 rounded-xl focus:border-red-500 focus:ring-red-500/20 transition-colors"
          />
          {idx > 0 && (
            <Button
              variant="ghost"
              onClick={() => removeArrayItem(field, idx)}
              className="h-12 w-12 text-gray-500 hover:text-red-400 hover:bg-red-500/10"
            >
              ×
            </Button>
          )}
        </div>
      ))}
      {items.length < maxItems && (
        <Button
          variant="outline"
          size="sm"
          onClick={() => addArrayItem(field)}
          className="border-gray-700 text-gray-300 hover:bg-white/5 hover:border-gray-600 bg-transparent rounded-lg"
        >
          + Add More
        </Button>
      )}
    </div>
  );
}

export default function WizardStepContent({
  stepKey,
  wizardData,
  updateField,
  updateArrayField,
  addArrayItem,
  removeArrayItem,
}) {
  const arrayProps = { updateArrayField, addArrayItem, removeArrayItem };

  if (stepKey === "vision") {
    return (
      <div className="space-y-6">
        <div>
          <label className="text-sm font-medium mb-3 block text-gray-300">What is the working name of your app?</label>
          <Input
            value={wizardData.projectName}
            onChange={(e) => updateField("projectName", e.target.value)}
            placeholder="e.g., TaskMaster Pro"
            className="bg-[#0d1117] border-gray-700 hover:border-gray-600 text-white placeholder-gray-500 h-12 rounded-xl focus:border-red-500 focus:ring-red-500/20 transition-colors"
          />
        </div>
        <div>
          <label className="text-sm font-medium mb-3 block text-gray-300">In one sentence, describe what your app does</label>
          <Input
            value={wizardData.oneLiner}
            onChange={(e) => updateField("oneLiner", e.target.value)}
            placeholder="e.g., Helps teams manage projects and track progress in real-time"
            className="bg-[#0d1117] border-gray-700 hover:border-gray-600 text-white placeholder-gray-500 h-12 rounded-xl focus:border-red-500 focus:ring-red-500/20 transition-colors"
          />
        </div>
        <div>
          <label className="text-sm font-medium mb-3 block text-gray-300">Describe the vision (3-5 sentences)</label>
          <Textarea
            value={wizardData.vision}
            onChange={(e) => updateField("vision", e.target.value)}
            placeholder="What does success look like? Paint the picture of your product's future..."
            className="bg-[#0d1117] border-gray-700 hover:border-gray-600 text-white placeholder-gray-500 min-h-[140px] rounded-xl focus:border-red-500 focus:ring-red-500/20 transition-colors"
          />
        </div>
      </div>
    );
  }

  if (stepKey === "audience") {
    return (
      <div className="space-y-6">
        <div>
          <label className="text-sm font-medium mb-3 block text-gray-300">Who is your primary audience?</label>
          <Input
            value={wizardData.primaryAudience}
            onChange={(e) => updateField("primaryAudience", e.target.value)}
            placeholder="e.g., Solo founders, marketing teams, contractors"
            className="bg-[#0d1117] border-gray-700 hover:border-gray-600 text-white placeholder-gray-500 h-12 rounded-xl focus:border-red-500 focus:ring-red-500/20 transition-colors"
          />
        </div>
        <div>
          <label className="text-sm font-medium mb-3 block text-gray-300">List up to 3 user types or roles</label>
          <ArrayInputs field="userTypes" items={wizardData.userTypes} placeholder="User type" maxItems={3} {...arrayProps} />
        </div>
        <div>
          <label className="text-sm font-medium mb-3 block text-gray-300">What main problem are they trying to solve?</label>
          <Textarea
            value={wizardData.mainProblem}
            onChange={(e) => updateField("mainProblem", e.target.value)}
            placeholder="Describe the core pain point your product addresses..."
            className="bg-[#0d1117] border-gray-700 hover:border-gray-600 text-white placeholder-gray-500 min-h-[100px] rounded-xl focus:border-red-500 focus:ring-red-500/20 transition-colors"
          />
        </div>
      </div>
    );
  }

  if (stepKey === "jobs") {
    return (
      <div className="space-y-6">
        <div>
          <label className="text-sm font-medium mb-3 block text-gray-300">First-week outcome (main achievement)</label>
          <Textarea
            value={wizardData.firstWeekOutcome}
            onChange={(e) => updateField("firstWeekOutcome", e.target.value)}
            placeholder="What should users accomplish in their first week?"
            className="bg-[#0d1117] border-gray-700 hover:border-gray-600 text-white placeholder-gray-500 min-h-[100px] rounded-xl focus:border-red-500 focus:ring-red-500/20 transition-colors"
          />
        </div>
        <div>
          <label className="text-sm font-medium mb-3 block text-gray-300">List 3-5 key jobs users will do</label>
          <p className="text-xs text-gray-500 mb-3">e.g., "Create a project", "Invite teammates", "Track tasks"</p>
          <ArrayInputs field="jobs" items={wizardData.jobs} placeholder="Job" maxItems={5} {...arrayProps} />
        </div>
      </div>
    );
  }

  if (stepKey === "features") {
    return (
      <div className="space-y-6">
        <div>
          <label className="text-sm font-medium mb-3 block text-red-400">Must-have features (required for launch)</label>
          <ArrayInputs field="mustHave" items={wizardData.mustHave} placeholder="Must-have feature" maxItems={10} {...arrayProps} />
        </div>
        <div>
          <label className="text-sm font-medium mb-3 block text-yellow-400">Should-have features (important but not critical)</label>
          <ArrayInputs field="shouldHave" items={wizardData.shouldHave} placeholder="Should-have feature" maxItems={10} {...arrayProps} />
        </div>
        <div>
          <label className="text-sm font-medium mb-3 block text-green-400">Could-have features (nice for later)</label>
          <ArrayInputs field="couldHave" items={wizardData.couldHave} placeholder="Could-have feature" maxItems={10} {...arrayProps} />
        </div>
      </div>
    );
  }

  if (stepKey === "journeys") {
    return (
      <div className="space-y-6">
        <div>
          <label className="text-sm font-medium mb-3 block text-gray-300">Sign-up and first-use experience</label>
          <Textarea
            value={wizardData.signupJourney}
            onChange={(e) => updateField("signupJourney", e.target.value)}
            placeholder="How do users reach their 'aha moment'?"
            className="bg-[#0d1117] border-gray-700 hover:border-gray-600 text-white placeholder-gray-500 min-h-[100px] rounded-xl focus:border-red-500 focus:ring-red-500/20 transition-colors"
          />
        </div>
        <div>
          <label className="text-sm font-medium mb-3 block text-gray-300">Core daily workflow</label>
          <Textarea
            value={wizardData.dailyWorkflow}
            onChange={(e) => updateField("dailyWorkflow", e.target.value)}
            placeholder="What steps does a typical user take in a session?"
            className="bg-[#0d1117] border-gray-700 hover:border-gray-600 text-white placeholder-gray-500 min-h-[100px] rounded-xl focus:border-red-500 focus:ring-red-500/20 transition-colors"
          />
        </div>
        <div>
          <label className="text-sm font-medium mb-3 block text-gray-300">Admin or back-office flows (optional)</label>
          <ArrayInputs field="adminFlows" items={wizardData.adminFlows} placeholder="Admin flow" maxItems={5} {...arrayProps} />
        </div>
      </div>
    );
  }

  if (stepKey === "technical") {
    return (
      <div className="space-y-6">
        <div>
          <label className="text-sm font-medium mb-3 block text-gray-300">Authentication requirements</label>
          <Input
            value={wizardData.authRequirements}
            onChange={(e) => updateField("authRequirements", e.target.value)}
            placeholder="e.g., Social login, magic links, SSO"
            className="bg-[#0d1117] border-gray-700 hover:border-gray-600 text-white placeholder-gray-500 h-12 rounded-xl focus:border-red-500 focus:ring-red-500/20 transition-colors"
          />
        </div>
        <div>
          <label className="text-sm font-medium mb-3 block text-gray-300">Roles and permissions</label>
          <Input
            value={wizardData.rolesPermissions}
            onChange={(e) => updateField("rolesPermissions", e.target.value)}
            placeholder="e.g., Owner, admin, member, viewer"
            className="bg-[#0d1117] border-gray-700 hover:border-gray-600 text-white placeholder-gray-500 h-12 rounded-xl focus:border-red-500 focus:ring-red-500/20 transition-colors"
          />
        </div>
        <div>
          <label className="text-sm font-medium mb-3 block text-gray-300">External integrations</label>
          <ArrayInputs field="integrations" items={wizardData.integrations} placeholder="Integration (e.g., Stripe, Twilio)" maxItems={5} {...arrayProps} />
        </div>
        <div>
          <label className="text-sm font-medium mb-3 block text-gray-300">Compliance and data requirements (optional)</label>
          <Textarea
            value={wizardData.compliance}
            onChange={(e) => updateField("compliance", e.target.value)}
            placeholder="e.g., Audit logs, data retention, regional storage"
            className="bg-[#0d1117] border-gray-700 hover:border-gray-600 text-white placeholder-gray-500 min-h-[80px] rounded-xl focus:border-red-500 focus:ring-red-500/20 transition-colors"
          />
        </div>
      </div>
    );
  }

  if (stepKey === "business") {
    return (
      <div className="space-y-6">
        <div>
          <label className="text-sm font-medium mb-3 block text-gray-300">Monetization model</label>
          <p className="text-xs text-gray-500 mb-3">How will this MVP make money? (or is it free?)</p>
          <Textarea
            value={wizardData.monetizationModel}
            onChange={(e) => updateField("monetizationModel", e.target.value)}
            placeholder="e.g., $19/mo subscription, free tier + paid plans, one-time purchase, freemium with usage limits..."
            className="bg-[#0d1117] border-gray-700 hover:border-gray-600 text-white placeholder-gray-500 min-h-[100px] rounded-xl focus:border-red-500 focus:ring-red-500/20 transition-colors"
          />
        </div>
        <div>
          <label className="text-sm font-medium mb-3 block text-gray-300">Success metrics</label>
          <p className="text-xs text-gray-500 mb-3">How will you know this MVP is working? What numbers matter?</p>
          <Textarea
            value={wizardData.successMetrics}
            onChange={(e) => updateField("successMetrics", e.target.value)}
            placeholder="e.g., 100 signups in first month, 30% week-2 retention, 10 paying customers, NPS > 40..."
            className="bg-[#0d1117] border-gray-700 hover:border-gray-600 text-white placeholder-gray-500 min-h-[100px] rounded-xl focus:border-red-500 focus:ring-red-500/20 transition-colors"
          />
        </div>
      </div>
    );
  }

  if (stepKey === "constraints") {
    return (
      <div className="space-y-6">
        <div>
          <label className="text-sm font-medium mb-3 block text-gray-300">Design and brand preferences</label>
          <Textarea
            value={wizardData.designPreferences}
            onChange={(e) => updateField("designPreferences", e.target.value)}
            placeholder="e.g., Dark mode, minimalist, specific colors or styles"
            className="bg-[#0d1117] border-gray-700 hover:border-gray-600 text-white placeholder-gray-500 min-h-[80px] rounded-xl focus:border-red-500 focus:ring-red-500/20 transition-colors"
          />
        </div>
        <div>
          <label className="text-sm font-medium mb-3 block text-gray-300">Timeline constraints</label>
          <Input
            value={wizardData.timeline}
            onChange={(e) => updateField("timeline", e.target.value)}
            placeholder="e.g., Launch in 2 weeks, 30 days, 90 days"
            className="bg-[#0d1117] border-gray-700 hover:border-gray-600 text-white placeholder-gray-500 h-12 rounded-xl focus:border-red-500 focus:ring-red-500/20 transition-colors"
          />
        </div>
        <div>
          <label className="text-sm font-medium mb-3 block text-gray-300">Hard constraints / must nots</label>
          <Textarea
            value={wizardData.mustNots}
            onChange={(e) => updateField("mustNots", e.target.value)}
            placeholder="Things the app should NOT do or include"
            className="bg-[#0d1117] border-gray-700 hover:border-gray-600 text-white placeholder-gray-500 min-h-[80px] rounded-xl focus:border-red-500 focus:ring-red-500/20 transition-colors"
          />
        </div>
      </div>
    );
  }

  if (stepKey === "review") {
    return (
      <div className="space-y-6">
        <div className="p-6 bg-red-500/5 border border-red-500/20 rounded-xl">
          <h3 className="font-semibold text-white mb-3">Project Summary</h3>
          <div className="space-y-2">
            <p className="text-gray-300"><span className="text-gray-500">Name:</span> {wizardData.projectName || "Not set"}</p>
            <p className="text-gray-300"><span className="text-gray-500">Description:</span> {wizardData.oneLiner || "Not set"}</p>
            {wizardData.monetizationModel && (
              <p className="text-gray-300"><span className="text-gray-500">Monetization:</span> {wizardData.monetizationModel}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-5 bg-[#0d1117] rounded-xl border border-gray-800">
            <div className="text-3xl font-bold text-red-400">
              {wizardData.mustHave.filter((f) => f.trim()).length}
            </div>
            <div className="text-sm text-gray-500">Must-Have</div>
          </div>
          <div className="p-5 bg-[#0d1117] rounded-xl border border-gray-800">
            <div className="text-3xl font-bold text-yellow-400">
              {wizardData.shouldHave.filter((f) => f.trim()).length}
            </div>
            <div className="text-sm text-gray-500">Should-Have</div>
          </div>
          <div className="p-5 bg-[#0d1117] rounded-xl border border-gray-800">
            <div className="text-3xl font-bold text-green-400">
              {wizardData.couldHave.filter((f) => f.trim()).length}
            </div>
            <div className="text-sm text-gray-500">Could-Have</div>
          </div>
          <div className="p-5 bg-[#0d1117] rounded-xl border border-gray-800">
            <div className="text-3xl font-bold text-orange-300">
              {wizardData.jobs.filter((j) => j.trim()).length}
            </div>
            <div className="text-sm text-gray-500">Jobs</div>
          </div>
        </div>

        <div className="p-6 bg-red-500/5 border border-red-500/20 rounded-xl">
          <h4 className="font-semibold mb-2 text-white">Ready to Generate</h4>
          <p className="text-gray-400">
            We'll create your project with all MVP items and generate initial tasks for must-have features.
          </p>
        </div>
      </div>
    );
  }

  return null;
}