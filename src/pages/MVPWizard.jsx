import React, { useState } from "react";
import { Helmet } from "react-helmet-async";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { useNavigate, useSearchParams } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { ArrowRight, ArrowLeft, Sparkles, Wand2, Users, Target, Layers, GitBranch, Wrench, Shield, Eye, FileText, Loader2, DollarSign } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import WizardSidebar from "@/components/mvp-wizard/WizardSidebar";
import WizardLivePreview from "@/components/mvp-wizard/WizardLivePreview";
import WizardAIAssistant from "@/components/mvp-wizard/WizardAIAssistant";
import WizardStepContent from "@/components/mvp-wizard/WizardStepContent";
import NoIndex from "@/components/seo/NoIndex";

// Unified red/orange gradient — matches Home2 design system across all steps
const BRAND_GRADIENT = 'from-red-500 to-orange-500';

const STEPS = [
  { key: 'vision', label: 'Vision', icon: Eye, gradient: BRAND_GRADIENT },
  { key: 'audience', label: 'Audience', icon: Users, gradient: BRAND_GRADIENT },
  { key: 'jobs', label: 'Jobs', icon: Target, gradient: BRAND_GRADIENT },
  { key: 'features', label: 'Features', icon: Layers, gradient: BRAND_GRADIENT },
  { key: 'journeys', label: 'Journeys', icon: GitBranch, gradient: BRAND_GRADIENT },
  { key: 'technical', label: 'Technical', icon: Wrench, gradient: BRAND_GRADIENT },
  { key: 'business', label: 'Business', icon: DollarSign, gradient: BRAND_GRADIENT },
  { key: 'constraints', label: 'Constraints', icon: Shield, gradient: BRAND_GRADIENT },
  { key: 'review', label: 'Review', icon: Sparkles, gradient: BRAND_GRADIENT }
];

export default function MVPWizard() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const projectId = searchParams.get('projectId');
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState([]);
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
    monetizationModel: '',
    successMetrics: '',
    designPreferences: '',
    timeline: '',
    mustNots: ''
  });

  const { data: user } = useQuery({
    queryKey: ['user'],
    queryFn: () => base44.auth.me(),
  });

  const updateField = (field, value) => setWizardData({ ...wizardData, [field]: value });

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

  const markComplete = (idx) => {
    if (!completedSteps.includes(idx)) {
      setCompletedSteps([...completedSteps, idx]);
    }
  };

  const handleNext = () => {
    if (currentStep < STEPS.length - 1) {
      markComplete(currentStep);
      setCurrentStep(currentStep + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleStepClick = (idx) => {
    setCurrentStep(idx);
    window.scrollTo({ top: 0, behavior: 'smooth' });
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
            projectName: { type: "string" },
            oneLiner: { type: "string" },
            vision: { type: "string" },
            primaryAudience: { type: "string" },
            userTypes: { type: "array", items: { type: "string" } },
            mainProblem: { type: "string" },
            firstWeekOutcome: { type: "string" },
            jobs: { type: "array", items: { type: "string" } },
            mustHave: { type: "array", items: { type: "string" } },
            shouldHave: { type: "array", items: { type: "string" } },
            couldHave: { type: "array", items: { type: "string" } },
            signupJourney: { type: "string" },
            dailyWorkflow: { type: "string" },
            adminFlows: { type: "array", items: { type: "string" } },
            authRequirements: { type: "string" },
            rolesPermissions: { type: "string" },
            integrations: { type: "array", items: { type: "string" } },
            compliance: { type: "string" },
            monetizationModel: { type: "string" },
            successMetrics: { type: "string" },
            designPreferences: { type: "string" },
            timeline: { type: "string" },
            mustNots: { type: "string" }
          }
        }
      });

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
        monetizationModel: result.monetizationModel || wizardData.monetizationModel,
        successMetrics: result.successMetrics || wizardData.successMetrics,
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

      mvpItems.push({ project_id: project.id, type: 'problem', title: 'Core problem statement', description: wizardData.oneLiner, priority: 'must_have', order_index: 0 });
      mvpItems.push({ project_id: project.id, type: 'problem', title: 'Vision and success', description: wizardData.vision, priority: 'must_have', order_index: 1 });
      mvpItems.push({ project_id: project.id, type: 'audience', title: 'Primary audience', description: wizardData.primaryAudience, priority: 'must_have', order_index: 2 });

      wizardData.userTypes.filter(t => t.trim()).forEach((userType, idx) => {
        mvpItems.push({ project_id: project.id, type: 'audience', title: `User type: ${userType}`, description: '', priority: 'should_have', order_index: 3 + idx });
      });

      mvpItems.push({ project_id: project.id, type: 'problem', title: 'Main problem for audience', description: wizardData.mainProblem, priority: 'must_have', order_index: 10 });
      mvpItems.push({ project_id: project.id, type: 'user_flow', title: 'First-week outcome', description: wizardData.firstWeekOutcome, priority: 'must_have', order_index: 20 });

      wizardData.jobs.filter(j => j.trim()).forEach((job, idx) => {
        mvpItems.push({ project_id: project.id, type: 'user_flow', title: `Job: ${job}`, description: '', priority: 'must_have', order_index: 21 + idx });
      });

      wizardData.mustHave.filter(f => f.trim()).forEach((feature, idx) => {
        mvpItems.push({ project_id: project.id, type: 'feature', title: feature, description: '', priority: 'must_have', order_index: 100 + idx });
      });

      wizardData.shouldHave.filter(f => f.trim()).forEach((feature, idx) => {
        mvpItems.push({ project_id: project.id, type: 'feature', title: feature, description: '', priority: 'should_have', order_index: 200 + idx });
      });

      wizardData.couldHave.filter(f => f.trim()).forEach((feature, idx) => {
        mvpItems.push({ project_id: project.id, type: 'nice_to_have', title: feature, description: '', priority: 'could_have', order_index: 300 + idx });
      });

      if (wizardData.signupJourney.trim()) {
        mvpItems.push({ project_id: project.id, type: 'user_flow', title: 'Sign-up and first-success journey', description: wizardData.signupJourney, priority: 'must_have', order_index: 400 });
      }

      if (wizardData.dailyWorkflow.trim()) {
        mvpItems.push({ project_id: project.id, type: 'user_flow', title: 'Core daily workflow', description: wizardData.dailyWorkflow, priority: 'must_have', order_index: 401 });
      }

      wizardData.adminFlows.filter(f => f.trim()).forEach((flow, idx) => {
        mvpItems.push({ project_id: project.id, type: 'user_flow', title: `Admin flow: ${flow}`, description: '', priority: 'should_have', order_index: 402 + idx });
      });

      if (wizardData.authRequirements.trim()) {
        mvpItems.push({ project_id: project.id, type: 'technical_requirement', title: 'Authentication', description: wizardData.authRequirements, priority: 'must_have', order_index: 500 });
      }

      if (wizardData.rolesPermissions.trim()) {
        mvpItems.push({ project_id: project.id, type: 'technical_requirement', title: 'Roles and permissions', description: wizardData.rolesPermissions, priority: 'should_have', order_index: 501 });
      }

      wizardData.integrations.filter(i => i.trim()).forEach((integration, idx) => {
        mvpItems.push({ project_id: project.id, type: 'technical_requirement', title: `Integration: ${integration}`, description: '', priority: 'should_have', order_index: 502 + idx });
      });

      if (wizardData.compliance.trim()) {
        mvpItems.push({ project_id: project.id, type: 'technical_requirement', title: 'Compliance and logging', description: wizardData.compliance, priority: 'should_have', order_index: 510 });
      }

      if (wizardData.monetizationModel.trim()) {
        mvpItems.push({ project_id: project.id, type: 'technical_requirement', title: 'Monetization model', description: wizardData.monetizationModel, priority: 'must_have', order_index: 550 });
      }

      if (wizardData.successMetrics.trim()) {
        mvpItems.push({ project_id: project.id, type: 'technical_requirement', title: 'Success metrics', description: wizardData.successMetrics, priority: 'must_have', order_index: 551 });
      }

      if (wizardData.designPreferences.trim()) {
        mvpItems.push({ project_id: project.id, type: 'technical_requirement', title: 'Design and brand preferences', description: wizardData.designPreferences, priority: 'could_have', order_index: 600 });
      }

      if (wizardData.timeline.trim()) {
        mvpItems.push({ project_id: project.id, type: 'technical_requirement', title: 'Timeline and constraints', description: wizardData.timeline, priority: 'must_have', order_index: 601 });
      }

      if (wizardData.mustNots.trim()) {
        mvpItems.push({ project_id: project.id, type: 'technical_requirement', title: 'Constraints / must nots', description: wizardData.mustNots, priority: 'must_have', order_index: 602 });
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
  const StepIcon = currentStepData.icon;

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      <NoIndex />
      <Helmet>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </Helmet>
      <style>{`.font-h2v2 { font-family: 'Inter Tight', system-ui, -apple-system, sans-serif; }`}</style>

      {/* Hero Header */}
      <div className="relative overflow-hidden border-b border-gray-800/50">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-20 -left-20 w-96 h-96 bg-red-600/15 rounded-full blur-[120px]" />
          <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-orange-500/10 rounded-full blur-[100px]" />
        </div>

        <div className="relative max-w-[1300px] mx-auto px-6 py-10">
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease: "easeOut" }}>
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-7">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center">
                  <Wand2 className="w-7 h-7 text-red-400" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-red-400 tracking-widest uppercase mb-1">
                    MVP Workspace
                  </div>
                  <h1 className="font-h2v2 text-3xl md:text-4xl font-bold text-white tracking-tight leading-[1.05]">
                    MVP Wizard
                  </h1>
                  <p className="text-gray-400 mt-1">Plan your MVP step-by-step. AI-guided. Ready to ship.</p>
                </div>
              </div>
              <Button
                onClick={() => setShowPRDModal(true)}
                variant="outline"
                className="border-red-500/40 text-red-300 hover:bg-red-500/10 hover:border-red-500/60 hover:text-red-200 bg-transparent rounded-xl h-12 px-5 transition-colors"
              >
                <FileText className="w-4 h-4 mr-2" />
                Import from PRD
              </Button>
            </div>

            {/* Progress Bar */}
            <div>
              <div className="flex items-center justify-between text-xs mb-2.5">
                <span className="font-semibold text-gray-300 uppercase tracking-wider">
                  Step {currentStep + 1} of {STEPS.length} — <span className="text-white">{currentStepData.label}</span>
                </span>
                <span className="font-h2v2 text-sm font-bold text-red-300">{Math.round(progress)}% Complete</span>
              </div>
              <div className="h-2 bg-gray-800/80 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-red-500 to-orange-500 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="max-w-[1300px] mx-auto px-6 py-8">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar */}
          <WizardSidebar
            steps={STEPS}
            currentStep={currentStep}
            onStepClick={handleStepClick}
            completedSteps={completedSteps}
          />

          {/* Main Content */}
          <div className="flex-1 min-w-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <div className="bg-[#161b22] border border-gray-800 hover:border-red-500/30 rounded-2xl overflow-hidden mb-6 transition-colors">
                  <div className="h-1 bg-gradient-to-r from-red-500 to-orange-500" />
                  <div className="p-6 md:p-8">
                    <div className="flex items-center gap-3 mb-8">
                      <div className="w-11 h-11 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center">
                        <StepIcon className="w-5 h-5 text-red-400" />
                      </div>
                      <h2 className="font-h2v2 text-2xl font-bold text-white tracking-tight">{currentStepData.label}</h2>
                    </div>

                    <WizardStepContent
                      stepKey={currentStepData.key}
                      wizardData={wizardData}
                      updateField={updateField}
                      updateArrayField={updateArrayField}
                      addArrayItem={addArrayItem}
                      removeArrayItem={removeArrayItem}
                    />
                  </div>
                </div>

                {/* Navigation */}
                <div className="flex items-center justify-between gap-3">
                  <Button
                    variant="outline"
                    onClick={handleBack}
                    disabled={currentStep === 0}
                    className="border-gray-700 text-gray-300 hover:bg-white/5 hover:text-white hover:border-gray-600 bg-transparent px-6 h-12 rounded-xl disabled:opacity-40 transition-all"
                  >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back
                  </Button>

                  {currentStep < STEPS.length - 1 ? (
                    <Button
                      onClick={handleNext}
                      className="bg-red-600 hover:bg-red-500 text-white font-semibold px-6 h-12 rounded-xl shadow-lg shadow-red-600/25 hover:shadow-red-600/45 transition-all"
                    >
                      Next
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  ) : (
                    <Button
                      onClick={handleComplete}
                      disabled={creating || !wizardData.projectName.trim()}
                      className="bg-red-600 hover:bg-red-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold px-8 h-12 rounded-xl shadow-lg shadow-red-600/25 hover:shadow-red-600/45 transition-all"
                    >
                      <Sparkles className="w-4 h-4 mr-2" />
                      {creating ? 'Creating...' : 'Create MVP'}
                    </Button>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Panel: Preview + AI */}
          <aside className="w-full lg:w-80 lg:sticky lg:top-24 lg:self-start space-y-4">
            <WizardLivePreview data={wizardData} />
            <WizardAIAssistant
              stepKey={currentStepData.key}
              stepLabel={currentStepData.label}
              wizardData={wizardData}
            />
          </aside>
        </div>
      </div>

      {/* Import PRD Modal */}
      <Dialog open={showPRDModal} onOpenChange={setShowPRDModal}>
        <DialogContent className="bg-[#0d1117] border-gray-800 text-white sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle className="font-h2v2 text-xl font-bold text-white flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center">
                <FileText className="w-4 h-4 text-red-400" />
              </div>
              Import from PRD
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <p className="text-sm text-gray-400 leading-relaxed">
              Paste your Product Requirements Document (PRD) below. The AI will extract relevant information to pre-fill the wizard fields.
            </p>
            <Textarea
              value={prdText}
              onChange={(e) => setPrdText(e.target.value)}
              placeholder="Paste your PRD content here..."
              className="bg-[#161b22] border-gray-700 hover:border-gray-600 focus:border-red-500 text-white placeholder-gray-500 min-h-[300px] rounded-xl focus:ring-red-500/20 transition-colors"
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
                className="bg-red-600 hover:bg-red-500 disabled:opacity-60 text-white font-semibold rounded-xl shadow-lg shadow-red-600/25 hover:shadow-red-600/45 transition-all"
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
        <DialogContent className="bg-[#0d1117] border-gray-800 text-white sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="font-h2v2 text-xl font-bold text-white flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center animate-pulse">
                <Sparkles className="w-4 h-4 text-red-400" />
              </div>
              Creating Your MVP
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-6 mt-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-400 font-semibold uppercase tracking-wider text-xs">Progress</span>
                <span className="font-h2v2 text-white font-bold">{creationProgress}%</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-red-500 to-orange-500 transition-all duration-500 ease-out rounded-full"
                  style={{ width: `${creationProgress}%` }}
                />
              </div>
            </div>

            <div className="p-4 bg-[#161b22] rounded-xl border border-gray-800">
              <div className="flex items-center gap-3">
                <Loader2 className="w-5 h-5 text-red-400 animate-spin flex-shrink-0" />
                <span className="text-gray-300 text-sm">{creationPhase}</span>
              </div>
            </div>

            <p className="text-xs text-gray-500 text-center">
              This may take a few moments. Please don't close this window.
            </p>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}