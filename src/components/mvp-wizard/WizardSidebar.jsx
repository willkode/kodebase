import React from "react";
import { Check } from "lucide-react";

export default function WizardSidebar({ steps, currentStep, onStepClick, completedSteps }) {
  return (
    <aside className="w-full lg:w-72 lg:sticky lg:top-24 lg:self-start">
      <div className="bg-[#161b22] border border-gray-800 rounded-2xl overflow-hidden">
        <div className="h-1 bg-gradient-to-r from-red-500 to-orange-500" />
        <div className="p-5">
          <div className="text-xs uppercase tracking-widest text-red-400 font-semibold mb-4">
            MVP Wizard
          </div>
          <nav className="space-y-1">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              const isActive = idx === currentStep;
              const isCompleted = completedSteps.includes(idx);

              return (
                <button
                  key={step.key}
                  onClick={() => onStepClick(idx)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all ${
                    isActive
                      ? "bg-red-600 text-white shadow-lg shadow-red-600/25"
                      : isCompleted
                      ? "bg-green-500/10 text-green-300 border border-green-500/20 hover:bg-green-500/15"
                      : "text-gray-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  <div
                    className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                      isActive
                        ? "bg-white/20"
                        : isCompleted
                        ? "bg-green-500/20"
                        : "bg-gray-800"
                    }`}
                  >
                    {isCompleted && !isActive ? (
                      <Check className="w-4 h-4" />
                    ) : (
                      <Icon className="w-4 h-4" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold truncate">{step.label}</div>
                    <div className={`text-[11px] truncate ${isActive ? "text-white/80" : "text-gray-500"}`}>
                      Step {idx + 1} of {steps.length}
                    </div>
                  </div>
                </button>
              );
            })}
          </nav>
        </div>
      </div>
    </aside>
  );
}