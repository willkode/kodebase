import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { ArrowRight, ArrowLeft, Check, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import toast from "react-hot-toast";

const STEPS = [
  'Vision', 'Audience', 'Jobs', 'Features', 'Journeys', 'Technical', 'Constraints', 'Review'
];

export default function MVPWizard() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [creating, setCreating] = useState(false);
  
  const [wizardData, setWizardData] = useState({
    // Step 1: Vision
    projectName: '',
    oneLiner: '',
    vision: '',
    
    // Step 2: Audience
    primaryAudience: '',
    userTypes: [''],
    mainProblem: '',
    
    // Step 3: Jobs
    firstWeekOutcome: '',
    jobs: [''],
    
    // Step 4: Features
    mustHave: [''],
    shouldHave: [''],
    couldHave: [''],
    
    // Step 5: Journeys
    signupJourney: '',
    dailyWorkflow: '',
    adminFlows: [''],
    
    // Step 6: Technical
    authRequirements: '',
    rolesPermissions: '',
    integrations: [''],
    compliance: '',
    
    // Step 7: Constraints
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

  const handleComplete = async () => {
    setCreating(true);
    try {
      // Create project
      const project = await base44.entities.Project.create({
        workspace_id: user.workspace_id,
        name: wizardData.projectName,
        description: wizardData.oneLiner,
        app_type: 'web',
        target_platform: 'base44',
        status: 'planning'
      });

      // Create MVP map items
      const mvpItems = [];

      // Vision items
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

      // Audience items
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

      // Jobs / outcomes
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

      // Features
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

      // Journeys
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

      // Technical requirements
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

      // Constraints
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

      // Bulk create MVP items
      await base44.entities.MVPMapItem.bulkCreate(mvpItems);

      // Generate initial tasks
      await base44.functions.invoke('generateTasks', { project_id: project.id });

      toast.success('MVP created successfully!');
      navigate(createPageUrl('ProjectOverview') + `?id=${project.id}`);
    } catch (error) {
      console.error('Error creating MVP:', error);
      toast.error('Failed to create MVP');
      setCreating(false);
    }
  };

  const progress = ((currentStep + 1) / STEPS.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-gray-800">
        <div className="absolute inset-0 bg-gradient-to-b from-purple-900/20 to-transparent" />
        <div className="container mx-auto px-6 py-16 relative">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-600/20 border border-purple-500/30 rounded-full text-sm mb-6">
              <Sparkles className="w-4 h-4 text-purple-400" />
              MVP Builder
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              MVP Wizard
            </h1>
            
            <p className="text-lg text-gray-300 mb-8">
              Let's map out your MVP in 8 guided steps
            </p>
            
            {/* Progress */}
            <div className="max-w-2xl mx-auto">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm text-gray-400">Step {currentStep + 1} of {STEPS.length}</span>
                <span className="text-sm font-medium text-white">{STEPS[currentStep]}</span>
              </div>
              <Progress value={progress} className="h-2" />
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-12">
        <div className="max-w-4xl mx-auto">

          {/* Step Content */}
          <Card className="bg-gray-800/50 border-gray-700 mb-8">
            <CardHeader>
              <CardTitle className="text-2xl text-white">{STEPS[currentStep]}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
            {/* Step 1: Vision */}
            {currentStep === 0 && (
              <>
                <div>
                  <label className="text-sm font-medium mb-2 block text-white">What is the working name of your app?</label>
                  <Input
                    value={wizardData.projectName}
                    onChange={(e) => updateField('projectName', e.target.value)}
                    placeholder="e.g., TaskMaster Pro"
                    className="bg-gray-900 border-gray-700 text-white placeholder-gray-400"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block text-white">In one sentence, describe what your app does</label>
                  <Input
                    value={wizardData.oneLiner}
                    onChange={(e) => updateField('oneLiner', e.target.value)}
                    placeholder="e.g., Helps teams manage projects and track progress in real-time"
                    className="bg-gray-900 border-gray-700 text-white placeholder-gray-400"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block text-white">Describe the vision (3-5 sentences)</label>
                  <Textarea
                    value={wizardData.vision}
                    onChange={(e) => updateField('vision', e.target.value)}
                    placeholder="What does success look like?"
                    className="bg-gray-900 border-gray-700 text-white placeholder-gray-400 min-h-[120px]"
                  />
                </div>
              </>
            )}

            {/* Step 2: Audience */}
            {currentStep === 1 && (
              <>
                <div>
                  <label className="text-sm font-medium mb-2 block text-white">Who is your primary audience?</label>
                  <Input
                    value={wizardData.primaryAudience}
                    onChange={(e) => updateField('primaryAudience', e.target.value)}
                    placeholder="e.g., Solo founders, marketing teams, contractors"
                    className="bg-gray-900 border-gray-700 text-white placeholder-gray-400"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block text-white">List up to 3 user types or roles</label>
                  {wizardData.userTypes.map((type, idx) => (
                    <div key={idx} className="flex gap-2 mb-2">
                      <Input
                        value={type}
                        onChange={(e) => updateArrayField('userTypes', idx, e.target.value)}
                        placeholder={`User type ${idx + 1}`}
                        className="bg-gray-900 border-gray-700 text-white placeholder-gray-400"
                      />
                      {idx > 0 && (
                        <Button variant="ghost" onClick={() => removeArrayItem('userTypes', idx)}>×</Button>
                      )}
                    </div>
                  ))}
                  {wizardData.userTypes.length < 3 && (
                    <Button variant="outline" size="sm" className="border-gray-600 text-white hover:bg-gray-700 bg-gray-800" onClick={() => addArrayItem('userTypes')}>
                      + Add User Type
                    </Button>
                  )}
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block text-white">What main problem are they trying to solve?</label>
                  <Textarea
                    value={wizardData.mainProblem}
                    onChange={(e) => updateField('mainProblem', e.target.value)}
                    placeholder="Describe the problem..."
                    className="bg-gray-900 border-gray-700 text-white placeholder-gray-400"
                  />
                </div>
              </>
            )}

            {/* Step 3: Jobs */}
            {currentStep === 2 && (
              <>
                <div>
                  <label className="text-sm font-medium mb-2 block text-white">First-week outcome (main achievement)</label>
                  <Textarea
                    value={wizardData.firstWeekOutcome}
                    onChange={(e) => updateField('firstWeekOutcome', e.target.value)}
                    placeholder="What should users accomplish in their first week?"
                    className="bg-gray-900 border-gray-700 text-white placeholder-gray-400"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block text-white">List 3-5 key jobs users will do</label>
                  <p className="text-xs text-gray-400 mb-2">e.g., "Create a project", "Invite teammates", "Track tasks"</p>
                  {wizardData.jobs.map((job, idx) => (
                    <div key={idx} className="flex gap-2 mb-2">
                      <Input
                        value={job}
                        onChange={(e) => updateArrayField('jobs', idx, e.target.value)}
                        placeholder={`Job ${idx + 1}`}
                        className="bg-gray-900 border-gray-700 text-white placeholder-gray-400"
                      />
                      {idx > 0 && (
                        <Button variant="ghost" onClick={() => removeArrayItem('jobs', idx)}>×</Button>
                      )}
                    </div>
                  ))}
                  {wizardData.jobs.length < 5 && (
                    <Button variant="outline" size="sm" className="border-gray-600 text-white hover:bg-gray-700 bg-gray-800" onClick={() => addArrayItem('jobs')}>
                      + Add Job
                    </Button>
                  )}
                </div>
              </>
            )}

            {/* Step 4: Features */}
            {currentStep === 3 && (
              <>
                <div>
                  <label className="text-sm font-medium mb-2 block text-red-400">Must-have features (required for launch)</label>
                  {wizardData.mustHave.map((feature, idx) => (
                    <div key={idx} className="flex gap-2 mb-2">
                      <Input
                        value={feature}
                        onChange={(e) => updateArrayField('mustHave', idx, e.target.value)}
                        placeholder={`Must-have feature ${idx + 1}`}
                        className="bg-gray-900 border-gray-700 text-white placeholder-gray-400"
                      />
                      {idx > 0 && (
                        <Button variant="ghost" onClick={() => removeArrayItem('mustHave', idx)}>×</Button>
                      )}
                    </div>
                  ))}
                  <Button variant="outline" size="sm" className="border-gray-600 text-white hover:bg-gray-700 bg-gray-800" onClick={() => addArrayItem('mustHave')}>
                    + Add Must-Have
                  </Button>
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block text-yellow-400">Should-have features (important but not critical)</label>
                  {wizardData.shouldHave.map((feature, idx) => (
                    <div key={idx} className="flex gap-2 mb-2">
                      <Input
                        value={feature}
                        onChange={(e) => updateArrayField('shouldHave', idx, e.target.value)}
                        placeholder={`Should-have feature ${idx + 1}`}
                        className="bg-gray-900 border-gray-700 text-white placeholder-gray-400"
                      />
                      {idx > 0 && (
                        <Button variant="ghost" onClick={() => removeArrayItem('shouldHave', idx)}>×</Button>
                      )}
                    </div>
                  ))}
                  <Button variant="outline" size="sm" className="border-gray-600 text-white hover:bg-gray-700 bg-gray-800" onClick={() => addArrayItem('shouldHave')}>
                    + Add Should-Have
                  </Button>
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block text-green-400">Could-have features (nice for later)</label>
                  {wizardData.couldHave.map((feature, idx) => (
                    <div key={idx} className="flex gap-2 mb-2">
                      <Input
                        value={feature}
                        onChange={(e) => updateArrayField('couldHave', idx, e.target.value)}
                        placeholder={`Could-have feature ${idx + 1}`}
                        className="bg-gray-900 border-gray-700 text-white placeholder-gray-400"
                      />
                      {idx > 0 && (
                        <Button variant="ghost" onClick={() => removeArrayItem('couldHave', idx)}>×</Button>
                      )}
                    </div>
                  ))}
                  <Button variant="outline" size="sm" className="border-gray-600 text-white hover:bg-gray-700 bg-gray-800" onClick={() => addArrayItem('couldHave')}>
                    + Add Could-Have
                  </Button>
                </div>
              </>
            )}

            {/* Step 5: Journeys */}
            {currentStep === 4 && (
              <>
                <div>
                  <label className="text-sm font-medium mb-2 block text-white">Sign-up and first-use experience</label>
                  <Textarea
                    value={wizardData.signupJourney}
                    onChange={(e) => updateField('signupJourney', e.target.value)}
                    placeholder="How do users reach their 'aha moment'?"
                    className="bg-gray-900 border-gray-700 text-white placeholder-gray-400 min-h-[100px]"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block text-white">Core daily workflow</label>
                  <Textarea
                    value={wizardData.dailyWorkflow}
                    onChange={(e) => updateField('dailyWorkflow', e.target.value)}
                    placeholder="What steps does a typical user take in a session?"
                    className="bg-gray-900 border-gray-700 text-white placeholder-gray-400 min-h-[100px]"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block text-white">Admin or back-office flows (optional)</label>
                  {wizardData.adminFlows.map((flow, idx) => (
                    <div key={idx} className="flex gap-2 mb-2">
                      <Input
                        value={flow}
                        onChange={(e) => updateArrayField('adminFlows', idx, e.target.value)}
                        placeholder={`Admin flow ${idx + 1}`}
                        className="bg-gray-900 border-gray-700 text-white placeholder-gray-400"
                      />
                      {idx > 0 && (
                        <Button variant="ghost" onClick={() => removeArrayItem('adminFlows', idx)}>×</Button>
                      )}
                    </div>
                  ))}
                  <Button variant="outline" size="sm" className="border-gray-600 text-white hover:bg-gray-700 bg-gray-800" onClick={() => addArrayItem('adminFlows')}>
                    + Add Admin Flow
                  </Button>
                </div>
              </>
            )}

            {/* Step 6: Technical */}
            {currentStep === 5 && (
              <>
                <div>
                  <label className="text-sm font-medium mb-2 block text-white">Authentication requirements</label>
                  <Input
                    value={wizardData.authRequirements}
                    onChange={(e) => updateField('authRequirements', e.target.value)}
                    placeholder="e.g., Social login, magic links, SSO"
                    className="bg-gray-900 border-gray-700 text-white placeholder-gray-400"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block text-white">Roles and permissions</label>
                  <Input
                    value={wizardData.rolesPermissions}
                    onChange={(e) => updateField('rolesPermissions', e.target.value)}
                    placeholder="e.g., Owner, admin, member, viewer"
                    className="bg-gray-900 border-gray-700 text-white placeholder-gray-400"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block text-white">External integrations</label>
                  {wizardData.integrations.map((integration, idx) => (
                    <div key={idx} className="flex gap-2 mb-2">
                      <Input
                        value={integration}
                        onChange={(e) => updateArrayField('integrations', idx, e.target.value)}
                        placeholder="e.g., Stripe, Twilio, Slack"
                        className="bg-gray-900 border-gray-700 text-white placeholder-gray-400"
                      />
                      {idx > 0 && (
                        <Button variant="ghost" onClick={() => removeArrayItem('integrations', idx)}>×</Button>
                      )}
                    </div>
                  ))}
                  <Button variant="outline" size="sm" className="border-gray-600 text-white hover:bg-gray-700 bg-gray-800" onClick={() => addArrayItem('integrations')}>
                    + Add Integration
                  </Button>
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block text-white">Compliance and data requirements (optional)</label>
                  <Textarea
                    value={wizardData.compliance}
                    onChange={(e) => updateField('compliance', e.target.value)}
                    placeholder="e.g., Audit logs, data retention, regional storage"
                    className="bg-gray-900 border-gray-700 text-white placeholder-gray-400"
                  />
                </div>
              </>
            )}

            {/* Step 7: Constraints */}
            {currentStep === 6 && (
              <>
                <div>
                  <label className="text-sm font-medium mb-2 block text-white">Design and brand preferences</label>
                  <Textarea
                    value={wizardData.designPreferences}
                    onChange={(e) => updateField('designPreferences', e.target.value)}
                    placeholder="e.g., Dark mode, minimalist, specific colors"
                    className="bg-gray-900 border-gray-700 text-white placeholder-gray-400"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block text-white">Timeline constraints</label>
                  <Input
                    value={wizardData.timeline}
                    onChange={(e) => updateField('timeline', e.target.value)}
                    placeholder="e.g., Launch in 2 weeks, 30 days, 90 days"
                    className="bg-gray-900 border-gray-700 text-white placeholder-gray-400"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block text-white">Hard constraints / must nots</label>
                  <Textarea
                    value={wizardData.mustNots}
                    onChange={(e) => updateField('mustNots', e.target.value)}
                    placeholder="Things the app should NOT do or include"
                    className="bg-gray-900 border-gray-700 text-white placeholder-gray-400"
                  />
                </div>
              </>
            )}

            {/* Step 8: Review */}
            {currentStep === 7 && (
              <div className="space-y-4">
                <div className="p-4 bg-blue-600/10 border border-blue-500/30 rounded-lg">
                  <h3 className="font-semibold mb-2">Project Summary</h3>
                  <p className="text-sm text-gray-300 mb-1"><strong>Name:</strong> {wizardData.projectName}</p>
                  <p className="text-sm text-gray-300"><strong>Description:</strong> {wizardData.oneLiner}</p>
                </div>
                
                <div className="grid grid-cols-3 gap-4">
                  <div className="p-4 bg-gray-900/50 rounded-lg border border-gray-700">
                    <div className="text-2xl font-bold text-red-400">
                      {wizardData.mustHave.filter(f => f.trim()).length}
                    </div>
                    <div className="text-sm text-gray-400">Must-Have Features</div>
                  </div>
                  <div className="p-4 bg-gray-900/50 rounded-lg border border-gray-700">
                    <div className="text-2xl font-bold text-yellow-400">
                      {wizardData.shouldHave.filter(f => f.trim()).length}
                    </div>
                    <div className="text-sm text-gray-400">Should-Have Features</div>
                  </div>
                  <div className="p-4 bg-gray-900/50 rounded-lg border border-gray-700">
                    <div className="text-2xl font-bold text-green-400">
                      {wizardData.jobs.filter(j => j.trim()).length}
                    </div>
                    <div className="text-sm text-gray-400">Key Jobs</div>
                  </div>
                </div>

                <div className="p-4 bg-purple-600/10 border border-purple-500/30 rounded-lg">
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <Sparkles className="w-4 h-4" />
                    Ready to Generate
                  </h4>
                  <p className="text-sm text-gray-300">
                    We'll create your project with all MVP items and generate initial tasks for must-have features.
                  </p>
                </div>
              </div>
            )}
            </CardContent>
          </Card>

          {/* Navigation */}
          <div className="flex items-center justify-between">
            <Button
              variant="outline"
              className="border-gray-600 text-white hover:bg-gray-700 bg-gray-800"
              onClick={handleBack}
              disabled={currentStep === 0}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>

            {currentStep < STEPS.length - 1 ? (
              <Button onClick={handleNext} className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
                Next
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            ) : (
              <Button
                onClick={handleComplete}
                disabled={creating || !wizardData.projectName.trim()}
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
              >
                <Check className="w-4 h-4 mr-2" />
                {creating ? 'Creating...' : 'Create MVP'}
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}