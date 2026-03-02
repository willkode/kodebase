import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { 
  Lightbulb, Plus, Play, RotateCcw, ChevronRight, CheckCircle2, 
  AlertCircle, XCircle, Clock, Loader2, ArrowLeft, GitCompare,
  Target, Shield, Layers, FlaskConical, Award, TrendingUp
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import toast from "react-hot-toast";

const STEPS = [
  { type: 'reality_check', label: 'Reality Check', icon: Target, color: 'cyan' },
  { type: 'assumptions_risks', label: 'Assumptions & Risks', icon: Shield, color: 'amber' },
  { type: 'mvp_scope', label: 'MVP Scope', icon: Layers, color: 'purple' },
  { type: 'validation_experiments', label: 'Experiments', icon: FlaskConical, color: 'green' },
  { type: 'final_verdict', label: 'Final Verdict', icon: Award, color: 'pink' }
];

const verdictConfig = {
  strong_go: { label: 'Strong Go', color: 'text-green-400', bg: 'bg-green-500/20', border: 'border-green-500/30' },
  conditional_go: { label: 'Conditional Go', color: 'text-yellow-400', bg: 'bg-yellow-500/20', border: 'border-yellow-500/30' },
  pivot_recommended: { label: 'Pivot Recommended', color: 'text-orange-400', bg: 'bg-orange-500/20', border: 'border-orange-500/30' },
  no_go: { label: 'No Go', color: 'text-red-400', bg: 'bg-red-500/20', border: 'border-red-500/30' }
};

export default function IdeaValidator() {
  const [showNewIdea, setShowNewIdea] = useState(false);
  const [selectedValidation, setSelectedValidation] = useState(null);
  const [compareMode, setCompareMode] = useState(false);
  const [compareIds, setCompareIds] = useState([]);
  const [formData, setFormData] = useState({
    idea_title: '',
    idea_text: '',
    target_audience: '',
    problem_statement: '',
    existing_solutions: '',
    depth: 'quick'
  });
  
  const queryClient = useQueryClient();

  const { data: user } = useQuery({
    queryKey: ['user'],
    queryFn: () => base44.auth.me()
  });

  const { data: validations = [], isLoading } = useQuery({
    queryKey: ['idea-validations', user?.id],
    queryFn: () => base44.entities.IdeaValidation.filter({ owner_user_id: user?.id }, '-created_date'),
    enabled: !!user?.id
  });

  const { data: steps = [] } = useQuery({
    queryKey: ['validation-steps', selectedValidation?.id],
    queryFn: () => base44.entities.ValidationStep.filter({ 
      validation_id: selectedValidation?.id,
      owner_user_id: user?.id 
    }, 'step_number'),
    enabled: !!selectedValidation?.id && !!user?.id
  });

  const createMutation = useMutation({
    mutationFn: async (data) => {
      return await base44.entities.IdeaValidation.create({
        ...data,
        owner_user_id: user.id,
        status: 'draft',
        current_step: 0
      });
    },
    onSuccess: (newValidation) => {
      toast.success('Idea created');
      setShowNewIdea(false);
      setFormData({ idea_title: '', idea_text: '', target_audience: '', problem_statement: '', existing_solutions: '', depth: 'quick' });
      queryClient.invalidateQueries(['idea-validations']);
      setSelectedValidation(newValidation);
    },
    onError: () => toast.error('Failed to create idea')
  });

  const runStepMutation = useMutation({
    mutationFn: async ({ validation_id, step_type, run_number }) => {
      const response = await base44.functions.invoke('runIdeaValidation', {
        validation_id,
        step_type,
        run_number
      });
      return response.data;
    },
    onSuccess: (data) => {
      toast.success(`${data.next_step ? 'Step completed' : 'Validation complete!'}`);
      queryClient.invalidateQueries(['validation-steps']);
      queryClient.invalidateQueries(['idea-validations']);
    },
    onError: (error) => {
      toast.error(error.response?.data?.error || 'Step failed');
    }
  });

  const runFullValidation = async (validation) => {
    for (const step of STEPS) {
      await runStepMutation.mutateAsync({
        validation_id: validation.id,
        step_type: step.type,
        run_number: 1
      });
    }
  };

  const getLatestRunNumber = () => {
    if (steps.length === 0) return 1;
    return Math.max(...steps.map(s => s.run_number || 1));
  };

  const rerunValidation = async () => {
    const newRunNumber = getLatestRunNumber() + 1;
    for (const step of STEPS) {
      await runStepMutation.mutateAsync({
        validation_id: selectedValidation.id,
        step_type: step.type,
        run_number: newRunNumber
      });
    }
  };

  const getStepStatus = (stepType) => {
    const step = steps.find(s => s.step_type === stepType && s.run_number === getLatestRunNumber());
    return step?.status || 'pending';
  };

  const getStepData = (stepType) => {
    const step = steps.find(s => s.step_type === stepType && s.run_number === getLatestRunNumber());
    return step?.output_data;
  };

  const getScoreColor = (score) => {
    if (score >= 70) return 'text-green-400';
    if (score >= 50) return 'text-yellow-400';
    if (score >= 30) return 'text-orange-400';
    return 'text-red-400';
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-[#0a0e17] text-white flex items-center justify-center">
        <div className="text-center">
          <Lightbulb className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-2">Sign in to validate ideas</h2>
          <p className="text-gray-400 mb-6">Create an account to start validating your app ideas</p>
          <Button onClick={() => base44.auth.redirectToLogin()} className="bg-gradient-to-r from-yellow-500 to-orange-500">
            Sign In
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      {/* Header */}
      <div className="relative overflow-hidden border-b border-gray-800/50">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-yellow-600/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-orange-600/10 rounded-full blur-3xl" />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-xl">
                <Lightbulb className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white">Idea Validator</h1>
                <p className="text-gray-400">Validate your app ideas with AI-powered analysis</p>
              </div>
            </div>
            <div className="flex gap-3">
              <Button
                onClick={() => setShowNewIdea(true)}
                className="bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 rounded-xl"
              >
                <Plus className="w-4 h-4 mr-2" />
                New Idea
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {selectedValidation ? (
          <ValidationDetail 
            validation={selectedValidation}
            steps={steps}
            onBack={() => setSelectedValidation(null)}
            onRunStep={(stepType) => runStepMutation.mutate({ 
              validation_id: selectedValidation.id, 
              step_type: stepType,
              run_number: getLatestRunNumber()
            })}
            onRunAll={() => runFullValidation(selectedValidation)}
            onRerun={rerunValidation}
            isRunning={runStepMutation.isPending}
            getStepStatus={getStepStatus}
            getStepData={getStepData}
            getScoreColor={getScoreColor}
            latestRunNumber={getLatestRunNumber()}
          />
        ) : (
          <ValidationList 
            validations={validations}
            isLoading={isLoading}
            onSelect={setSelectedValidation}
            onNew={() => setShowNewIdea(true)}
            getScoreColor={getScoreColor}
          />
        )}
      </div>

      {/* New Idea Dialog */}
      <Dialog open={showNewIdea} onOpenChange={setShowNewIdea}>
        <DialogContent className="bg-[#0d1117] border-gray-800 text-white max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-white flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-lg">
                <Lightbulb className="w-5 h-5 text-white" />
              </div>
              Submit New Idea
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <div>
              <label className="text-sm font-medium text-gray-300 mb-2 block">Idea Title *</label>
              <Input
                value={formData.idea_title}
                onChange={(e) => setFormData({ ...formData, idea_title: e.target.value })}
                placeholder="e.g., AI-powered meal planner for busy professionals"
                className="bg-[#161b22] border-gray-700 text-white h-12 rounded-xl"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-300 mb-2 block">Full Description *</label>
              <Textarea
                value={formData.idea_text}
                onChange={(e) => setFormData({ ...formData, idea_text: e.target.value })}
                placeholder="Describe your idea in detail. What does it do? How does it work?"
                className="bg-[#161b22] border-gray-700 text-white rounded-xl min-h-[120px]"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-300 mb-2 block">Target Audience</label>
              <Input
                value={formData.target_audience}
                onChange={(e) => setFormData({ ...formData, target_audience: e.target.value })}
                placeholder="Who is this for? e.g., Working parents, small business owners"
                className="bg-[#161b22] border-gray-700 text-white h-12 rounded-xl"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-300 mb-2 block">Problem Statement</label>
              <Textarea
                value={formData.problem_statement}
                onChange={(e) => setFormData({ ...formData, problem_statement: e.target.value })}
                placeholder="What problem does this solve? Why is it painful?"
                className="bg-[#161b22] border-gray-700 text-white rounded-xl min-h-[80px]"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-300 mb-2 block">Existing Solutions</label>
              <Input
                value={formData.existing_solutions}
                onChange={(e) => setFormData({ ...formData, existing_solutions: e.target.value })}
                placeholder="What do people use today? Any competitors?"
                className="bg-[#161b22] border-gray-700 text-white h-12 rounded-xl"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-300 mb-2 block">Validation Depth</label>
              <Select value={formData.depth} onValueChange={(v) => setFormData({ ...formData, depth: v })}>
                <SelectTrigger className="bg-[#161b22] border-gray-700 text-white h-12 rounded-xl">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-[#161b22] border-gray-700">
                  <SelectItem value="quick" className="text-white">Quick (faster, less detailed)</SelectItem>
                  <SelectItem value="deep" className="text-white">Deep (thorough analysis)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex gap-3 pt-4">
              <Button variant="outline" onClick={() => setShowNewIdea(false)} className="flex-1 border-gray-700 text-gray-300 bg-transparent hover:bg-white/5 rounded-xl">
                Cancel
              </Button>
              <Button
                onClick={() => createMutation.mutate(formData)}
                disabled={!formData.idea_title || !formData.idea_text || createMutation.isPending}
                className="flex-1 bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 rounded-xl"
              >
                {createMutation.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Create & Start Validation'}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function ValidationList({ validations, isLoading, onSelect, onNew, getScoreColor }) {
  if (isLoading) {
    return (
      <div className="text-center py-20">
        <Loader2 className="w-8 h-8 text-yellow-400 animate-spin mx-auto mb-4" />
        <p className="text-gray-400">Loading your ideas...</p>
      </div>
    );
  }

  if (validations.length === 0) {
    return (
      <div className="text-center py-20">
        <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-yellow-500/20 to-orange-500/20 flex items-center justify-center">
          <Lightbulb className="w-10 h-10 text-yellow-400" />
        </div>
        <h2 className="text-2xl font-bold text-white mb-2">No ideas yet</h2>
        <p className="text-gray-400 mb-6">Submit your first idea to start validating</p>
        <Button onClick={onNew} className="bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 rounded-xl">
          <Plus className="w-4 h-4 mr-2" />
          Submit First Idea
        </Button>
      </div>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {validations.map((v) => {
        const verdict = v.final_verdict ? verdictConfig[v.final_verdict] : null;
        
        return (
          <Card 
            key={v.id} 
            className="bg-[#161b22] border-gray-800 hover:border-yellow-500/50 transition-all cursor-pointer"
            onClick={() => onSelect(v)}
          >
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-3">
                <h3 className="font-semibold text-white text-lg line-clamp-2">{v.idea_title}</h3>
                {v.final_score !== undefined && (
                  <span className={`text-2xl font-bold ${getScoreColor(v.final_score)}`}>
                    {v.final_score}
                  </span>
                )}
              </div>
              
              <p className="text-sm text-gray-400 line-clamp-2 mb-4">{v.idea_text}</p>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {v.status === 'completed' && verdict && (
                    <span className={`text-xs px-2 py-1 rounded-lg ${verdict.bg} ${verdict.color} ${verdict.border} border`}>
                      {verdict.label}
                    </span>
                  )}
                  {v.status === 'validating' && (
                    <span className="text-xs px-2 py-1 rounded-lg bg-blue-500/20 text-blue-400 border border-blue-500/30 flex items-center gap-1">
                      <Loader2 className="w-3 h-3 animate-spin" />
                      Validating
                    </span>
                  )}
                  {v.status === 'draft' && (
                    <span className="text-xs px-2 py-1 rounded-lg bg-gray-600/20 text-gray-400 border border-gray-600/30">
                      Draft
                    </span>
                  )}
                </div>
                <ChevronRight className="w-5 h-5 text-gray-600" />
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}

function ValidationDetail({ 
  validation, steps, onBack, onRunStep, onRunAll, onRerun, 
  isRunning, getStepStatus, getStepData, getScoreColor, latestRunNumber 
}) {
  const [expandedStep, setExpandedStep] = useState(null);
  const verdict = validation.final_verdict ? verdictConfig[validation.final_verdict] : null;

  const statusIcon = {
    pending: <Clock className="w-5 h-5 text-gray-500" />,
    running: <Loader2 className="w-5 h-5 text-blue-400 animate-spin" />,
    completed: <CheckCircle2 className="w-5 h-5 text-green-400" />,
    failed: <XCircle className="w-5 h-5 text-red-400" />
  };

  return (
    <div className="space-y-6">
      {/* Back & Actions */}
      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={onBack} className="text-gray-400 hover:text-white hover:bg-white/5">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Ideas
        </Button>
        <div className="flex gap-2">
          {validation.status === 'completed' && (
            <Button 
              variant="outline" 
              onClick={onRerun}
              disabled={isRunning}
              className="border-gray-700 text-gray-300 hover:bg-white/5 bg-transparent rounded-xl"
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              Re-run Validation
            </Button>
          )}
          {validation.status !== 'completed' && (
            <Button 
              onClick={onRunAll}
              disabled={isRunning}
              className="bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 rounded-xl"
            >
              {isRunning ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Play className="w-4 h-4 mr-2" />}
              Run Full Validation
            </Button>
          )}
        </div>
      </div>

      {/* Idea Header */}
      <Card className="bg-[#161b22] border-gray-800">
        <CardContent className="p-6">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-white mb-2">{validation.idea_title}</h2>
              <p className="text-gray-400 mb-4">{validation.idea_text}</p>
              <div className="flex flex-wrap gap-4 text-sm">
                {validation.target_audience && (
                  <div>
                    <span className="text-gray-500">Audience:</span>
                    <span className="text-gray-300 ml-2">{validation.target_audience}</span>
                  </div>
                )}
                {validation.depth && (
                  <div>
                    <span className="text-gray-500">Depth:</span>
                    <span className="text-gray-300 ml-2 capitalize">{validation.depth}</span>
                  </div>
                )}
                {latestRunNumber > 1 && (
                  <div>
                    <span className="text-gray-500">Run:</span>
                    <span className="text-gray-300 ml-2">#{latestRunNumber}</span>
                  </div>
                )}
              </div>
            </div>
            
            {validation.final_score !== undefined && (
              <div className="text-center ml-6">
                <div className={`text-5xl font-bold ${getScoreColor(validation.final_score)}`}>
                  {validation.final_score}
                </div>
                <div className="text-sm text-gray-500">Overall Score</div>
                {verdict && (
                  <div className={`mt-2 text-sm px-3 py-1 rounded-lg ${verdict.bg} ${verdict.color} ${verdict.border} border`}>
                    {verdict.label}
                  </div>
                )}
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Validation Steps */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-white">Validation Pipeline</h3>
        
        {STEPS.map((step, idx) => {
          const status = getStepStatus(step.type);
          const data = getStepData(step.type);
          const isExpanded = expandedStep === step.type;
          const stepRecord = steps.find(s => s.step_type === step.type && s.run_number === latestRunNumber);
          
          return (
            <Card 
              key={step.type} 
              className={`bg-[#161b22] border-gray-800 transition-all ${
                status === 'completed' ? 'hover:border-green-500/30 cursor-pointer' : ''
              }`}
              onClick={() => status === 'completed' && setExpandedStep(isExpanded ? null : step.type)}
            >
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-xl bg-${step.color}-500/20 flex items-center justify-center`}>
                      <step.icon className={`w-5 h-5 text-${step.color}-400`} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-500">Step {idx + 1}</span>
                        {stepRecord?.score !== undefined && (
                          <span className={`text-xs font-semibold ${getScoreColor(stepRecord.score)}`}>
                            Score: {stepRecord.score}
                          </span>
                        )}
                      </div>
                      <h4 className="font-medium text-white">{step.label}</h4>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    {statusIcon[status]}
                    {status === 'pending' && !isRunning && (
                      <Button 
                        size="sm" 
                        onClick={(e) => { e.stopPropagation(); onRunStep(step.type); }}
                        className="bg-gray-700 hover:bg-gray-600 rounded-lg text-xs"
                      >
                        Run
                      </Button>
                    )}
                    {status === 'completed' && (
                      <ChevronRight className={`w-5 h-5 text-gray-500 transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
                    )}
                  </div>
                </div>
                
                {/* Expanded Content */}
                {isExpanded && data && (
                  <div className="mt-4 pt-4 border-t border-gray-800">
                    <StepOutput stepType={step.type} data={data} />
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

function StepOutput({ stepType, data }) {
  switch (stepType) {
    case 'reality_check':
      return (
        <div className="space-y-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-3 bg-[#0d1117] rounded-lg">
              <div className="text-2xl font-bold text-cyan-400">{data.reality_signal}</div>
              <div className="text-xs text-gray-500">Reality Signal</div>
            </div>
            <div className="p-3 bg-[#0d1117] rounded-lg">
              <div className="text-2xl font-bold text-orange-400">{data.duplicate_likelihood}%</div>
              <div className="text-xs text-gray-500">Duplicate Risk</div>
            </div>
            <div className="p-3 bg-[#0d1117] rounded-lg">
              <div className="text-lg font-bold text-white capitalize">{data.market_size_estimate}</div>
              <div className="text-xs text-gray-500">Market Size</div>
            </div>
            <div className="p-3 bg-[#0d1117] rounded-lg">
              <div className="text-lg font-bold text-white capitalize">{data.timing_assessment?.replace('_', ' ')}</div>
              <div className="text-xs text-gray-500">Timing</div>
            </div>
          </div>
          
          {data.key_insight && (
            <div className="p-3 bg-cyan-500/10 border border-cyan-500/30 rounded-lg">
              <div className="text-sm text-cyan-300">{data.key_insight}</div>
            </div>
          )}
          
          {data.evidence?.length > 0 && (
            <div>
              <h5 className="text-sm font-medium text-gray-300 mb-2">Evidence</h5>
              <ul className="space-y-1">
                {data.evidence.map((e, i) => (
                  <li key={i} className="text-sm text-gray-400 flex items-start gap-2">
                    <span className="text-cyan-400">•</span> {e}
                  </li>
                ))}
              </ul>
            </div>
          )}
          
          {data.top_similars?.length > 0 && (
            <div>
              <h5 className="text-sm font-medium text-gray-300 mb-2">Similar Products</h5>
              <div className="grid gap-2">
                {data.top_similars.map((s, i) => (
                  <div key={i} className="p-2 bg-[#0d1117] rounded-lg">
                    <div className="font-medium text-white text-sm">{s.name}</div>
                    <div className="text-xs text-gray-500">{s.description}</div>
                    <div className="text-xs text-cyan-400 mt-1">Differentiator: {s.differentiator}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {data.pivot_hints?.length > 0 && (
            <div>
              <h5 className="text-sm font-medium text-gray-300 mb-2">Pivot Hints</h5>
              <ul className="space-y-1">
                {data.pivot_hints.map((p, i) => (
                  <li key={i} className="text-sm text-gray-400 flex items-start gap-2">
                    <TrendingUp className="w-4 h-4 text-yellow-400 flex-shrink-0 mt-0.5" /> {p}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      );

    case 'assumptions_risks':
      return (
        <div className="space-y-4">
          {data.critical_assumptions?.length > 0 && (
            <div>
              <h5 className="text-sm font-medium text-gray-300 mb-2">Critical Assumptions</h5>
              <div className="space-y-2">
                {data.critical_assumptions.map((a, i) => (
                  <div key={i} className="p-2 bg-[#0d1117] rounded-lg flex items-start justify-between">
                    <span className="text-sm text-gray-300">{a.assumption}</span>
                    <span className={`text-xs px-2 py-0.5 rounded ${a.testable ? 'bg-green-500/20 text-green-400' : 'bg-gray-600/20 text-gray-400'}`}>
                      {a.testable ? 'Testable' : 'Hard to test'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
          
          {data.risks?.length > 0 && (
            <div>
              <h5 className="text-sm font-medium text-gray-300 mb-2">Risks</h5>
              <div className="space-y-2">
                {data.risks.map((r, i) => (
                  <div key={i} className="p-3 bg-[#0d1117] rounded-lg">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-white">{r.risk}</span>
                      <span className={`text-xs px-2 py-0.5 rounded ${
                        r.severity === 'high' ? 'bg-red-500/20 text-red-400' :
                        r.severity === 'medium' ? 'bg-yellow-500/20 text-yellow-400' :
                        'bg-gray-600/20 text-gray-400'
                      }`}>{r.severity}</span>
                    </div>
                    <div className="text-xs text-gray-500">Mitigation: {r.mitigation}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {data.dealbreakers?.length > 0 && (
            <div>
              <h5 className="text-sm font-medium text-red-400 mb-2">Dealbreakers</h5>
              <ul className="space-y-1">
                {data.dealbreakers.map((d, i) => (
                  <li key={i} className="text-sm text-red-300 flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" /> {d}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      );

    case 'mvp_scope':
      return (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="p-3 bg-[#0d1117] rounded-lg">
              <div className="text-2xl font-bold text-purple-400">{data.time_estimate_weeks} weeks</div>
              <div className="text-xs text-gray-500">Time Estimate</div>
            </div>
            <div className="p-3 bg-[#0d1117] rounded-lg">
              <div className="text-2xl font-bold text-white">{data.complexity_score}/10</div>
              <div className="text-xs text-gray-500">Complexity</div>
            </div>
          </div>

          {data.mvp_summary && (
            <div className="p-3 bg-purple-500/10 border border-purple-500/30 rounded-lg">
              <div className="text-sm text-purple-300">{data.mvp_summary}</div>
            </div>
          )}

          {data.core_features?.length > 0 && (
            <div>
              <h5 className="text-sm font-medium text-gray-300 mb-2">Core Features</h5>
              <div className="space-y-2">
                {data.core_features.map((f, i) => (
                  <div key={i} className="p-2 bg-[#0d1117] rounded-lg flex items-start justify-between">
                    <div>
                      <span className="text-sm text-white">{f.feature}</span>
                      <div className="text-xs text-gray-500">{f.rationale}</div>
                    </div>
                    <span className="text-xs px-2 py-0.5 rounded bg-purple-500/20 text-purple-400">
                      P{f.priority}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {data.success_metrics?.length > 0 && (
            <div>
              <h5 className="text-sm font-medium text-gray-300 mb-2">Success Metrics</h5>
              <div className="grid gap-2">
                {data.success_metrics.map((m, i) => (
                  <div key={i} className="p-2 bg-[#0d1117] rounded-lg">
                    <div className="text-sm text-white">{m.metric}</div>
                    <div className="text-xs text-green-400">Target: {m.target}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {data.tech_stack_suggestions?.length > 0 && (
            <div>
              <h5 className="text-sm font-medium text-gray-300 mb-2">Suggested Tech Stack</h5>
              <div className="flex flex-wrap gap-2">
                {data.tech_stack_suggestions.map((t, i) => (
                  <span key={i} className="text-xs px-2 py-1 rounded bg-gray-700 text-gray-300">{t}</span>
                ))}
              </div>
            </div>
          )}
        </div>
      );

    case 'validation_experiments':
      return (
        <div className="space-y-4">
          {data.minimum_viable_test && (
            <div className="p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
              <h5 className="text-sm font-medium text-green-400 mb-2">🚀 Minimum Viable Test (Start Today)</h5>
              <p className="text-sm text-gray-300 mb-2">{data.minimum_viable_test.description}</p>
              <div className="text-xs text-gray-500">Time needed: {data.minimum_viable_test.time_needed}</div>
              {data.minimum_viable_test.steps?.length > 0 && (
                <ol className="mt-2 space-y-1">
                  {data.minimum_viable_test.steps.map((s, i) => (
                    <li key={i} className="text-xs text-gray-400">{i + 1}. {s}</li>
                  ))}
                </ol>
              )}
            </div>
          )}

          {data.experiments?.length > 0 && (
            <div>
              <h5 className="text-sm font-medium text-gray-300 mb-2">Validation Experiments</h5>
              <div className="space-y-3">
                {data.experiments.map((e, i) => (
                  <div key={i} className="p-3 bg-[#0d1117] rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-white">{e.name}</span>
                      <span className="text-xs px-2 py-0.5 rounded bg-green-500/20 text-green-400">P{e.priority}</span>
                    </div>
                    <div className="text-sm text-gray-400 mb-2">{e.hypothesis}</div>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div><span className="text-gray-500">Method:</span> <span className="text-gray-300">{e.method}</span></div>
                      <div><span className="text-gray-500">Success:</span> <span className="text-gray-300">{e.success_criteria}</span></div>
                      <div><span className="text-gray-500">Time:</span> <span className="text-gray-300">{e.time_cost}</span></div>
                      <div><span className="text-gray-500">Cost:</span> <span className="text-gray-300">{e.money_cost}</span></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      );

    case 'final_verdict':
      const verdictStyle = verdictConfig[data.verdict] || {};
      return (
        <div className="space-y-4">
          <div className={`p-4 rounded-lg border ${verdictStyle.bg} ${verdictStyle.border}`}>
            <div className="flex items-center justify-between mb-2">
              <span className={`text-xl font-bold ${verdictStyle.color}`}>{verdictStyle.label}</span>
              <span className="text-sm text-gray-400">Confidence: {data.confidence_level}</span>
            </div>
            <p className="text-gray-300">{data.summary}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {data.strengths?.length > 0 && (
              <div>
                <h5 className="text-sm font-medium text-green-400 mb-2">Strengths</h5>
                <ul className="space-y-1">
                  {data.strengths.map((s, i) => (
                    <li key={i} className="text-sm text-gray-300 flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" /> {s}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {data.weaknesses?.length > 0 && (
              <div>
                <h5 className="text-sm font-medium text-red-400 mb-2">Weaknesses</h5>
                <ul className="space-y-1">
                  {data.weaknesses.map((w, i) => (
                    <li key={i} className="text-sm text-gray-300 flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" /> {w}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {data.next_steps?.length > 0 && (
            <div>
              <h5 className="text-sm font-medium text-gray-300 mb-2">Next Steps</h5>
              <ol className="space-y-2">
                {data.next_steps.map((n, i) => (
                  <li key={i} className="flex items-start gap-3 p-2 bg-[#0d1117] rounded-lg">
                    <span className="w-6 h-6 rounded-full bg-yellow-500/20 text-yellow-400 flex items-center justify-center text-xs font-bold flex-shrink-0">
                      {i + 1}
                    </span>
                    <span className="text-sm text-gray-300">{n}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {data.final_recommendation && (
            <div className="p-3 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
              <h5 className="text-sm font-medium text-yellow-400 mb-1">Final Recommendation</h5>
              <p className="text-sm text-gray-300">{data.final_recommendation}</p>
            </div>
          )}
        </div>
      );

    default:
      return <pre className="text-xs text-gray-400 overflow-auto">{JSON.stringify(data, null, 2)}</pre>;
  }
}