import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Bot, Cpu, Database, Code2, Shield, Clock, FileText, Zap, 
  Mail, Globe, Settings, Lock, AlertTriangle, CheckCircle2,
  XCircle, ArrowRight, ChevronDown, ChevronUp, Sparkles,
  Terminal, Play, RefreshCw, Eye, PenTool, Bell, BrainCircuit
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import SEO from '@/components/SEO';

const FeatureCard = ({ icon: Icon, title, items, color = 'gray' }) => (
  <div className="bg-[#1a2332] border border-gray-800 rounded-xl p-5">
    <div className={`w-10 h-10 rounded-lg bg-${color}-500/20 flex items-center justify-center mb-3`}>
      <Icon className={`w-5 h-5 text-${color}-400`} />
    </div>
    <h4 className="text-white font-semibold mb-3">{title}</h4>
    <ul className="space-y-2">
      {items.map((item, i) => (
        <li key={i} className="text-sm text-gray-400 flex items-start gap-2">
          <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
          {item}
        </li>
      ))}
    </ul>
  </div>
);

const BoundaryCard = ({ title, items }) => (
  <div className="bg-[#1a2332] border border-gray-800 rounded-xl p-5">
    <h4 className="text-white font-semibold mb-3">{title}</h4>
    <ul className="space-y-2">
      {items.map((item, i) => (
        <li key={i} className="text-sm text-gray-400 flex items-start gap-2">
          <XCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
          {item}
        </li>
      ))}
    </ul>
  </div>
);

const UseCaseCard = ({ title, description, examples }) => {
  const [expanded, setExpanded] = useState(false);
  return (
    <div className="bg-[#1a2332] border border-gray-800 rounded-xl p-5 hover:border-orange-500/30 transition-colors">
      <h4 className="text-white font-semibold mb-2">{title}</h4>
      <p className="text-sm text-gray-400 mb-3">{description}</p>
      <button
        onClick={() => setExpanded(!expanded)}
        className="text-xs text-orange-400 hover:text-orange-300 flex items-center gap-1"
      >
        {expanded ? 'Hide examples' : 'Show examples'}
        {expanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
      </button>
      {expanded && (
        <div className="mt-3 pt-3 border-t border-gray-800">
          <div className="flex flex-wrap gap-2">
            {examples.map((ex, i) => (
              <span key={i} className="text-xs bg-gray-800 text-gray-300 px-2 py-1 rounded">{ex}</span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

const PatternCard = ({ title, examples }) => (
  <div className="bg-[#0d1117] border border-gray-800 rounded-lg p-4">
    <h5 className="text-white font-medium text-sm mb-2">{title}</h5>
    <div className="flex flex-wrap gap-1.5">
      {examples.map((ex, i) => (
        <span key={i} className="text-xs bg-orange-500/10 text-orange-300 px-2 py-0.5 rounded">{ex}</span>
      ))}
    </div>
  </div>
);

export default function SuperAgent() {
  return (
    <div className="min-h-screen bg-[#0a0e17]">
      <SEO 
        title="Base44 AI Agent — SuperAgent Overview" 
        description="A privileged, skill-driven automation operator with cross-app read access and single-app write control. Build powerful workflows with a dumb trigger and a smart handler."
      />

      {/* Hero */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-orange-600/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-10 right-20 w-96 h-96 bg-amber-500/10 rounded-full blur-[150px]" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-orange-600/20 border border-orange-500/30 rounded-full px-4 py-2 mb-6">
              <Bot className="w-4 h-4 text-orange-400" />
              <span className="text-sm text-orange-300">Base44 AI Agent</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Base44 AI Agent
            </h1>
            
            <p className="text-xl text-gray-300 mb-8 leading-relaxed max-w-3xl mx-auto">
              A privileged, skill-driven automation operator with cross-app read access and single-app write control. 
              Build powerful workflows with a <span className="text-orange-400 font-semibold">dumb trigger</span> and a <span className="text-orange-400 font-semibold">smart handler</span>.
            </p>

            {/* Quick feature pills */}
            <div className="flex flex-wrap justify-center gap-3 mb-10">
              {[
                { icon: Cpu, label: 'Tool-using AI operator' },
                { icon: Database, label: 'Attached to one app' },
                { icon: Sparkles, label: 'Skill-driven automation' },
                { icon: Code2, label: 'JS, Python, Bash' },
                { icon: Lock, label: 'Scoped write access' },
                { icon: Eye, label: 'Read broad, write local' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2 bg-[#1a2332] border border-gray-800 rounded-full px-4 py-2">
                  <item.icon className="w-4 h-4 text-orange-400" />
                  <span className="text-sm text-gray-300">{item.label}</span>
                </div>
              ))}
            </div>

            <Link to="/Sentinel">
              <Button className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-3 text-base gap-2">
                <Shield className="w-5 h-5" />
                Try Free Sentinel Tool
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Core Mental Model */}
      <section className="py-16 border-t border-gray-800/50">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold text-white mb-2 text-center">Core Mental Model</h2>
            <p className="text-gray-400 text-center mb-10">Dumb Trigger, Smart Handler</p>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              {/* Trigger */}
              <div className="bg-gradient-to-br from-blue-600/10 to-cyan-500/10 border border-blue-500/30 rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
                    <Clock className="w-5 h-5 text-blue-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-white">Triggers</h3>
                </div>
                <ul className="space-y-2 text-sm text-gray-300">
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-blue-400" /> Scheduled time</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-blue-400" /> Entity create</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-blue-400" /> Entity update</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-blue-400" /> Entity delete</li>
                </ul>
              </div>

              {/* Handler */}
              <div className="bg-gradient-to-br from-orange-600/10 to-amber-500/10 border border-orange-500/30 rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-orange-500/20 flex items-center justify-center">
                    <BrainCircuit className="w-5 h-5 text-orange-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-white">Handler</h3>
                </div>
                <ul className="space-y-2 text-sm text-gray-300">
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-orange-400" /> Full logic & branching</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-orange-400" /> API calls & emails</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-orange-400" /> Skill chaining</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-orange-400" /> Write-backs & logging</li>
                </ul>
              </div>
            </div>

            <p className="text-gray-400 text-center text-sm">
              Simple events wake the agent. Once awake, it can do full logic, branching, chaining, API calls, emails, and write-backs.
            </p>
          </div>
        </div>
      </section>

      {/* Read/Write Scope */}
      <section className="py-16 bg-[#0d1117]">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Read Scope */}
              <div className="bg-[#1a2332] border border-green-500/30 rounded-2xl p-6">
                <h3 className="text-lg font-bold text-white mb-2">Read Scope — Broad</h3>
                <p className="text-sm text-gray-400 mb-4">
                  The agent can read entity data from any app you own, using the app ID. Up to ~100 records per call with manual pagination.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="text-xs bg-green-500/20 text-green-300 px-3 py-1 rounded-full">Attached app data</span>
                  <span className="text-xs bg-green-500/20 text-green-300 px-3 py-1 rounded-full">Other owned apps</span>
                  <span className="text-xs bg-green-500/20 text-green-300 px-3 py-1 rounded-full">Cross-app reporting</span>
                </div>
              </div>

              {/* Write Scope */}
              <div className="bg-[#1a2332] border border-amber-500/30 rounded-2xl p-6">
                <h3 className="text-lg font-bold text-white mb-2">Write Scope — Local</h3>
                <p className="text-sm text-gray-400 mb-4">
                  All write actions are scoped to the attached app only. Schema changes, entity CRUD, and automations stay contained.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="text-xs bg-amber-500/20 text-amber-300 px-3 py-1 rounded-full">Entity CRUD</span>
                  <span className="text-xs bg-amber-500/20 text-amber-300 px-3 py-1 rounded-full">Schema changes</span>
                  <span className="text-xs bg-amber-500/20 text-amber-300 px-3 py-1 rounded-full">Automations</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl font-bold text-white mb-2 text-center">Capabilities</h2>
            <p className="text-gray-400 text-center mb-10">What the Agent Can Do</p>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <FeatureCard
                icon={Database}
                title="App Data"
                color="blue"
                items={[
                  'Read entity data from attached app',
                  'Read data from other owned apps',
                  'Paginate through large datasets',
                  '~100 records per call'
                ]}
              />
              <FeatureCard
                icon={Settings}
                title="Schema & Entities"
                color="purple"
                items={[
                  'Create & update entity schemas',
                  'Add or remove fields',
                  'Full entity CRUD in attached app',
                  'Modify entity structure on the fly'
                ]}
              />
              <FeatureCard
                icon={Code2}
                title="Skills"
                color="green"
                items={[
                  'Write in JavaScript, Python, or Bash',
                  'Run skills in sandbox environment',
                  'Chain multiple skills together',
                  'Persist skills in .agents/skills/'
                ]}
              />
              <FeatureCard
                icon={Zap}
                title="Automations"
                color="yellow"
                items={[
                  'Create automations in attached app',
                  'Schedule-based triggers',
                  'Entity event triggers',
                  'Trigger skills and workflows'
                ]}
              />
              <FeatureCard
                icon={FileText}
                title="Files"
                color="cyan"
                items={[
                  'Read & write files in sandbox',
                  'Parse uploaded or generated files',
                  'Generate reports and exports',
                  'Upload as public or private'
                ]}
              />
              <FeatureCard
                icon={Globe}
                title="External Services"
                color="pink"
                items={[
                  'Browse & scrape the web',
                  'Call public and authenticated APIs',
                  'Use connected OAuth tokens',
                  'LinkedIn, Google, Slack, Reddit…'
                ]}
              />
              <FeatureCard
                icon={Mail}
                title="Communication"
                color="red"
                items={[
                  'Recipient must be a registered app user',
                  'Cannot email external addresses',
                  'Generate images',
                  'Log results to app entities'
                ]}
              />
              <FeatureCard
                icon={BrainCircuit}
                title="Memory"
                color="orange"
                items={[
                  'Persist memory across sessions',
                  'Save facts to memory files',
                  'Reuse saved memory later',
                  'Explicit save is most reliable'
                ]}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Boundaries */}
      <section className="py-16 bg-[#0d1117]">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl font-bold text-white mb-2 text-center">Boundaries</h2>
            <p className="text-gray-400 text-center mb-10">What the Agent Cannot Do</p>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <BoundaryCard
                title="Cross-App Control"
                items={[
                  "Cannot modify another app's agent",
                  'Cannot create schemas in another app',
                  'Cannot create automations in another app',
                  'Cannot write records into another app'
                ]}
              />
              <BoundaryCard
                title="Platform Access"
                items={[
                  'Cannot access Base44 billing',
                  'Cannot access workspace settings',
                  'Cannot access account settings',
                  'Cannot see private dashboard internals'
                ]}
              />
              <BoundaryCard
                title="Security Admin"
                items={[
                  'Cannot modify RLS settings',
                  'Cannot modify user role systems',
                  'Cannot change access permissions',
                  'Cannot harden your permission model'
                ]}
              />
              <BoundaryCard
                title="Runtime Boundaries"
                items={[
                  'Cannot create native backend functions',
                  'Cannot email non-app users',
                  'Cannot post as you without credentials',
                  'Memory needs explicit save to persist'
                ]}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl font-bold text-white mb-2 text-center">Use Cases</h2>
            <p className="text-gray-400 text-center mb-10">What to Build</p>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              <UseCaseCard
                title="Anomaly Flagging"
                description="Detect unusual activity, summarize trends on schedule, flag records for review."
                examples={['Orders stuck in pending', 'Tickets with no reply', 'Spike in failed jobs', 'Missing required fields']}
              />
              <UseCaseCard
                title="Event-Driven Pipelines"
                description="Validate on create or update, enrich with computed fields, route to correct status."
                examples={['New submission → score → assign', 'Updated record → notify team', 'Daily schedule → generate summary']}
              />
              <UseCaseCard
                title="Scoring & Classification"
                description="Score quality, urgency, or risk. Add reasons for scores. Standardize incoming data."
                examples={['Lead quality score', 'Support urgency score', 'Content quality score', 'Fraud risk score']}
              />
              <UseCaseCard
                title="Support Triage"
                description="Categorize by issue type, detect urgency or frustration, suggest replies."
                examples={['Billing issue detection', 'Bug report triage', 'Feature request grouping', 'Escalation suggestions']}
              />
              <UseCaseCard
                title="Content Generation"
                description="Generate drafts from data, rewrite for different channels, create summaries."
                examples={['Blog → social post', 'Changelog → announcement', 'Long article → short summary']}
              />
              <UseCaseCard
                title="Research & Enrichment"
                description="Browse public sources, pull facts from APIs, add missing context."
                examples={['Company website enrichment', 'Competitor page tracking', 'Pricing snapshots', 'Market trend summaries']}
              />
              <UseCaseCard
                title="Scheduled Reports"
                description="Daily, weekly, monthly summaries. Highlight what changed. Management-friendly outputs."
                examples={['Weekly activity report', 'Daily support summary', 'Open issues digest']}
              />
              <UseCaseCard
                title="File Processing"
                description="Extract text and data, parse structured files, generate exports."
                examples={['CSV import processing', 'PDF summary extraction', 'Log file review']}
              />
              <UseCaseCard
                title="Smart Alerting"
                description="Add context to alerts, filter duplicate noise, route to right destination."
                examples={['Critical error with explanation', 'Daily summary email', 'Escalation for urgent tickets']}
              />
              <UseCaseCard
                title="External Integration"
                description="Authenticated API calls, sync with outside services, push results externally."
                examples={['Post content to a platform', 'Sync contact data', 'Pull messages from tools']}
              />
              <UseCaseCard
                title="Data Auditing"
                description="Find missing or malformed data, detect duplicates, check workflow behavior."
                examples={['Missing field audit', 'Duplicate record finder', 'Invalid status detection']}
              />
              <UseCaseCard
                title="Human-in-the-Loop"
                description="Highlight issues needing attention, prepare operator digests, reduce manual review work."
                examples={['Admin morning digest', 'New user review list', 'Failed jobs in last 24h']}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Strong Patterns */}
      <section className="py-16 bg-[#0d1117]">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold text-white mb-2 text-center">Strong Patterns</h2>
            <p className="text-gray-400 text-center mb-10">Five Repeatable Patterns</p>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
              <PatternCard title="Trigger → Analyze → Write Back" examples={['Classification', 'Validation', 'Routing', 'Scoring']} />
              <PatternCard title="Trigger → Analyze → Notify" examples={['Support', 'Monitoring', 'Admin alerts', 'Failure notifications']} />
              <PatternCard title="Schedule → Scan → Summarize" examples={['Daily reports', 'Weekly reviews', 'Health checks', 'Trend summaries']} />
              <PatternCard title="Input → Enrich → Store" examples={['Leads', 'Profiles', 'Content metadata', 'Research records']} />
              <PatternCard title="Upload → Parse → Structure" examples={['CSV imports', 'Reports', 'Documents', 'Logs']} />
            </div>

            {/* Risk categories */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-green-500/5 border border-green-500/20 rounded-xl p-6">
                <h4 className="text-green-400 font-semibold mb-3">Start Here — Low Risk</h4>
                <div className="flex flex-wrap gap-2">
                  {['Daily summary reports', 'Ticket categorization', 'Lead scoring', 'File summarization', 'Missing data audits', 'Alerting on failed jobs'].map((item, i) => (
                    <span key={i} className="text-xs bg-green-500/10 text-green-300 px-2 py-1 rounded">{item}</span>
                  ))}
                </div>
              </div>
              <div className="bg-red-500/5 border border-red-500/20 rounded-xl p-6">
                <h4 className="text-red-400 font-semibold mb-3">Handle Carefully — Higher Risk</h4>
                <div className="flex flex-wrap gap-2">
                  {['Automatic schema changes', 'Field removals', 'Record deletions', 'Bulk record modifications', 'External posting without approval'].map((item, i) => (
                    <span key={i} className="text-xs bg-red-500/10 text-red-300 px-2 py-1 rounded">{item}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Security Model */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold text-white mb-2 text-center">Security Model</h2>
            <p className="text-gray-400 text-center mb-10">Trust & Access</p>

            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="bg-[#1a2332] border border-green-500/30 rounded-xl p-5">
                <h4 className="text-green-400 font-semibold mb-3">Default Access</h4>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li>• All entity data in attached app</li>
                  <li>• Secrets in .agents/.env</li>
                  <li>• Connected OAuth tokens</li>
                  <li>• Sandbox filesystem</li>
                </ul>
              </div>
              <div className="bg-[#1a2332] border border-yellow-500/30 rounded-xl p-5">
                <h4 className="text-yellow-400 font-semibold mb-3">Requires Setup</h4>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li>• OAuth connectors</li>
                  <li>• Environment secrets</li>
                  <li>• Other app access via app ID</li>
                  <li>• Email sending to app users</li>
                </ul>
              </div>
              <div className="bg-[#1a2332] border border-red-500/30 rounded-xl p-5">
                <h4 className="text-red-400 font-semibold mb-3">Cannot Access</h4>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li>• Other users' private apps</li>
                  <li>• Other workspaces' data</li>
                  <li>• Base44 billing or account settings</li>
                  <li>• Platform internals</li>
                </ul>
              </div>
            </div>

            {/* Warning */}
            <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-6">
              <div className="flex items-start gap-4">
                <AlertTriangle className="w-6 h-6 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-amber-300 font-semibold mb-2">Important Warning</h4>
                  <p className="text-gray-300 text-sm">
                    The agent operates with service-role style access inside its attached app. It may see all app data even if normal users cannot. 
                    Treat it like a <strong className="text-white">privileged operator</strong>, not a normal user.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Execution Limits */}
      <section className="py-16 bg-[#0d1117]">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold text-white mb-2 text-center">Execution Limits</h2>
            <p className="text-gray-400 text-center mb-10">Know the Runtime Boundaries</p>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-[#1a2332] border border-gray-800 rounded-xl p-5">
                <div className="text-2xl font-bold text-orange-400 mb-2">~2–3 min</div>
                <h4 className="text-white font-semibold mb-2">Skill Timeout</h4>
                <p className="text-sm text-gray-400">Skills that run longer risk being interrupted. Break large jobs into smaller steps.</p>
              </div>
              <div className="bg-[#1a2332] border border-gray-800 rounded-xl p-5">
                <div className="text-2xl font-bold text-orange-400 mb-2">~100</div>
                <h4 className="text-white font-semibold mb-2">Records Per Call</h4>
                <p className="text-sm text-gray-400">Larger datasets require manual pagination — read, process, advance cursor, repeat.</p>
              </div>
              <div className="bg-[#1a2332] border border-gray-800 rounded-xl p-5">
                <div className="text-2xl font-bold text-orange-400 mb-2">Chunk</div>
                <h4 className="text-white font-semibold mb-2">Long-Running Jobs</h4>
                <p className="text-sm text-gray-400">Use an entity to track status, last cursor, error count, and final output.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10 Rules */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-white mb-2 text-center">Operating Rules</h2>
            <p className="text-gray-400 text-center mb-10">10 Rules for Developers</p>

            <div className="grid md:grid-cols-2 gap-4">
              {[
                'Treat the agent as a privileged system operator',
                'Never allow schema edits without a preview',
                'Add logging to every important skill',
                'Add error handling to every important skill',
                'Assume external APIs can fail at any time',
                'Use entities to store job status, progress, errors, and output',
                'Save important instructions explicitly to memory',
                'Organize reusable skills cleanly in .agents/skills/',
                'Review secrets and OAuth usage carefully',
                'Test small before testing big'
              ].map((rule, i) => (
                <div key={i} className="bg-[#1a2332] border border-gray-800 rounded-lg px-4 py-3 flex items-center gap-3">
                  <span className="text-orange-400 font-bold text-sm">{String(i + 1).padStart(2, '0')}</span>
                  <span className="text-gray-300 text-sm">{rule}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Quote + CTA */}
      <section className="py-16 bg-[#0d1117]">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <blockquote className="text-xl text-gray-300 italic mb-8 leading-relaxed">
              "Do not let the agent perform schema changes without first requiring a written preview of exactly what it will change."
            </blockquote>

            <h3 className="text-2xl font-bold text-white mb-4">Ready to Build?</h3>
            <p className="text-gray-400 mb-8">
              The AI Agent is in alpha. Your feedback shapes how it evolves. Start small, test thoroughly, and help us build something great.
            </p>

            <Link to="/Sentinel">
              <Button className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 text-lg gap-2">
                <Shield className="w-5 h-5" />
                Try Free Sentinel Tool
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}