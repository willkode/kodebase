import React from "react";
import { Eye } from "lucide-react";

export default function WizardLivePreview({ data }) {
  const mustHave = (data.mustHave || []).filter((f) => f && f.trim());
  const shouldHave = (data.shouldHave || []).filter((f) => f && f.trim());
  const couldHave = (data.couldHave || []).filter((f) => f && f.trim());
  const jobs = (data.jobs || []).filter((j) => j && j.trim());

  const totalFeatures = mustHave.length + shouldHave.length + couldHave.length;

  return (
    <div className="bg-[#161b22] border border-gray-800 rounded-2xl overflow-hidden">
      <div className="h-1 bg-gradient-to-r from-cyan-500 to-blue-500" />
      <div className="p-5">
        <div className="flex items-center gap-2 mb-4">
          <div className="p-1.5 bg-cyan-500/20 rounded-lg">
            <Eye className="w-4 h-4 text-cyan-400" />
          </div>
          <h3 className="text-sm font-semibold text-white">Live Preview</h3>
        </div>

        <div className="space-y-4 text-sm">
          <div>
            <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">Project</div>
            <div className="text-white font-medium truncate">
              {data.projectName || <span className="text-gray-600">Unnamed MVP</span>}
            </div>
            {data.oneLiner && (
              <div className="text-gray-400 text-xs mt-1 line-clamp-2">{data.oneLiner}</div>
            )}
          </div>

          {data.primaryAudience && (
            <div>
              <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">Audience</div>
              <div className="text-gray-300 text-xs line-clamp-2">{data.primaryAudience}</div>
            </div>
          )}

          {data.monetizationModel && (
            <div>
              <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">Monetization</div>
              <div className="text-gray-300 text-xs line-clamp-2">{data.monetizationModel}</div>
            </div>
          )}

          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-gray-800">
            <div className="p-2 bg-[#0d1117] rounded-lg border border-gray-800">
              <div className="text-xl font-bold text-white">{totalFeatures}</div>
              <div className="text-[10px] text-gray-500 uppercase">Features</div>
            </div>
            <div className="p-2 bg-[#0d1117] rounded-lg border border-gray-800">
              <div className="text-xl font-bold text-white">{jobs.length}</div>
              <div className="text-[10px] text-gray-500 uppercase">Jobs</div>
            </div>
          </div>

          {totalFeatures > 0 && (
            <div className="space-y-1.5 pt-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-red-400">Must</span>
                <span className="text-gray-400">{mustHave.length}</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-yellow-400">Should</span>
                <span className="text-gray-400">{shouldHave.length}</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-green-400">Could</span>
                <span className="text-gray-400">{couldHave.length}</span>
              </div>
            </div>
          )}

          {data.successMetrics && (
            <div className="pt-2 border-t border-gray-800">
              <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">Success Metrics</div>
              <div className="text-gray-300 text-xs line-clamp-3">{data.successMetrics}</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}