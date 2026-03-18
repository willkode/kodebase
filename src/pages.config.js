/**
 * pages.config.js - Page routing configuration
 * 
 * This file is AUTO-GENERATED. Do not add imports or modify PAGES manually.
 * Pages are auto-registered when you create files in the ./pages/ folder.
 * 
 * THE ONLY EDITABLE VALUE: mainPage
 * This controls which page is the landing page (shown when users visit the app).
 * 
 * Example file structure:
 * 
 *   import HomePage from './pages/HomePage';
 *   import Dashboard from './pages/Dashboard';
 *   import Settings from './pages/Settings';
 *   
 *   export const PAGES = {
 *       "HomePage": HomePage,
 *       "Dashboard": Dashboard,
 *       "Settings": Settings,
 *   }
 *   
 *   export const pagesConfig = {
 *       mainPage: "HomePage",
 *       Pages: PAGES,
 *   };
 * 
 * Example with Layout (wraps all pages):
 *
 *   import Home from './pages/Home';
 *   import Settings from './pages/Settings';
 *   import __Layout from './Layout.jsx';
 *
 *   export const PAGES = {
 *       "Home": Home,
 *       "Settings": Settings,
 *   }
 *
 *   export const pagesConfig = {
 *       mainPage: "Home",
 *       Pages: PAGES,
 *       Layout: __Layout,
 *   };
 *
 * To change the main page from HomePage to Dashboard, use find_replace:
 *   Old: mainPage: "HomePage",
 *   New: mainPage: "Dashboard",
 *
 * The mainPage value must match a key in the PAGES object exactly.
 */
import APILibrary from './pages/APILibrary';
import APILibraryLP from './pages/APILibraryLP';
import About from './pages/About';
import Admin from './pages/Admin';
import AdminAgentTest from './pages/AdminAgentTest';
import AdminBlogPosts from './pages/AdminBlogPosts';
import AdminEvents from './pages/AdminEvents';
import AdminMarketing from './pages/AdminMarketing';
import AdminSEO from './pages/AdminSEO';
import AdminVideos from './pages/AdminVideos';
import Base44er from './pages/Base44er';
import BlogPostDetail from './pages/BlogPostDetail';
import CRMActionQueue from './pages/CRMActionQueue';
import CRMCompanies from './pages/CRMCompanies';
import CRMContactDetail from './pages/CRMContactDetail';
import CRMContacts from './pages/CRMContacts';
import CRMDashboard from './pages/CRMDashboard';
import CRMInteractions from './pages/CRMInteractions';
import CRMLeads from './pages/CRMLeads';
import CRMOrders from './pages/CRMOrders';
import CRMPipeline from './pages/CRMPipeline';
import Cart from './pages/Cart';
import CodeQualityReviewerLP from './pages/CodeQualityReviewerLP';
import CodeReview from './pages/CodeReview';
import ComingSoon from './pages/ComingSoon';
import Community from './pages/Community';
import Contact from './pages/Contact';
import CustomProject from './pages/CustomProject';
import Dashboard from './pages/Dashboard';
import ERService from './pages/ERService';
import ERServicePage from './pages/ERServicePage';
import HireMe from './pages/HireMe';
import HireMePage from './pages/HireMePage';
import Home from './pages/Home';
import Home2 from './pages/Home2';
import KodeCarePage from './pages/KodeCarePage';
import KodeSessions from './pages/KodeSessions';
import KodeSessionsPage from './pages/KodeSessionsPage';
import MVPMap from './pages/MVPMap';
import MVPMapper from './pages/MVPMapper';
import MVPMapperLP from './pages/MVPMapperLP';
import MVPStudioLP from './pages/MVPStudioLP';
import MVPVault from './pages/MVPVault';
import MVPWizard from './pages/MVPWizard';
import OpportunityDashboard from './pages/OpportunityDashboard';
import PaymentCancelled from './pages/PaymentCancelled';
import PaymentSuccess from './pages/PaymentSuccess';
import ProjectOverview from './pages/ProjectOverview';
import Projects from './pages/Projects';
import PromptAnalytics from './pages/PromptAnalytics';
import PromptAnalyzer from './pages/PromptAnalyzer';
import PromptAnalyzerLP from './pages/PromptAnalyzerLP';
import PromptDetail from './pages/PromptDetail';
import PromptEngine from './pages/PromptEngine';
import PromptGeneratorLP from './pages/PromptGeneratorLP';
import PromptLabs from './pages/PromptLabs';
import PromptLibrary from './pages/PromptLibrary';
import PromptStudio from './pages/PromptStudio';
import Resources from './pages/Resources';
import ResourcesLP from './pages/ResourcesLP';
import SecurityAudit from './pages/SecurityAudit';
import SecurityAuditPage from './pages/SecurityAuditPage';
import Sentinel from './pages/Sentinel';
import SentinelConsole from './pages/SentinelConsole';
import SentinelPro from './pages/SentinelPro';
import SentinelProPage from './pages/SentinelProPage';
import ServicesHub from './pages/ServicesHub';
import Settings from './pages/Settings';
import Spaces from './pages/Spaces';
import SpacesLP from './pages/SpacesLP';
import TaskBoard from './pages/TaskBoard';
import Tasks from './pages/Tasks';
import TasksLP from './pages/TasksLP';
import TemplateImprovement from './pages/TemplateImprovement';
import ThankYouAudit from './pages/ThankYouAudit';
import ThankYouInquiry from './pages/ThankYouInquiry';
import ThankYouSentinelPro from './pages/ThankYouSentinelPro';
import ThankYouSession from './pages/ThankYouSession';
import Tools from './pages/Tools';
import UIGenerator from './pages/UIGenerator';
import UIGeneratorLP from './pages/UIGeneratorLP';
import Videos from './pages/Videos';
import WorkflowApp from './pages/WorkflowApp';
import essentialToolsEveryNewBuilderShouldHave from './pages/essential-tools-every-new-builder-should-have';
import howToCreateYourFirstMvpRoadmap from './pages/how-to-create-your-first-mvp-roadmap';
import theCompleteGuideToChoosingYourMvpTechStack from './pages/the-complete-guide-to-choosing-your-mvp-tech-stack';
import theUltimateGuideForBeginningYourVibeCodingJourney from './pages/the-ultimate-guide-for-beginning-your-vibe-coding-journey';
import theVibeCodingMindsetBuildFastDontOverthink from './pages/the-vibe-coding-mindset-build-fast-dont-overthink';
import CRMActionQueue from './pages/CRMActionQueue';
import CRMCompanies from './pages/CRMCompanies';
import CRMContactDetail from './pages/CRMContactDetail';
import CRMContacts from './pages/CRMContacts';
import CRMDashboard from './pages/CRMDashboard';
import CRMInteractions from './pages/CRMInteractions';
import CRMLeads from './pages/CRMLeads';
import CRMOrders from './pages/CRMOrders';
import CRMPipeline from './pages/CRMPipeline';
import SuperAgent from './pages/SuperAgent';
import ERServicePage from './pages/ERServicePage';
import HireMePage from './pages/HireMePage';
import KodeCarePage from './pages/KodeCarePage';
import KodeSessionsPage from './pages/KodeSessionsPage';
import SecurityAuditPage from './pages/SecurityAuditPage';
import SentinelProPage from './pages/SentinelProPage';
import ServicesHub from './pages/ServicesHub';
import ThankYouAudit from './pages/ThankYouAudit';
import ThankYouInquiry from './pages/ThankYouInquiry';
import ThankYouSentinelPro from './pages/ThankYouSentinelPro';
import ThankYouSession from './pages/ThankYouSession';
import WhiteLabelPage from './pages/WhiteLabelPage';
import __Layout from './Layout.jsx';


export const PAGES = {
    "APILibrary": APILibrary,
    "APILibraryLP": APILibraryLP,
    "About": About,
    "Admin": Admin,
    "AdminAgentTest": AdminAgentTest,
    "AdminBlogPosts": AdminBlogPosts,
    "AdminEvents": AdminEvents,
    "AdminMarketing": AdminMarketing,
    "AdminSEO": AdminSEO,
    "AdminVideos": AdminVideos,
    "Base44er": Base44er,
    "BlogPostDetail": BlogPostDetail,
    "CRMActionQueue": CRMActionQueue,
    "CRMCompanies": CRMCompanies,
    "CRMContactDetail": CRMContactDetail,
    "CRMContacts": CRMContacts,
    "CRMDashboard": CRMDashboard,
    "CRMInteractions": CRMInteractions,
    "CRMLeads": CRMLeads,
    "CRMOrders": CRMOrders,
    "CRMPipeline": CRMPipeline,
    "Cart": Cart,
    "CodeQualityReviewerLP": CodeQualityReviewerLP,
    "CodeReview": CodeReview,
    "ComingSoon": ComingSoon,
    "Community": Community,
    "Contact": Contact,
    "CustomProject": CustomProject,
    "Dashboard": Dashboard,
    "ERService": ERService,
    "ERServicePage": ERServicePage,
    "HireMe": HireMe,
    "HireMePage": HireMePage,
    "Home": Home,
    "Home2": Home2,
    "KodeCarePage": KodeCarePage,
    "KodeSessions": KodeSessions,
    "KodeSessionsPage": KodeSessionsPage,
    "MVPMap": MVPMap,
    "MVPMapper": MVPMapper,
    "MVPMapperLP": MVPMapperLP,
    "MVPStudioLP": MVPStudioLP,
    "MVPVault": MVPVault,
    "MVPWizard": MVPWizard,
    "OpportunityDashboard": OpportunityDashboard,
    "PaymentCancelled": PaymentCancelled,
    "PaymentSuccess": PaymentSuccess,
    "ProjectOverview": ProjectOverview,
    "Projects": Projects,
    "PromptAnalytics": PromptAnalytics,
    "PromptAnalyzer": PromptAnalyzer,
    "PromptAnalyzerLP": PromptAnalyzerLP,
    "PromptDetail": PromptDetail,
    "PromptEngine": PromptEngine,
    "PromptGeneratorLP": PromptGeneratorLP,
    "PromptLabs": PromptLabs,
    "PromptLibrary": PromptLibrary,
    "PromptStudio": PromptStudio,
    "Resources": Resources,
    "ResourcesLP": ResourcesLP,
    "SecurityAudit": SecurityAudit,
    "SecurityAuditPage": SecurityAuditPage,
    "Sentinel": Sentinel,
    "SentinelConsole": SentinelConsole,
    "SentinelPro": SentinelPro,
    "SentinelProPage": SentinelProPage,
    "ServicesHub": ServicesHub,
    "Settings": Settings,
    "Spaces": Spaces,
    "SpacesLP": SpacesLP,
    "TaskBoard": TaskBoard,
    "Tasks": Tasks,
    "TasksLP": TasksLP,
    "TemplateImprovement": TemplateImprovement,
    "ThankYouAudit": ThankYouAudit,
    "ThankYouInquiry": ThankYouInquiry,
    "ThankYouSentinelPro": ThankYouSentinelPro,
    "ThankYouSession": ThankYouSession,
    "Tools": Tools,
    "UIGenerator": UIGenerator,
    "UIGeneratorLP": UIGeneratorLP,
    "Videos": Videos,
    "WorkflowApp": WorkflowApp,
    "essential-tools-every-new-builder-should-have": essentialToolsEveryNewBuilderShouldHave,
    "how-to-create-your-first-mvp-roadmap": howToCreateYourFirstMvpRoadmap,
    "the-complete-guide-to-choosing-your-mvp-tech-stack": theCompleteGuideToChoosingYourMvpTechStack,
    "the-ultimate-guide-for-beginning-your-vibe-coding-journey": theUltimateGuideForBeginningYourVibeCodingJourney,
    "the-vibe-coding-mindset-build-fast-dont-overthink": theVibeCodingMindsetBuildFastDontOverthink,
    "CRMActionQueue": CRMActionQueue,
    "CRMCompanies": CRMCompanies,
    "CRMContactDetail": CRMContactDetail,
    "CRMContacts": CRMContacts,
    "CRMDashboard": CRMDashboard,
    "CRMInteractions": CRMInteractions,
    "CRMLeads": CRMLeads,
    "CRMOrders": CRMOrders,
    "CRMPipeline": CRMPipeline,
    "SuperAgent": SuperAgent,
    "ERServicePage": ERServicePage,
    "HireMePage": HireMePage,
    "KodeCarePage": KodeCarePage,
    "KodeSessionsPage": KodeSessionsPage,
    "SecurityAuditPage": SecurityAuditPage,
    "SentinelProPage": SentinelProPage,
    "ServicesHub": ServicesHub,
    "ThankYouAudit": ThankYouAudit,
    "ThankYouInquiry": ThankYouInquiry,
    "ThankYouSentinelPro": ThankYouSentinelPro,
    "ThankYouSession": ThankYouSession,
    "WhiteLabelPage": WhiteLabelPage,
}

export const pagesConfig = {
    mainPage: "Home2",
    Pages: PAGES,
    Layout: __Layout,
};