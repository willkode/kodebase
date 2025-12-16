import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { ChevronLeft, ChevronRight, Sparkles, Plus, Trash2, X, Wand2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { PROMPT_TEMPLATE_PRESETS } from "./promptTemplatePresets";
import toast from "react-hot-toast";

export function NewPromptTemplateWizard({ workspaceId, onClose, onCreated }) {
  const [step, setStep] = useState(1);

  // Wizard state
  const [name, setName] = useState("");
  const [useCase, setUseCase] = useState("custom");
  const [targetTool, setTargetTool] = useState("base44");
  const [description, setDescription] = useState("");

  const [variables, setVariables] = useState([
    {
      key: "project_name",
      label: "Project name",
      description: "Name of the project or app",
      required: true,
    },
    {
      key: "task_title",
      label: "Task title",
      description: "Title of the task or feature",
      required: true,
    },
  ]);

  const [outputFormat, setOutputFormat] = useState("free_text");
  const [outputShapeHint, setOutputShapeHint] = useState("");

  const [modelRole, setModelRole] = useState(
    "You are an expert software architect and product engineer."
  );
  const [tone, setTone] = useState("confident, practical, and encouraging");
  const [constraints, setConstraints] = useState("");

  const [draftTemplateBody, setDraftTemplateBody] = useState("");
  const [helperNotes, setHelperNotes] = useState("");

  const [isDrafting, setIsDrafting] = useState(false);
  const [isCreating, setIsCreating] = useState(false);

  function loadPreset(presetId) {
    const preset = PROMPT_TEMPLATE_PRESETS.find(p => p.id === presetId);
    if (!preset) return;

    const defaults = preset.wizardDefaults;
    setName(defaults.name);
    setUseCase(defaults.useCase);
    setTargetTool(defaults.targetTool);
    setDescription(defaults.description);
    setVariables(defaults.variables);
    setOutputFormat(defaults.outputFormat);
    setOutputShapeHint(defaults.outputShapeHint || "");
    setModelRole(defaults.modelRole);
    setTone(defaults.tone);
    setConstraints(defaults.constraints || "");
    
    toast.success(`Loaded preset: ${preset.label}`);
  }

  function addVariable() {
    setVariables((prev) => [
      ...prev,
      { key: "", label: "", description: "", required: false },
    ]);
  }

  function updateVariable(index, patch) {
    setVariables((prev) =>
      prev.map((v, i) => (i === index ? { ...v, ...patch } : v))
    );
  }

  function removeVariable(index) {
    setVariables((prev) => prev.filter((_, i) => i !== index));
  }

  async function handleDraftTemplate() {
    setIsDrafting(true);

    try {
      const response = await base44.functions.invoke('draftPromptTemplate', {
        workspace_id: workspaceId,
        name,
        use_case: useCase,
        target_tool: targetTool,
        description,
        variables,
        output_format: outputFormat,
        output_shape_hint: outputShapeHint || undefined,
        model_role: modelRole,
        tone,
        constraints: constraints || undefined,
      });

      setDraftTemplateBody(response.data.suggested_template_body);
      setHelperNotes(response.data.helper_notes);
      setStep(5);
      toast.success('Template draft generated!');
    } catch (error) {
      toast.error('Failed to generate template draft');
    } finally {
      setIsDrafting(false);
    }
  }

  async function handleCreateTemplate() {
    setIsCreating(true);

    try {
      const newTemplate = await base44.entities.PromptTemplate.create({
        workspace_id: workspaceId,
        name,
        use_case: useCase,
        target_tool: targetTool,
        template_body: draftTemplateBody,
      });

      toast.success('Template created successfully!');
      if (onCreated) onCreated(newTemplate.id);
      onClose();
    } catch (error) {
      toast.error('Failed to create template');
    } finally {
      setIsCreating(false);
    }
  }

  const canProceedFromStep1 = name && useCase && targetTool;
  const canProceedFromStep2 = variables.length > 0 && variables.every(v => v.key && v.description);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="bg-gray-800 w-full max-w-4xl max-h-[90vh] rounded-xl shadow-2xl flex flex-col border border-gray-700">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-700">
          <div>
            <h2 className="text-lg font-semibold text-white">New Prompt Template</h2>
            <p className="text-sm text-gray-400 mt-1">
              Step {step} of 5
            </p>
          </div>
          <button
            type="button"
            className="text-gray-400 hover:text-white transition-colors"
            onClick={onClose}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-auto p-6 space-y-4">
          {/* Step 1: Basics */}
          {step === 1 && (
            <div className="space-y-4">
              {/* Preset Selector */}
              <div className="p-4 bg-purple-900/20 border border-purple-500/30 rounded-lg">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h3 className="text-sm font-semibold text-purple-400 flex items-center gap-2">
                      <Wand2 className="w-4 h-4" />
                      Start with a Preset
                    </h3>
                    <p className="text-xs text-gray-400 mt-1">
                      Load a pre-configured template to get started quickly
                    </p>
                  </div>
                </div>
                <Select onValueChange={loadPreset}>
                  <SelectTrigger className="bg-gray-900 border-gray-700 text-white">
                    <SelectValue placeholder="Choose a preset..." />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-800 border-gray-700">
                    {PROMPT_TEMPLATE_PRESETS.map(preset => (
                      <SelectItem key={preset.id} value={preset.id} className="text-white">
                        {preset.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  Template Name
                </label>
                <Input
                  className="bg-gray-900 border-gray-700 text-white"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Feature Spec + Plan"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-white mb-2">
                    Use Case
                  </label>
                  <Select value={useCase} onValueChange={setUseCase}>
                    <SelectTrigger className="bg-gray-900 border-gray-700 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-gray-800 border-gray-700">
                      <SelectItem value="scaffold_app" className="text-white">Scaffold App</SelectItem>
                      <SelectItem value="build_page" className="text-white">Build Page</SelectItem>
                      <SelectItem value="db_schema" className="text-white">Database Schema</SelectItem>
                      <SelectItem value="rls" className="text-white">Row Level Security</SelectItem>
                      <SelectItem value="tests" className="text-white">Tests</SelectItem>
                      <SelectItem value="custom" className="text-white">Custom</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-white mb-2">
                    Target Tool
                  </label>
                  <Select value={targetTool} onValueChange={setTargetTool}>
                    <SelectTrigger className="bg-gray-900 border-gray-700 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-gray-800 border-gray-700">
                      <SelectItem value="base44" className="text-white">Base44</SelectItem>
                      <SelectItem value="claude" className="text-white">Claude</SelectItem>
                      <SelectItem value="chatgpt" className="text-white">ChatGPT</SelectItem>
                      <SelectItem value="generic" className="text-white">Generic</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  Description
                </label>
                <Textarea
                  className="bg-gray-900 border-gray-700 text-white h-24"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Short human description of what this prompt does..."
                />
              </div>
            </div>
          )}

          {/* Step 2: Variables */}
          {step === 2 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-medium text-white">Input Variables</h3>
                  <p className="text-xs text-gray-400 mt-1">
                    These become {`{{variable_key}}`} placeholders in the template
                  </p>
                </div>
                <Button size="sm" onClick={addVariable} className="bg-purple-600 hover:bg-purple-700">
                  <Plus className="w-4 h-4 mr-1" />
                  Add Variable
                </Button>
              </div>

              <div className="space-y-3">
                {variables.map((v, idx) => (
                  <div
                    key={idx}
                    className="border border-gray-700 rounded-lg p-4 bg-gray-900/50 space-y-3"
                  >
                    <div className="flex gap-3">
                      <Input
                        className="flex-1 bg-gray-900 border-gray-700 text-white"
                        placeholder="key (e.g., project_name)"
                        value={v.key}
                        onChange={(e) => updateVariable(idx, { key: e.target.value })}
                      />
                      <Input
                        className="flex-1 bg-gray-900 border-gray-700 text-white"
                        placeholder="Label"
                        value={v.label}
                        onChange={(e) => updateVariable(idx, { label: e.target.value })}
                      />
                      <label className="flex items-center gap-2 text-sm text-gray-300 whitespace-nowrap">
                        <input
                          type="checkbox"
                          checked={v.required}
                          onChange={(e) => updateVariable(idx, { required: e.target.checked })}
                          className="w-4 h-4 rounded border-gray-600 bg-gray-700 text-purple-600"
                        />
                        Required
                      </label>
                      {variables.length > 1 && (
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => removeVariable(idx)}
                          className="text-red-400 hover:text-red-300"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      )}
                    </div>
                    <Textarea
                      className="bg-gray-900 border-gray-700 text-white h-16"
                      placeholder="Description of what this variable contains..."
                      value={v.description}
                      onChange={(e) => updateVariable(idx, { description: e.target.value })}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Step 3: Output Format */}
          {step === 3 && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  Output Format
                </label>
                <Select value={outputFormat} onValueChange={setOutputFormat}>
                  <SelectTrigger className="bg-gray-900 border-gray-700 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-800 border-gray-700">
                    <SelectItem value="free_text" className="text-white">Free Text</SelectItem>
                    <SelectItem value="bullets" className="text-white">Bullets / Structured Sections</SelectItem>
                    <SelectItem value="json" className="text-white">Strict JSON</SelectItem>
                    <SelectItem value="markdown_sections" className="text-white">Markdown Sections</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  Output Shape Hint (Optional)
                </label>
                <Textarea
                  className="bg-gray-900 border-gray-700 text-white h-32"
                  value={outputShapeHint}
                  onChange={(e) => setOutputShapeHint(e.target.value)}
                  placeholder="For JSON, list desired keys. For markdown, specify the headings you want, etc."
                />
              </div>
            </div>
          )}

          {/* Step 4: Model Role & Tone */}
          {step === 4 && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  Model Role
                </label>
                <Textarea
                  className="bg-gray-900 border-gray-700 text-white h-24"
                  value={modelRole}
                  onChange={(e) => setModelRole(e.target.value)}
                  placeholder="You are an expert..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  Tone
                </label>
                <Input
                  className="bg-gray-900 border-gray-700 text-white"
                  value={tone}
                  onChange={(e) => setTone(e.target.value)}
                  placeholder="confident, practical, and encouraging"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  Constraints (Optional)
                </label>
                <Textarea
                  className="bg-gray-900 border-gray-700 text-white h-24"
                  value={constraints}
                  onChange={(e) => setConstraints(e.target.value)}
                  placeholder="Example: Only output JSON. No code. Max 500 tokens."
                />
              </div>

              <Button
                onClick={handleDraftTemplate}
                disabled={isDrafting}
                className="w-full bg-purple-600 hover:bg-purple-700 py-6 text-lg"
              >
                {isDrafting ? (
                  <>
                    <Sparkles className="w-5 h-5 mr-2 animate-pulse" />
                    Generating draft...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5 mr-2" />
                    Generate Draft Template with AI
                  </>
                )}
              </Button>
            </div>
          )}

          {/* Step 5: Review & Save */}
          {step === 5 && (
            <div className="space-y-4">
              <p className="text-sm text-gray-400">
                Review and edit the generated template before saving.
              </p>
              
              {helperNotes && (
                <div className="border border-blue-500/30 bg-blue-900/20 rounded-lg p-4">
                  <div className="text-sm font-semibold text-blue-400 mb-2">
                    AI Notes
                  </div>
                  <p className="text-sm text-gray-300">{helperNotes}</p>
                </div>
              )}

              <Textarea
                className="bg-gray-900 border-gray-700 text-white font-mono text-xs h-96"
                value={draftTemplateBody}
                onChange={(e) => setDraftTemplateBody(e.target.value)}
              />
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-700 flex justify-between items-center">
          <div>
            {step > 1 && step < 5 && (
              /* No white background buttons - use dark styling */
              <Button variant="outline" className="border-gray-600 text-white hover:bg-gray-700" onClick={() => setStep(step - 1)}>
                <ChevronLeft className="w-4 h-4 mr-1" />
                Back
              </Button>
            )}
          </div>
          
          <div className="flex gap-3">
            {step === 1 && (
              <Button 
                onClick={() => setStep(2)} 
                disabled={!canProceedFromStep1}
                className="bg-blue-600 hover:bg-blue-700"
              >
                Next
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            )}
            
            {step === 2 && (
              <Button 
                onClick={() => setStep(3)} 
                disabled={!canProceedFromStep2}
                className="bg-blue-600 hover:bg-blue-700"
              >
                Next
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            )}
            
            {step === 3 && (
              <Button 
                onClick={() => setStep(4)}
                className="bg-blue-600 hover:bg-blue-700"
              >
                Next
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            )}
            
            {step === 5 && (
              <Button
                onClick={handleCreateTemplate}
                disabled={isCreating || !draftTemplateBody}
                className="bg-green-600 hover:bg-green-700"
              >
                {isCreating ? 'Saving...' : 'Save Template'}
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}