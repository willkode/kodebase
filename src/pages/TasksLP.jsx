import React from "react";
import { CheckCircle2, Layout as LayoutIcon, Users, GitBranch, Zap, Check, Sparkles, Calendar } from "lucide-react";
import SEO from "@/components/SEO";
import ServiceHero from "@/components/services/ServiceHero";
import ServiceIncludes from "@/components/services/ServiceIncludes";
import ServiceProcess from "@/components/services/ServiceProcess";
import ServiceBestFit from "@/components/services/ServiceBestFit";
import ServiceFAQ from "@/components/services/ServiceFAQ";
import ServiceCTA from "@/components/services/ServiceCTA";

const launchUrl = "https://pro.kodebase.us/Tasks";
const goLaunch = () => window.open(launchUrl, "_blank", "noopener,noreferrer");

const items = [
  { icon: LayoutIcon, title: "Multiple Views", desc: "Switch between List, Board, Calendar, and Timeline." },
  { icon: Users, title: "Team Collaboration", desc: "Assign tasks, add comments, track progress together." },
  { icon: GitBranch, title: "Dependencies & Subtasks", desc: "Break down complex projects with nested tasks." },
  { icon: Zap, title: "AI Task Generation", desc: "Describe a goal — AI creates the task list for you." },
  { icon: Check, title: "Priority & Tags", desc: "Priority levels, tags, assignees, and due dates." },
  { icon: Calendar, title: "Calendar Sync", desc: "Export to Google Calendar, iCal, or any tool." },
  { icon: Sparkles, title: "Inline Editing", desc: "Bulk actions, inline editing, and saved views." },
  { icon: CheckCircle2, title: "Full Activity History", desc: "Comments, changelog, and complete audit trail." },
];

export default function TasksLP() {
  React.useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      <SEO pageName="TasksLP" title="Tasks — Manage Your Projects Like a Pro" />

      <ServiceHero
        badge="Task Management"
        badgeIcon={CheckCircle2}
        headline="Manage tasks"
        highlightedText="like a pro"
        subheadline="Organize projects, track progress, and collaborate with your team. Everything you need to stay productive and ship faster."
        priceCallout="Pro Tool — Part of MVP Studio"
        buttons={[
          { label: "Start Managing Tasks", onClick: goLaunch },
          { label: "How It Works", onClick: () => document.getElementById("process")?.scrollIntoView({ behavior: "smooth" }) },
        ]}
      />

      <ServiceIncludes title="What You Get" items={items} />

      <ServiceBestFit items={[
        "Solo founders juggling multiple products",
        "Small teams needing one source of truth",
        "Developers who want AI-generated task lists",
        "Agencies managing client deliverables",
        "Anyone drowning in spreadsheets and sticky notes",
      ]} />

      <div id="process">
        <ServiceProcess steps={[
          { title: "Create a project", desc: "Organize work into projects, sections, and subtasks." },
          { title: "Pick your view", desc: "List for focus, Board for flow, Calendar for planning, Timeline for scope." },
          { title: "Generate with AI", desc: "Describe a goal and let AI break it into tasks." },
          { title: "Assign and track", desc: "Priority, tags, due dates, and assignees in one click." },
          { title: "Ship it", desc: "Close tasks, review activity, and keep moving." },
        ]} />
      </div>

      <ServiceFAQ items={[
        { q: "Can I import from other tools?", a: "Yes. Import from Asana, Trello, Notion, and more via CSV." },
        { q: "Does it sync with my calendar?", a: "Yes. Two-way sync with Google Calendar and iCal." },
        { q: "How does AI task generation work?", a: "Describe what you want to build — AI creates implementation-ready tasks with priorities." },
        { q: "Is team collaboration included?", a: "Yes. Comments, assignments, and activity history are built in." },
      ]} />

      <ServiceCTA
        headline="Ready to get organized?"
        subheadline="Start managing your projects and tasks more effectively today."
        buttons={[
          { label: "Start Now", onClick: goLaunch },
          { label: "Browse All Tools", onClick: () => window.location.href = "/Tools" },
        ]}
      />
    </div>
  );
}