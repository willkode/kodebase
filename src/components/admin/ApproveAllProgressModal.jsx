import React from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { CheckCircle2, XCircle, Loader2, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";

export default function ApproveAllProgressModal({ isOpen, onClose, progress }) {
  if (!progress) return null;

  const { total, processed, results, status, skippedCount } = progress;
  const percent = total > 0 ? Math.round((processed / total) * 100) : 0;
  const isRunning = status === "running";
  const isDone = status === "done";
  const hasErrors = results?.some((r) => r.status === "error");

  return (
    <Dialog open={isOpen} onOpenChange={(open) => { if (!open && !isRunning) onClose(); }}>
      <DialogContent className="bg-[#161b22] border-gray-700 text-white max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-white flex items-center gap-2">
            {isRunning && <Loader2 className="w-5 h-5 animate-spin text-blue-400" />}
            {isDone && !hasErrors && <CheckCircle2 className="w-5 h-5 text-green-400" />}
            {isDone && hasErrors && <AlertTriangle className="w-5 h-5 text-yellow-400" />}
            {status === "validating" && <Loader2 className="w-5 h-5 animate-spin text-yellow-400" />}
            {status === "no_drafts" && <AlertTriangle className="w-5 h-5 text-yellow-400" />}
            {status === "validation_failed" && <XCircle className="w-5 h-5 text-red-400" />}
            Approve All Prompts
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {/* Status message */}
          {status === "no_drafts" && (
            <div className="bg-yellow-900/30 border border-yellow-700/50 rounded-lg p-4 text-center">
              <p className="text-yellow-300 font-medium">No draft prompts found</p>
              <p className="text-gray-400 text-sm mt-1">All prompts are already published or there are no prompts.</p>
            </div>
          )}

          {status === "validation_failed" && (
            <div className="bg-red-900/30 border border-red-700/50 rounded-lg p-4">
              <p className="text-red-300 font-medium mb-2">Validation Failed</p>
              <p className="text-gray-400 text-sm">The following prompts are missing required fields (title, description, or category):</p>
              <ScrollArea className="max-h-40 mt-2">
                {results?.map((r, i) => (
                  <div key={i} className="text-sm text-red-300 py-1">• {r.title || `Untitled (ID: ${r.id})`}</div>
                ))}
              </ScrollArea>
            </div>
          )}

          {(status === "running" || status === "done") && (
            <>
              {/* Progress bar */}
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-400">Progress</span>
                  <span className="text-white font-medium">{processed} / {total}</span>
                </div>
                <div className="w-full bg-gray-800 rounded-full h-3 overflow-hidden">
                  <div
                    className="bg-green-500 h-3 rounded-full transition-all duration-300"
                    style={{ width: `${percent}%` }}
                  />
                </div>
              </div>

              {skippedCount > 0 && (
                <p className="text-yellow-400 text-sm">⚠ {skippedCount} prompt(s) already published — skipped.</p>
              )}

              {/* Results log */}
              <ScrollArea className="max-h-52">
                <div className="space-y-1">
                  {results?.map((r, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm py-1.5 px-2 rounded bg-gray-800/50">
                      {r.status === "success" && <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0" />}
                      {r.status === "error" && <XCircle className="w-4 h-4 text-red-400 flex-shrink-0" />}
                      {r.status === "pending" && <Loader2 className="w-4 h-4 text-gray-500 animate-spin flex-shrink-0" />}
                      <span className="text-gray-300 truncate flex-1">{r.title || "Untitled"}</span>
                      {r.status === "success" && <span className="text-green-400 text-xs">Published</span>}
                      {r.status === "error" && <span className="text-red-400 text-xs">Failed</span>}
                    </div>
                  ))}
                </div>
              </ScrollArea>

              {isDone && (
                <div className="bg-green-900/30 border border-green-700/50 rounded-lg p-3 text-center">
                  <p className="text-green-300 font-medium">
                    Done! {results?.filter((r) => r.status === "success").length} prompt(s) published.
                  </p>
                </div>
              )}
            </>
          )}

          {!isRunning && (
            <Button onClick={onClose} className="w-full bg-gray-700 hover:bg-gray-600 text-white">
              Close
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}