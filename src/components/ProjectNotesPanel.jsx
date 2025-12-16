import React, { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Save, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import toast from "react-hot-toast";

export function ProjectNotesPanel({ project }) {
  const [notes, setNotes] = useState(project?.notes || '');
  const [hasChanges, setHasChanges] = useState(false);
  const queryClient = useQueryClient();

  useEffect(() => {
    setNotes(project?.notes || '');
    setHasChanges(false);
  }, [project?.notes]);

  const saveMutation = useMutation({
    mutationFn: (newNotes) => base44.entities.Project.update(project.id, { notes: newNotes }),
    onSuccess: () => {
      queryClient.invalidateQueries(['project']);
      setHasChanges(false);
      toast.success('Notes saved');
    },
    onError: () => {
      toast.error('Failed to save notes');
    }
  });

  const handleSave = () => {
    saveMutation.mutate(notes);
  };

  const handleChange = (e) => {
    setNotes(e.target.value);
    setHasChanges(e.target.value !== (project?.notes || ''));
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <FileText className="w-5 h-5 text-purple-400" />
          <h3 className="text-lg font-semibold text-white">Project Notes</h3>
        </div>
        <Button
          onClick={handleSave}
          disabled={!hasChanges || saveMutation.isPending}
          className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 disabled:opacity-50"
        >
          <Save className="w-4 h-4 mr-2" />
          {saveMutation.isPending ? 'Saving...' : 'Save Notes'}
        </Button>
      </div>
      <Textarea
        value={notes}
        onChange={handleChange}
        placeholder="Add project notes, ideas, links, or any important information..."
        className="min-h-[200px] bg-[#0d1117] border-gray-700 text-white placeholder-gray-500 resize-none"
      />
      {hasChanges && (
        <p className="text-xs text-yellow-400">You have unsaved changes</p>
      )}
    </div>
  );
}