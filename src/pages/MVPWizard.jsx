import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { useNavigate, useSearchParams } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { ArrowRight, ArrowLeft, Check, Sparkles, Wand2, Users, Target, Layers, GitBranch, Wrench, Shield, Eye, FileText, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";

const STEPS = [
  { key: 'vision', label: 'Vision', icon: Eye, gradient: 'from-blue-500 to-cyan-500' },
  { key: 'audience', label: 'Audience', icon: Users, gradient: 'from-amber-500 to-orange-500' },
  { key: 'jobs', label: 'Jobs', icon: Target, gradient: 'from-green-500 to-emerald-500' },
  { key: 'features', label: 'Features', icon: Layers, gradient: 'from-purple-500 to-pink-500' },
  { key: 'journeys', label: 'Journeys', icon: GitBranch, gradient: 'from-cyan-500 to-teal-500' },
  { key: 'technical', label: 'Technical', icon: Wrench, gradient: 'from-red-500 to-rose-500' },
  { key: 'constraints', label: 'Constraints', icon: Shield, gradient: 'from-indigo-500 to-purple-500' },
  { key: 'review', label: 'Review', icon: Sparkles, gradient: 'from-purple-500 to-pink-500' }
];

export default function MVPWizard() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const projectId = searchParams.get('projectId');
  const [currentStep, setCurrentStep] = useState(0);
  const [creating, setCreating] = useState(false);
  const [showPRDModal, setShowPRDModal] = useState(false);
  const [prdText, setPrdText] = useState('');
  const [parsingPRD, setParsingPRD] = useState(false);
  const [creationProgress, setCreationProgress] = useState(0);
  const [creationPhase, setCreationPhase] = useState('');
  
  const [wizardData, setWizardData] = useState({
    projectName: '',
    oneLiner: '',
    vision: '',
    primaryAudience: '',
    userTypes: [''],
    mainProblem: '',
    firstWeekOutcome: '',
    jobs: [''],
    mustHave: [''],
    shouldHave: [''],
    couldHave: [''],
    signupJourney: '',
    dailyWorkflow: '',
    adminFlows: [''],
    authRequirements: '',
    rolesPermissions: '',
    integrations: [''],
    compliance: '',
    designPreferences: '',
    timeline: '',
    mustNots: ''
  });

  const { data: user } = useQuery({
    queryKey: ['user'],
    queryFn: () => base44.auth.me(),
  });

  const updateField = (field, value) => {
    setWizardData({ ...wizardData, [field]: value });
  };

  const updateArrayField = (field, index, value) => {
    const arr = [...wizardData[field]];
    arr[index] = value;
    setWizardData({ ...wizardData, [field]: arr });
  };

  const addArrayItem = (field) => {
    setWizardData({ ...wizardData, [field]: [...wizardData[field], ''] });
  };

  const removeArrayItem = (field, index) => {
    const arr = wizardData[field].filter((_, i) => i !== index);
    setWizardData({ ...wizardData, [field]: arr });
  };

  const handleNext = () => {
    if (currentStep < STEPS.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleImportPRD = async () => {
    if (!prdText.trim()) {
      toast.error('Please paste your PRD content');
      return;
    }

    setParsingPRD(true);
    try {
      const result = await base44.integrations.Core.InvokeLLM({
        prompt: `Parse the following Product Requirements Document (PRD) and extract structured information for an MVP wizard.

PRD Content:
${prdText}

Extract the following information from the PRD. If something is not mentioned, leave it empty or use reasonable defaults based on context.`,
        response_json_schema: {
          type: "object",
          properties: {
            projectName: { type: "string", description: "App/product name" },
            oneLiner: { type: "string", description: "One sentence description" },
            vision: { type: "string", description: "Vision statement, 3-5 sentences" },
            primaryAudience: { type: "string", description: "Primary target audience" },
            userTypes: { type: "array", items: { type: "string" }, description: "User types/roles" },
            mainProblem: { type: "string", description: "Main problem being solved" },
            firstWeekOutcome: { type: "string", description: "First week user outcome" },
            jobs: { type: "array", items: { type: "string" }, description: "Key user jobs/tasks" },
            mustHave: { type: "array", items: { type: "string" }, description: "Must-have features" },
            shouldHave: { type: "array", items: { type: "string" }, description: "Should-have features" },
            couldHave: { type: "array", items: { type: "string" }, description: "Nice-to-have features" },
            signupJourney: { type: "string", description: "Sign-up and first use flow" },
            dailyWorkflow: { type: "string", description: "Core daily workflow" },
            adminFlows: { type: "array", items: { type: "string" }, description: "Admin workflows" },
            authRequirements: { type: "string", description: "Auth requirements" },
            rolesPermissions: { type: "string", description: "Roles and permissions" },
            integrations: { type: "array", items: { type: "string" }, description: "External integrations" },
            compliance: { type: "string", description: "Compliance requirements" },
            designPreferences: { type: "string", description: "Design preferences" },
            timeline: { type: "string", description: "Timeline constraints" },
            mustNots: { type: "string", description: "Hard constraints / must nots" }
          }
        }
      });

      // Merge parsed data with current wizard data, ensuring arrays have at least one empty item
      setWizardData({
        projectName: result.projectName || wizardData.projectName,
        oneLiner: result.oneLiner || wizardData.oneLiner,
        vision: result.vision || wizardData.vision,
        primaryAudience: result.primaryAudience || wizardData.primaryAudience,
        userTypes: result.userTypes?.length > 0 ? result.userTypes : [''],
        mainProblem: result.mainProblem || wizardData.mainProblem,
        firstWeekOutcome: result.firstWeekOutcome || wizardData.firstWeekOutcome,
        jobs: result.jobs?.length > 0 ? result.jobs : [''],
        mustHave: result.mustHave?.length > 0 ? result.mustHave : [''],
        shouldHave: result.shouldHave?.length > 0 ? result.shouldHave : [''],
        couldHave: result.couldHave?.length > 0 ? result.couldHave : [''],
        signupJourney: result.signupJourney || wizardData.signupJourney,
        dailyWorkflow: result.dailyWorkflow || wizardData.dailyWorkflow,
        adminFlows: result.adminFlows?.length > 0 ? result.adminFlows : [''],
        authRequirements: result.authRequirements || wizardData.authRequirements,
        rolesPermissions: result.rolesPermissions || wizardData.rolesPermissions,
        integrations: result.integrations?.length > 0 ? result.integrations : [''],
        compliance: result.compliance || wizardData.compliance,
        designPreferences: result.designPreferences || wizardData.designPreferences,
        timeline: result.timeline || wizardData.timeline,
        mustNots: result.mustNots || wizardData.mustNots
      });

      toast.success('PRD imported successfully!');
      setShowPRDModal(false);
      setPrdText('');
    } catch (error) {
      console.error('Error parsing PRD:', error);
      toast.error('Failed to parse PRD');
    } finally {
      setParsingPRD(false);
    }
  };

  const handleComplete = async () => {
    setCreating(true);
    setCreationProgress(0);
    setCreationPhase('Initializing project...');
    
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      setCreationProgress(10);
      setCreationPhase('Creating project...');
      
      const project = await base44.entities.Project.create({
        workspace_id: user.workspace_id,
        name: wizardData.projectName,
        description: wizardData.oneLiner,
        app_type: 'web',
        target_platform: 'base44',
        status: 'planning',
        kind: 'mvp',
        stage: 'idea'
      });

      setCreationProgress(20);
      setCreationPhase('Building MVP map items...');
      await new Promise(resolve => setTimeout(resolve, 300));

      const mvpItems = [];

      mvpItems.push({
        project_id: project.id,
        type: 'problem',
        title: 'Core problem statement',
        description: wizardData.oneLiner,
        priority: 'must_have',
        order_index: 0
      });

      mvpItems.push({
        project_id: project.id,
        type: 'problem',
        title: 'Vision and success',
        description: wizardData.vision,
        priority: 'must_have',
        order_index: 1
      });

      mvpItems.push({
        project_id: project.id,
        type: 'audience',
        title: 'Primary audience',
        description: wizardData.primaryAudience,
        priority: 'must_have',
        order_index: 2
      });

      wizardData.userTypes.filter(t => t.trim()).forEach((userType, idx) => {
        mvpItems.push({
          project_id: project.id,
          type: 'audience',
          title: `User type: ${userType}`,
          description: '',
          priority: 'should_have',
          order_index: 3 + idx
        });
      });

      mvpItems.push({
        project_id: project.id,
        type: 'problem',
        title: 'Main problem for audience',
        description: wizardData.mainProblem,
        priority: 'must_have',
        order_index: 10
      });

      mvpItems.push({
        project_id: project.id,
        type: 'user_flow',
        title: 'First-week outcome',
        description: wizardData.firstWeekOutcome,
        priority: 'must_have',
        order_index: 20
      });

      wizardData.jobs.filter(j => j.trim()).forEach((job, idx) => {
        mvpItems.push({
          project_id: project.id,
          type: 'user_flow',
          title: `Job: ${job}`,
          description: '',
          priority: 'must_have',
          order_index: 21 + idx
        });
      });

      wizardData.mustHave.filter(f => f.trim()).forEach((feature, idx) => {
        mvpItems.push({
          project_id: project.id,
          type: 'feature',
          title: feature,
          description: '',
          priority: 'must_have',
          order_index: 100 + idx
        });
      });

      wizardData.shouldHave.filter(f => f.trim()).forEach((feature, idx) => {
        mvpItems.push({
          project_id: project.id,
          type: 'feature',
          title: feature,
          description: '',
          priority: 'should_have',
          order_index: 200 + idx
        });
      });

      wizardData.couldHave.filter(f => f.trim()).forEach((feature, idx) => {
        mvpItems.push({
          project_id: project.id,
          type: 'nice_to_have',
          title: feature,
          description: '',
          priority: 'could_have',
          order_index: 300 + idx
        });
      });

      if (wizardData.signupJourney.trim()) {
        mvpItems.push({
          project_id: project.id,
          type: 'user_flow',
          title: 'Sign-up and first-success journey',
          description: wizardData.signupJourney,
          priority: 'must_have',
          order_index: 400
        });
      }

      if (wizardData.dailyWorkflow.trim()) {
        mvpItems.push({
          project_id: project.id,
          type: 'user_flow',
          title: 'Core daily workflow',
          description: wizardData.dailyWorkflow,
          priority: 'must_have',
          order_index: 401
        });
      }

      wizardData.adminFlows.filter(f => f.trim()).forEach((flow, idx) => {
        mvpItems.push({
          project_id: project.id,
          type: 'user_flow',
          title: `Admin flow: ${flow}`,
          description: '',
          priority: 'should_have',
          order_index: 402 + idx
        });
      });

      if (wizardData.authRequirements.trim()) {
        mvpItems.push({
          project_id: project.id,
          type: 'technical_requirement',
          title: 'Authentication',
          description: wizardData.authRequirements,
          priority: 'must_have',
          order_index: 500
        });
      }

      if (wizardData.rolesPermissions.trim()) {
        mvpItems.push({
          project_id: project.id,
          type: 'technical_requirement',
          title: 'Roles and permissions',
          description: wizardData.rolesPermissions,
          priority: 'should_have',
          order_index: 501
        });
      }

      wizardData.integrations.filter(i => i.trim()).forEach((integration, idx) => {
        mvpItems.push({
          project_id: project.id,
          type: 'technical_requirement',
          title: `Integration: ${integration}`,
          description: '',
          priority: 'should_have',
          order_index: 502 + idx
        });
      });

      if (wizardData.compliance.trim()) {
        mvpItems.push({
          project_id: project.id,
          type: 'technical_requirement',
          title: 'Compliance and logging',
          description: wizardData.compliance,
          priority: 'should_have',
          order_index: 510
        });
      }

      if (wizardData.designPreferences.trim()) {
        mvpItems.push({
          project_id: project.id,
          type: 'technical_requirement',
          title: 'Design and brand preferences',
          description: wizardData.designPreferences,
          priority: 'could_have',
          order_index: 600
        });
      }

      if (wizardData.timeline.trim()) {
        mvpItems.push({
          project_id: project.id,
          type: 'technical_requirement',
          title: 'Timeline and constraints',
          description: wizardData.timeline,
          priority: 'must_have',
          order_index: 601
        });
      }

      if (wizardData.mustNots.trim()) {
        mvpItems.push({
          project_id: project.id,
          type: 'technical_requirement',
          title: 'Constraints / must nots',
          description: wizardData.mustNots,
          priority: 'must_have',
          order_index: 602
          });
          }

          setCreationProgress(50);
          setCreationPhase('Saving MVP items...');
          await base44.entities.MVPMapItem.bulkCreate(mvpItems);

          setCreationProgress(75);
          setCreationPhase('Generating tasks from features...');
          await new Promise(resolve => setTimeout(resolve, 500));
          await base44.functions.invoke('generateTasks', { project_id: project.id });

          setCreationProgress(95);
          setCreationPhase('Finalizing...');

      setCreationProgress(100);
      setCreationPhase('Complete!');
      await new Promise(resolve => setTimeout(resolve, 500));
      
      toast.success('MVP created successfully!');
      navigate(createPageUrl('ProjectOverview') + `?id=${project.id}`);
    } catch (error) {
      console.error('Error creating MVP:', error);
      toast.error('Failed to create MVP');
      setCreating(false);
      setCreationProgress(0);
      setCreationPhase('');
    }
  };

  const currentStepData = STEPS[currentStep];
  const progress = ((currentStep + 1) / STEPS.length) * 100;

  const renderArrayInputs = (field, placeholder, maxItems = 5) => (
    <div className="space-y-3">
      {wizardData[field].map((item, idx) => (
        <div key={idx} className="flex gap-3">
          <Input
            value={item}
            onChange={(e) => updateArrayField(field, idx, e.target.value)}
            placeholder={`${placeholder} ${idx + 1}`}
            className="bg-[#0d1117] border-gray-700 text-white placeholder-gray-500 h-12 rounded-xl focus:border-purple-500 focus:ring-purple-500/20"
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
      {wizardData[field].length < maxItems && (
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

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      {/* Hero Header */}
      <div className="relative overflow-hidden border-b border-gray-800/50">
        <div className="absolute inset-0">
          <div className={`absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br ${currentStepData.gradient} opacity-10 rounded-full blur-3xl`} />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-pink-600/10 rounded-full blur-3xl" />
        </div>
        
        <div className="relative max-w-[1300px] mx-auto px-6 py-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className={`p-3 bg-gradient-to-br ${currentStepData.gradient} rounded-xl`}>
                  <Wand2 className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-white">MVP Wizard</h1>
                  <p className="text-gray-400">Map out your MVP in 8 guided steps</p>
                </div>
              </div>
              <Button
                onClick={() => setShowPRDModal(true)}
                variant="outline"
                className="border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/10 bg-transparent rounded-xl"
              >
                <FileText className="w-4 h-4 mr-2" />
                Import from PRD
              </Button>
            </div>

            {/* Step Progress */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2">
              {STEPS.map((step, idx) => {
                const Icon = step.icon;
                const isActive = idx === currentStep;
                const isCompleted = idx < currentStep;
                
                return (
                  <button
                    key={step.key}
                    onClick={() => setCurrentStep(idx)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all whitespace-nowrap ${
                      isActive 
                        ? `bg-gradient-to-r ${step.gradient} text-white` 
                        : isCompleted
                          ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                          : 'bg-[#161b22] text-gray-400 border border-gray-800 hover:border-gray-700'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="text-sm font-medium">{step.label}</span>
                    {isCompleted && <Check className="w-4 h-4" />}
                  </button>
                );
              })}
            </div>

            {/* Progress Bar */}
            <div className="mt-4">
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="text-gray-500">Step {currentStep + 1} of {STEPS.length}</span>
                <span className="text-gray-400">{Math.round(progress)}% Complete</span>
              </div>
              <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                <motion.div 
                  className={`h-full bg-gradient-to-r ${currentStepData.gradient}`}
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="max-w-[1300px] mx-auto px-6 py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            {/* Step Content Card */}
            <div className="bg-[#161b22] border border-gray-800 rounded-2xl overflow-hidden mb-8">
              {/* Step Header */}
              <div className={`h-1 bg-gradient-to-r ${currentStepData.gradient}`} />
              <div className="p-8">
                <div className="flex items-center gap-3 mb-8">
                  <div className={`p-2 rounded-lg bg-gradient-to-br ${currentStepData.gradient}`}>
                    <currentStepData.icon className="w-5 h-5 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-white">{currentStepData.label}</h2>
                </div>

                <div className="space-y-6">
                  {/* Step 1: Vision */}
                  {currentStep === 0 && (
                    <>
                      <div>
                        <label className="text-sm font-medium mb-3 block text-gray-300">What is the working name of your app?</label>
                        <Input
                          value={wizardData.projectName}
                          onChange={(e) => updateField('projectName', e.target.value)}
                          placeholder="e.g., TaskMaster Pro"
                          className="bg-[#0d1117] border-gray-700 text-white placeholder-gray-500 h-12 rounded-xl focus:border-purple-500 focus:ring-purple-500/20"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-3 block text-gray-300">In one sentence, describe what your app does</label>
                        <Input
                          value={wizardData.oneLiner}
                          onChange={(e) => updateField('oneLiner', e.target.value)}
                          placeholder="e.g., Helps teams manage projects and track progress in real-time"
                          className="bg-[#0d1117] border-gray-700 text-white placeholder-gray-500 h-12 rounded-xl focus:border-purple-500 focus:ring-purple-500/20"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-3 block text-gray-300">Describe the vision (3-5 sentences)</label>
                        <Textarea
                          value={wizardData.vision}
                          onChange={(e) => updateField('vision', e.target.value)}
                          placeholder="What does success look like? Paint the picture of your product's future..."
                          className="bg-[#0d1117] border-gray-700 text-white placeholder-gray-500 min-h-[140px] rounded-xl focus:border-purple-500 focus:ring-purple-500/20"
                        />
                      </div>
                    </>
                  )}

                  {/* Step 2: Audience */}
                  {currentStep === 1 && (
                    <>
                      <div>
                        <label className="text-sm font-medium mb-3 block text-gray-300">Who is your primary audience?</label>
                        <Input
                          value={wizardData.primaryAudience}
                          onChange={(e) => updateField('primaryAudience', e.target.value)}
                          placeholder="e.g., Solo founders, marketing teams, contractors"
                          className="bg-[#0d1117] border-gray-700 text-white placeholder-gray-500 h-12 rounded-xl focus:border-purple-500 focus:ring-purple-500/20"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-3 block text-gray-300">List up to 3 user types or roles</label>
                        {renderArrayInputs('userTypes', 'User type', 3)}
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-3 block text-gray-300">What main problem are they trying to solve?</label>
                        <Textarea
                          value={wizardData.mainProblem}
                          onChange={(e) => updateField('mainProblem', e.target.value)}
                          placeholder="Describe the core pain point your product addresses..."
                          className="bg-[#0d1117] border-gray-700 text-white placeholder-gray-500 min-h-[100px] rounded-xl focus:border-purple-500 focus:ring-purple-500/20"
                        />
                      </div>
                    </>
                  )}

                  {/* Step 3: Jobs */}
                  {currentStep === 2 && (
                    <>
                      <div>
                        <label className="text-sm font-medium mb-3 block text-gray-300">First-week outcome (main achievement)</label>
                        <Textarea
                          value={wizardData.firstWeekOutcome}
                          onChange={(e) => updateField('firstWeekOutcome', e.target.value)}
                          placeholder="What should users accomplish in their first week?"
                          className="bg-[#0d1117] border-gray-700 text-white placeholder-gray-500 min-h-[100px] rounded-xl focus:border-purple-500 focus:ring-purple-500/20"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-3 block text-gray-300">List 3-5 key jobs users will do</label>
                        <p className="text-xs text-gray-500 mb-3">e.g., "Create a project", "Invite teammates", "Track tasks"</p>
                        {renderArrayInputs('jobs', 'Job', 5)}
                      </div>
                    </>
                  )}

                  {/* Step 4: Features */}
                  {currentStep === 3 && (
                    <>
                      <div>
                        <label className="text-sm font-medium mb-3 block text-red-400">Must-have features (required for launch)</label>
                        {renderArrayInputs('mustHave', 'Must-have feature', 10)}
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-3 block text-yellow-400">Should-have features (important but not critical)</label>
                        {renderArrayInputs('shouldHave', 'Should-have feature', 10)}
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-3 block text-green-400">Could-have features (nice for later)</label>
                        {renderArrayInputs('couldHave', 'Could-have feature', 10)}
                      </div>
                    </>
                  )}

                  {/* Step 5: Journeys */}
                  {currentStep === 4 && (
                    <>
                      <div>
                        <label className="text-sm font-medium mb-3 block text-gray-300">Sign-up and first-use experience</label>
                        <Textarea
                          value={wizardData.signupJourney}
                          onChange={(e) => updateField('signupJourney', e.target.value)}
                          placeholder="How do users reach their 'aha moment'?"
                          className="bg-[#0d1117] border-gray-700 text-white placeholder-gray-500 min-h-[100px] rounded-xl focus:border-purple-500 focus:ring-purple-500/20"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-3 block text-gray-300">Core daily workflow</label>
                        <Textarea
                          value={wizardData.dailyWorkflow}
                          onChange={(e) => updateField('dailyWorkflow', e.target.value)}
                          placeholder="What steps does a typical user take in a session?"
                          className="bg-[#0d1117] border-gray-700 text-white placeholder-gray-500 min-h-[100px] rounded-xl focus:border-purple-500 focus:ring-purple-500/20"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-3 block text-gray-300">Admin or back-office flows (optional)</label>
                        {renderArrayInputs('adminFlows', 'Admin flow', 5)}
                      </div>
                    </>
                  )}

                  {/* Step 6: Technical */}
                  {currentStep === 5 && (
                    <>
                      <div>
                        <label className="text-sm font-medium mb-3 block text-gray-300">Authentication requirements</label>
                        <Input
                          value={wizardData.authRequirements}
                          onChange={(e) => updateField('authRequirements', e.target.value)}
                          placeholder="e.g., Social login, magic links, SSO"
                          className="bg-[#0d1117] border-gray-700 text-white placeholder-gray-500 h-12 rounded-xl focus:border-purple-500 focus:ring-purple-500/20"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-3 block text-gray-300">Roles and permissions</label>
                        <Input
                          value={wizardData.rolesPermissions}
                          onChange={(e) => updateField('rolesPermissions', e.target.value)}
                          placeholder="e.g., Owner, admin, member, viewer"
                          className="bg-[#0d1117] border-gray-700 text-white placeholder-gray-500 h-12 rounded-xl focus:border-purple-500 focus:ring-purple-500/20"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-3 block text-gray-300">External integrations</label>
                        {renderArrayInputs('integrations', 'Integration (e.g., Stripe, Twilio)', 5)}
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-3 block text-gray-300">Compliance and data requirements (optional)</label>
                        <Textarea
                          value={wizardData.compliance}
                          onChange={(e) => updateField('compliance', e.target.value)}
                          placeholder="e.g., Audit logs, data retention, regional storage"
                          className="bg-[#0d1117] border-gray-700 text-white placeholder-gray-500 min-h-[80px] rounded-xl focus:border-purple-500 focus:ring-purple-500/20"
                        />
                      </div>
                    </>
                  )}

                  {/* Step 7: Constraints */}
                  {currentStep === 6 && (
                    <>
                      <div>
                        <label className="text-sm font-medium mb-3 block text-gray-300">Design and brand preferences</label>
                        <Textarea
                          value={wizardData.designPreferences}
                          onChange={(e) => updateField('designPreferences', e.target.value)}
                          placeholder="e.g., Dark mode, minimalist, specific colors or styles"
                          className="bg-[#0d1117] border-gray-700 text-white placeholder-gray-500 min-h-[80px] rounded-xl focus:border-purple-500 focus:ring-purple-500/20"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-3 block text-gray-300">Timeline constraints</label>
                        <Input
                          value={wizardData.timeline}
                          onChange={(e) => updateField('timeline', e.target.value)}
                          placeholder="e.g., Launch in 2 weeks, 30 days, 90 days"
                          className="bg-[#0d1117] border-gray-700 text-white placeholder-gray-500 h-12 rounded-xl focus:border-purple-500 focus:ring-purple-500/20"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-3 block text-gray-300">Hard constraints / must nots</label>
                        <Textarea
                          value={wizardData.mustNots}
                          onChange={(e) => updateField('mustNots', e.target.value)}
                          placeholder="Things the app should NOT do or include"
                          className="bg-[#0d1117] border-gray-700 text-white placeholder-gray-500 min-h-[80px] rounded-xl focus:border-purple-500 focus:ring-purple-500/20"
                        />
                      </div>
                    </>
                  )}

                  {/* Step 8: Review */}
                  {currentStep === 7 && (
                    <div className="space-y-6">
                      <div className="p-6 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 border border-blue-500/30 rounded-xl">
                        <h3 className="font-semibold text-white mb-3">Project Summary</h3>
                        <div className="space-y-2">
                          <p className="text-gray-300"><span className="text-gray-500">Name:</span> {wizardData.projectName || 'Not set'}</p>
                          <p className="text-gray-300"><span className="text-gray-500">Description:</span> {wizardData.oneLiner || 'Not set'}</p>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-3 gap-4">
                        <div className="p-5 bg-[#0d1117] rounded-xl border border-gray-800">
                          <div className="text-3xl font-bold text-red-400">
                            {wizardData.mustHave.filter(f => f.trim()).length}
                          </div>
                          <div className="text-sm text-gray-500">Must-Have Features</div>
                        </div>
                        <div className="p-5 bg-[#0d1117] rounded-xl border border-gray-800">
                          <div className="text-3xl font-bold text-yellow-400">
                            {wizardData.shouldHave.filter(f => f.trim()).length}
                          </div>
                          <div className="text-sm text-gray-500">Should-Have Features</div>
                        </div>
                        <div className="p-5 bg-[#0d1117] rounded-xl border border-gray-800">
                          <div className="text-3xl font-bold text-green-400">
                            {wizardData.jobs.filter(j => j.trim()).length}
                          </div>
                          <div className="text-sm text-gray-500">Key Jobs</div>
                        </div>
                      </div>

                      <div className="p-6 bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/30 rounded-xl">
                        <h4 className="font-semibold mb-2 flex items-center gap-2 text-white">
                          <Sparkles className="w-5 h-5 text-purple-400" />
                          Ready to Generate
                        </h4>
                        <p className="text-gray-400">
                          We'll create your project with all MVP items and generate initial tasks for must-have features.
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between">
              <Button
                variant="outline"
                onClick={handleBack}
                disabled={currentStep === 0}
                className="border-gray-700 text-gray-300 hover:bg-white/5 hover:text-white hover:border-gray-600 bg-transparent px-6 py-5 rounded-xl disabled:opacity-40"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>

              {currentStep < STEPS.length - 1 ? (
                <Button 
                  onClick={handleNext} 
                  className={`bg-gradient-to-r ${currentStepData.gradient} hover:opacity-90 text-white px-6 py-5 rounded-xl shadow-lg`}
                >
                  Next
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              ) : (
                <Button
                  onClick={handleComplete}
                  disabled={creating || !wizardData.projectName.trim()}
                  className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-5 rounded-xl shadow-lg shadow-purple-500/20 disabled:opacity-50"
                >
                  <Sparkles className="w-4 h-4 mr-2" />
                  {creating ? 'Creating...' : 'Create MVP'}
                </Button>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Import PRD Modal */}
      <Dialog open={showPRDModal} onOpenChange={setShowPRDModal}>
        <DialogContent className="bg-[#0d1117] border-gray-800 text-white sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-xl font-semibold text-white flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-lg">
                <FileText className="w-5 h-5 text-white" />
              </div>
              Import from PRD
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <p className="text-sm text-gray-400">
              Paste your Product Requirements Document (PRD) below. The AI will extract relevant information to pre-fill the wizard fields.
            </p>
            <Textarea
              value={prdText}
              onChange={(e) => setPrdText(e.target.value)}
              placeholder="Paste your PRD content here...

Example:
Product Name: TaskMaster Pro
Description: A project management tool for small teams
Target Audience: Startup founders and small business owners
Core Features:
- Task creation and assignment
- Team collaboration
- Progress tracking
..."
              className="bg-[#161b22] border-gray-700 text-white placeholder-gray-500 min-h-[300px] rounded-xl focus:border-cyan-500 focus:ring-cyan-500/20"
            />
            <div className="flex gap-3 justify-end pt-2">
              <Button
                variant="outline"
                onClick={() => setShowPRDModal(false)}
                className="border-gray-700 text-gray-300 hover:bg-white/5 bg-transparent rounded-xl"
              >
                Cancel
              </Button>
              <Button
                onClick={handleImportPRD}
                disabled={parsingPRD || !prdText.trim()}
                className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white rounded-xl"
              >
                {parsingPRD ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Parsing...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 mr-2" />
                    Import PRD
                  </>
                )}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Creation Progress Modal */}
      <Dialog open={creating} onOpenChange={() => {}}>
        <DialogContent className="bg-[#0d1117] border-gray-800 text-white sm:max-w-md" hideClose>
          <DialogHeader>
            <DialogTitle className="text-xl font-semibold text-white flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg animate-pulse">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              Creating Your MVP
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-6 mt-4">
            {/* Progress Bar */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-400">Progress</span>
                <span className="text-white font-semibold">{creationProgress}%</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-purple-600 to-pink-600 transition-all duration-500 ease-out rounded-full"
                  style={{ width: `${creationProgress}%` }}
                />
              </div>
            </div>

            {/* Current Phase */}
            <div className="p-4 bg-[#161b22] rounded-xl border border-gray-800">
              <div className="flex items-center gap-3">
                <Loader2 className="w-5 h-5 text-purple-400 animate-spin flex-shrink-0" />
                <span className="text-gray-300">{creationPhase}</span>
              </div>
            </div>

            {/* Info */}
            <p className="text-xs text-gray-500 text-center">
              This may take a few moments. Please don't close this window.
            </p>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}