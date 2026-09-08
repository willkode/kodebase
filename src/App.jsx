import './App.css'
import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import VisualEditAgent from '@/lib/VisualEditAgent'
import NavigationTracker from '@/lib/NavigationTracker'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import { AuthProvider, useAuth } from '@/lib/AuthContext';
import ErrorBoundary from '@/components/ErrorBoundary';
import UserNotRegisteredError from '@/components/UserNotRegisteredError';
import Layout from '@/components/AppLayout';
import ProtectedRoute from '@/components/ProtectedRoute';
import Login from '@/pages/Login';
import Register from '@/pages/Register';
import ForgotPassword from '@/pages/ForgotPassword';
import ResetPassword from '@/pages/ResetPassword';
import { Helmet, HelmetProvider } from 'react-helmet-async';
import Sentinel from '@/pages/Sentinel';
import SentinelConsole from '@/pages/SentinelConsole';
import Home2 from '@/pages/Home2';
import Home3 from '@/pages/Home3';
import ServicesHub from '@/pages/services/ServicesHub';
import KodeSessionsPage from '@/pages/services/KodeSessionsPage';
import ERServicePage from '@/pages/services/ERServicePage';
import SecurityAuditPage from '@/pages/services/SecurityAuditPage';
import SEOAuditPage from '@/pages/services/SEOAuditPage';
import SentinelProPage from '@/pages/services/SentinelProPage';
import HireMePage from '@/pages/services/HireMePage';
import KodeCarePage from '@/pages/services/KodeCarePage';
import GoToMarketPage from '@/pages/services/GoToMarketPage';
import SocialMediaCommandCenterPage from '@/pages/services/SocialMediaCommandCenterPage';
import PromptPackagesPage from '@/pages/services/PromptPackagesPage';
import PromptPackageDetail from '@/pages/services/PromptPackageDetail';
import ThankYouSession from '@/pages/services/ThankYouSession';
import ThankYouAudit from '@/pages/services/ThankYouAudit';
import ThankYouInquiry from '@/pages/services/ThankYouInquiry';
import ThankYouSentinelPro from '@/pages/services/ThankYouSentinelPro';
import CRMDashboard from '@/pages/crm/CRMDashboard';
import CRMContacts from '@/pages/crm/CRMContacts';
import CRMContactDetail from '@/pages/crm/CRMContactDetail';
import CRMCompanies from '@/pages/crm/CRMCompanies';
import CRMLeads from '@/pages/crm/CRMLeads';
import CRMOrders from '@/pages/crm/CRMOrders';
import CRMInteractions from '@/pages/crm/CRMInteractions';
import CRMPipeline from '@/pages/crm/CRMPipeline';
import CRMActionQueue from '@/pages/crm/CRMActionQueue';
import AdminAgentTest from '@/pages/AdminAgentTest';
import AdminFeedback from '@/pages/AdminFeedback';
import AdminPromptPackages from '@/pages/AdminPromptPackages';
import AdminKnowledgeBase from '@/pages/AdminKnowledgeBase';
import Cart from '@/pages/Cart';
import BlogPostDetail from '@/pages/BlogPostDetail';
import { Navigate } from 'react-router-dom';
import GoogleAnalytics from '@/components/GoogleAnalytics';
import ResourcesAPIPrompts from '@/pages/ResourcesAPIPrompts';
import ResourcesAgentKits from '@/pages/ResourcesAgentKits';
import ResourcesMCPServers from '@/pages/ResourcesMCPServers';
import ResourcesRecommender from '@/pages/ResourcesRecommender';
import AdminImportFromKodeOS from '@/pages/AdminImportFromKodeOS';

// Import all other pages
import About from '@/pages/About';
import Admin from '@/pages/Admin';
import AdminBlogPosts from '@/pages/AdminBlogPosts';
import AdminEvents from '@/pages/AdminEvents';
import AdminMarketing from '@/pages/AdminMarketing';
import AdminSEO from '@/pages/AdminSEO';
import AdminVideos from '@/pages/AdminVideos';
import APILibrary from '@/pages/APILibrary';
import APILibraryLP from '@/pages/APILibraryLP';
import Base44er from '@/pages/Base44er';
import CodeQualityReviewerLP from '@/pages/CodeQualityReviewerLP';
import CodeReview from '@/pages/CodeReview';
import ComingSoon from '@/pages/ComingSoon';
import Community from '@/pages/Community';
import Contact from '@/pages/Contact';
import Dashboard from '@/pages/Dashboard';
// HireMe deleted — redirected to /services/hire-me
import MVPMap from '@/pages/MVPMap';
import MVPMapper from '@/pages/MVPMapper';
import MVPMapperLP from '@/pages/MVPMapperLP';
import MVPStudioLP from '@/pages/MVPStudioLP';
import MVPVault from '@/pages/MVPVault';
import MVPWizard from '@/pages/MVPWizard';
import PaymentCancelled from '@/pages/PaymentCancelled';
import PaymentSuccess from '@/pages/PaymentSuccess';
import ProjectOverview from '@/pages/ProjectOverview';
import Projects from '@/pages/Projects';
import PromptAnalytics from '@/pages/PromptAnalytics';
import PromptAnalyzer from '@/pages/PromptAnalyzer';
import PromptAnalyzerLP from '@/pages/PromptAnalyzerLP';
import PromptEngine from '@/pages/PromptEngine';
import PromptGeneratorLP from '@/pages/PromptGeneratorLP';
import PromptLabs from '@/pages/PromptLabs';
import PromptStudio from '@/pages/PromptStudio';
import Resources from '@/pages/Resources';
import ResourcesLP from '@/pages/ResourcesLP';
import Settings from '@/pages/Settings';
import Spaces from '@/pages/Spaces';
import SpacesLP from '@/pages/SpacesLP';
import TaskBoard from '@/pages/TaskBoard';
import Tasks from '@/pages/Tasks';
import TasksLP from '@/pages/TasksLP';
import TemplateImprovement from '@/pages/TemplateImprovement';
import Tools from '@/pages/Tools';
import UIGenerator from '@/pages/UIGenerator';
import UIGeneratorLP from '@/pages/UIGeneratorLP';
import Videos from '@/pages/Videos';
import WorkflowApp from '@/pages/WorkflowApp';
import OpportunityDashboard from '@/pages/OpportunityDashboard';
import PromptLibrary from '@/pages/PromptLibrary';
import PromptDetail from '@/pages/PromptDetail';
import SuperAgent from '@/pages/learn/SuperAgent';
import AgentSkills from '@/pages/learn/AgentSkills';
import RLSAuditor from '@/pages/RLSAuditor';
import KodeAuditLP from '@/pages/KodeAuditLP';
import Streams from '@/pages/Streams';
import Events from '@/pages/Events';
import Portfolio from '@/pages/Portfolio';
import BookOnboarding from '@/pages/BookOnboarding';
import AffiliateSignup from '@/pages/affiliate/AffiliateSignup';
import AffiliateDashboard from '@/pages/affiliate/AffiliateDashboard';
import AdminAffiliates from '@/pages/admin/AdminAffiliates';
import AdminAffiliateDetail from '@/pages/admin/AdminAffiliateDetail';
import AdminAffiliatePayouts from '@/pages/admin/AdminAffiliatePayouts';
import AdminNewsletter from '@/pages/AdminNewsletter';
import AdminNewsletterPopupPreview from '@/pages/AdminNewsletterPopupPreview';
import AILLMGuide from '@/pages/AILLMGuide';
import AdminAbandonedCarts from '@/pages/AdminAbandonedCarts';
import Contest from '@/pages/Contest';
import AdminContestSubmissions from '@/pages/AdminContestSubmissions';
import ConversionIntelligence from '@/pages/admin/ConversionIntelligence';
import CIPagePerformance from '@/pages/admin/CIPagePerformance';
import CIFunnels from '@/pages/admin/CIFunnels';
import CIConversionGoals from '@/pages/admin/CIConversionGoals';
import CISettingsPage from '@/pages/admin/CISettingsPage';
import CIRecommendations from '@/pages/admin/CIRecommendations';
import ConversionTrackerMount from '@/lib/ConversionTrackerMount';
import UserNewsletterSync from '@/lib/UserNewsletterSync';
import PremiumApps from '@/pages/PremiumApps';
import Privacy from '@/pages/Privacy';
import Terms from '@/pages/Terms';
import Cookies from '@/pages/Cookies';
import Gallery from '@/pages/Gallery';
import ProMembership from '@/pages/ProMembership';
import Specials from '@/pages/Specials';
import KodeMail from '@/pages/KodeMail';

// Public pages — accessible without login
const PublicPages = {
  About, APILibrary, APILibraryLP, Base44er, CodeQualityReviewerLP, CodeReview, ComingSoon,
  Community, Contact, MVPMapper, MVPMapperLP, MVPStudioLP,
  PromptAnalyzer, PromptAnalyzerLP, PromptEngine, PromptGeneratorLP,
  Resources, ResourcesLP, SpacesLP,
  TasksLP, Tools, UIGenerator, UIGeneratorLP,
  Videos
};

// Protected pages — require a signed-in user
const ProtectedPages = {
  Admin, AdminBlogPosts, AdminEvents, AdminMarketing, AdminSEO, AdminVideos,
  Dashboard, MVPMap, MVPVault, MVPWizard, PaymentCancelled, PaymentSuccess,
  ProjectOverview, Projects, PromptAnalytics, PromptLabs, PromptStudio,
  Settings, Spaces, TaskBoard, Tasks, TemplateImprovement, WorkflowApp
};

const LayoutWrapper = ({ children, currentPageName }) => Layout ?
  <Layout currentPageName={currentPageName}>{children}</Layout>
  : <>{children}</>;

const AuthenticatedApp = () => {
  const { isLoadingPublicSettings, authError } = useAuth();

  // Wait for app public settings before rendering routes
  if (isLoadingPublicSettings) {
    return (
      <div className="fixed inset-0 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-slate-200 border-t-slate-800 rounded-full animate-spin"></div>
      </div>
    );
  }

  // Only handle the user_not_registered case at the app level.
  // auth_required is now handled per-route by ProtectedRoute so public pages stay public.
  if (authError && authError.type === 'user_not_registered') {
    return <UserNotRegisteredError />;
  }

  // Render the main app
  return (
    <ErrorBoundary>
    <Routes>
      {/* Auth routes — always public, no layout wrapper */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />

      <Route path="/" element={
        <LayoutWrapper currentPageName="Home2">
          <Home2 />
        </LayoutWrapper>
      } />
      <Route path="/Home" element={<Navigate to="/" replace />} />

      {/* Public pages */}
      {Object.entries(PublicPages).map(([path, Page]) => (
        <Route
          key={path}
          path={`/${path}`}
          element={
            <LayoutWrapper currentPageName={path}>
              <Page />
            </LayoutWrapper>
          }
        />
      ))}

      {/* Protected pages — require sign-in */}
      <Route element={<ProtectedRoute unauthenticatedElement={<Navigate to="/login" replace />} />}>
        {Object.entries(ProtectedPages).map(([path, Page]) => (
          <Route
            key={path}
            path={`/${path}`}
            element={
              <LayoutWrapper currentPageName={path}>
                <Page />
              </LayoutWrapper>
            }
          />
        ))}
        <Route path="/Sentinel" element={
          <LayoutWrapper currentPageName="Sentinel">
            <Sentinel />
          </LayoutWrapper>
        } />
        <Route path="/SentinelConsole" element={
          <LayoutWrapper currentPageName="SentinelConsole">
            <SentinelConsole />
          </LayoutWrapper>
        } />
      </Route>
      <Route path="/Home2" element={<Navigate to="/" replace />} />
      <Route path="/Home3" element={
        <LayoutWrapper currentPageName="Home3">
          <Home3 />
        </LayoutWrapper>
      } />

      <Route path="/KodeSessions" element={<Navigate to="/services/kode-sessions" replace />} />
      <Route path="/ERService" element={<Navigate to="/services/er-service" replace />} />
      <Route path="/SecurityAudit" element={<Navigate to="/services/security-audit" replace />} />
      <Route path="/SentinelPro" element={<Navigate to="/services/sentinel-pro" replace />} />
      <Route path="/CustomProject" element={<Navigate to="/services/hire-me" replace />} />
      <Route path="/HireMe" element={<Navigate to="/services/hire-me" replace />} />
      <Route path="/services" element={
        <LayoutWrapper currentPageName="Services">
          <ServicesHub />
        </LayoutWrapper>
      } />
      <Route path="/services/kode-sessions" element={
        <LayoutWrapper currentPageName="KodeSessions">
          <KodeSessionsPage />
        </LayoutWrapper>
      } />
      <Route path="/services/er-service" element={
        <LayoutWrapper currentPageName="ERService">
          <ERServicePage />
        </LayoutWrapper>
      } />
      <Route path="/services/security-audit" element={
        <LayoutWrapper currentPageName="SecurityAudit">
          <SecurityAuditPage />
        </LayoutWrapper>
      } />
      <Route path="/services/seo-audit" element={
        <LayoutWrapper currentPageName="SEOAudit">
          <SEOAuditPage />
        </LayoutWrapper>
      } />
      <Route path="/services/sentinel-pro" element={
        <LayoutWrapper currentPageName="SentinelPro">
          <SentinelProPage />
        </LayoutWrapper>
      } />
      <Route path="/services/hire-me" element={
        <LayoutWrapper currentPageName="HireMe">
          <HireMePage />
        </LayoutWrapper>
      } />
      <Route path="/services/kodecare" element={
        <LayoutWrapper currentPageName="KodeCare">
          <KodeCarePage />
        </LayoutWrapper>
      } />
      <Route path="/services/go-to-market" element={
        <LayoutWrapper currentPageName="GoToMarket">
          <GoToMarketPage />
        </LayoutWrapper>
      } />
      <Route path="/services/social-media-command-center" element={
        <LayoutWrapper currentPageName="SocialMediaCommandCenter">
          <SocialMediaCommandCenterPage />
        </LayoutWrapper>
      } />
      <Route path="/services/prompt-packages" element={
        <LayoutWrapper currentPageName="PromptPackages">
          <PromptPackagesPage />
        </LayoutWrapper>
      } />
      <Route path="/services/prompt-packages/:slug" element={
        <LayoutWrapper currentPageName="PromptPackageDetail">
          <PromptPackageDetail />
        </LayoutWrapper>
      } />
      <Route path="/services/thank-you/session" element={
        <LayoutWrapper currentPageName="ThankYouSession">
          <ThankYouSession />
        </LayoutWrapper>
      } />
      <Route path="/services/thank-you/audit" element={
        <LayoutWrapper currentPageName="ThankYouAudit">
          <ThankYouAudit />
        </LayoutWrapper>
      } />
      <Route path="/services/thank-you/inquiry" element={
        <LayoutWrapper currentPageName="ThankYouInquiry">
          <ThankYouInquiry />
        </LayoutWrapper>
      } />
      <Route path="/services/thank-you/sentinel-pro" element={
        <LayoutWrapper currentPageName="ThankYouSentinelPro">
          <ThankYouSentinelPro />
        </LayoutWrapper>
      } />
      {/* CRM, admin tools, opportunities — gated */}
      <Route element={<ProtectedRoute unauthenticatedElement={<Navigate to="/login" replace />} />}>
        <Route path="/crm" element={<LayoutWrapper currentPageName="CRMDashboard"><CRMDashboard /></LayoutWrapper>} />
        <Route path="/crm/contacts" element={<LayoutWrapper currentPageName="CRMContacts"><CRMContacts /></LayoutWrapper>} />
        <Route path="/crm/contacts/:id" element={<LayoutWrapper currentPageName="CRMContactDetail"><CRMContactDetail /></LayoutWrapper>} />
        <Route path="/crm/companies" element={<LayoutWrapper currentPageName="CRMCompanies"><CRMCompanies /></LayoutWrapper>} />
        <Route path="/crm/leads" element={<LayoutWrapper currentPageName="CRMLeads"><CRMLeads /></LayoutWrapper>} />
        <Route path="/crm/orders" element={<LayoutWrapper currentPageName="CRMOrders"><CRMOrders /></LayoutWrapper>} />
        <Route path="/crm/interactions" element={<LayoutWrapper currentPageName="CRMInteractions"><CRMInteractions /></LayoutWrapper>} />
        <Route path="/crm/pipeline" element={<LayoutWrapper currentPageName="CRMPipeline"><CRMPipeline /></LayoutWrapper>} />
        <Route path="/crm/actions" element={<LayoutWrapper currentPageName="CRMActionQueue"><CRMActionQueue /></LayoutWrapper>} />
        <Route path="/admin/feedback" element={
          <LayoutWrapper currentPageName="AdminFeedback">
            <AdminFeedback />
          </LayoutWrapper>
        } />
        <Route path="/admin/prompt-packages" element={
          <LayoutWrapper currentPageName="AdminPromptPackages">
            <AdminPromptPackages />
          </LayoutWrapper>
        } />
        <Route path="/admin/knowledge-base" element={
          <LayoutWrapper currentPageName="AdminKnowledgeBase">
            <AdminKnowledgeBase />
          </LayoutWrapper>
        } />
        <Route path="/admin/agent-test" element={
          <LayoutWrapper currentPageName="AdminAgentTest">
            <AdminAgentTest />
          </LayoutWrapper>
        } />
        <Route path="/opportunities" element={
          <LayoutWrapper currentPageName="OpportunityDashboard">
            <OpportunityDashboard />
          </LayoutWrapper>
        } />
      </Route>
      <Route path="/PromptLibrary" element={
        <LayoutWrapper currentPageName="PromptLibrary">
          <PromptLibrary />
        </LayoutWrapper>
      } />
      <Route path="/prompts/:slug" element={
        <LayoutWrapper currentPageName="PromptDetail">
          <PromptDetail />
        </LayoutWrapper>
      } />
      <Route path="/learn/superagent" element={
        <LayoutWrapper currentPageName="SuperAgent">
          <SuperAgent />
        </LayoutWrapper>
      } />
      <Route path="/learn/agent-skills" element={
        <LayoutWrapper currentPageName="AgentSkills">
          <AgentSkills />
        </LayoutWrapper>
      } />
      <Route element={<ProtectedRoute unauthenticatedElement={<Navigate to="/login" replace />} />}>
        <Route path="/cart" element={
          <LayoutWrapper currentPageName="Cart">
            <Cart />
          </LayoutWrapper>
        } />
      </Route>
      <Route path="/kodeaudit" element={
        <LayoutWrapper currentPageName="KodeAuditLP">
          <KodeAuditLP />
        </LayoutWrapper>
      } />
      <Route path="/kodeaudit/tool" element={
        <LayoutWrapper currentPageName="KodeAudit">
          <RLSAuditor />
        </LayoutWrapper>
      } />
      <Route path="/rls-auditor" element={<Navigate to="/kodeaudit/tool" replace />} />
      <Route path="/streams" element={
        <LayoutWrapper currentPageName="Streams">
          <Streams />
        </LayoutWrapper>
      } />
      <Route path="/events" element={
        <LayoutWrapper currentPageName="Events">
          <Events />
        </LayoutWrapper>
      } />
      <Route path="/contest" element={
        <LayoutWrapper currentPageName="Contest">
          <Contest />
        </LayoutWrapper>
      } />
      <Route element={<ProtectedRoute unauthenticatedElement={<Navigate to="/login" replace />} />}>
        <Route path="/admin/contest-submissions" element={
          <LayoutWrapper currentPageName="AdminContestSubmissions">
            <AdminContestSubmissions />
          </LayoutWrapper>
        } />
        <Route path="/admin/conversion-intelligence" element={
          <LayoutWrapper currentPageName="ConversionIntelligence">
            <ConversionIntelligence />
          </LayoutWrapper>
        } />
        <Route path="/admin/conversion-intelligence/pages" element={
          <LayoutWrapper currentPageName="CIPagePerformance">
            <CIPagePerformance />
          </LayoutWrapper>
        } />
        <Route path="/admin/conversion-intelligence/funnels" element={
          <LayoutWrapper currentPageName="CIFunnels">
            <CIFunnels />
          </LayoutWrapper>
        } />
        <Route path="/admin/conversion-intelligence/goals" element={
          <LayoutWrapper currentPageName="CIConversionGoals">
            <CIConversionGoals />
          </LayoutWrapper>
        } />
        <Route path="/admin/conversion-intelligence/settings" element={
          <LayoutWrapper currentPageName="CISettingsPage">
            <CISettingsPage />
          </LayoutWrapper>
        } />
        <Route path="/admin/conversion-intelligence/recommendations" element={
          <LayoutWrapper currentPageName="CIRecommendations">
            <CIRecommendations />
          </LayoutWrapper>
        } />
      </Route>
      <Route path="/portfolio" element={
        <LayoutWrapper currentPageName="Portfolio">
          <Portfolio />
        </LayoutWrapper>
      } />
      <Route path="/premium-apps" element={
        <LayoutWrapper currentPageName="PremiumApps">
          <PremiumApps />
        </LayoutWrapper>
      } />
      <Route path="/kodemail" element={
        <LayoutWrapper currentPageName="KodeMail">
          <KodeMail />
        </LayoutWrapper>
      } />
      <Route path="/pro-membership" element={
        <LayoutWrapper currentPageName="ProMembership">
          <ProMembership />
        </LayoutWrapper>
      } />
      <Route path="/specials" element={
        <LayoutWrapper currentPageName="Specials">
          <Specials />
        </LayoutWrapper>
      } />
      <Route path="/privacy" element={
        <LayoutWrapper currentPageName="Privacy">
          <Privacy />
        </LayoutWrapper>
      } />
      <Route path="/terms" element={
        <LayoutWrapper currentPageName="Terms">
          <Terms />
        </LayoutWrapper>
      } />
      <Route path="/cookies" element={
        <LayoutWrapper currentPageName="Cookies">
          <Cookies />
        </LayoutWrapper>
      } />
      <Route path="/gallery" element={
        <LayoutWrapper currentPageName="Gallery">
          <Gallery />
        </LayoutWrapper>
      } />
      <Route element={<ProtectedRoute unauthenticatedElement={<Navigate to="/login" replace />} />}>
        <Route path="/book/onboarding" element={
          <LayoutWrapper currentPageName="BookOnboarding">
            <BookOnboarding />
          </LayoutWrapper>
        } />
      </Route>
      <Route path="/affiliate" element={
        <LayoutWrapper currentPageName="AffiliateSignup">
          <AffiliateSignup />
        </LayoutWrapper>
      } />
      <Route path="/affiliate/signup" element={
        <LayoutWrapper currentPageName="AffiliateSignup">
          <AffiliateSignup />
        </LayoutWrapper>
      } />
      <Route element={<ProtectedRoute unauthenticatedElement={<Navigate to="/login" replace />} />}>
        <Route path="/affiliate/dashboard" element={
          <LayoutWrapper currentPageName="AffiliateDashboard">
            <AffiliateDashboard />
          </LayoutWrapper>
        } />
        <Route path="/admin/affiliates" element={
          <LayoutWrapper currentPageName="AdminAffiliates">
            <AdminAffiliates />
          </LayoutWrapper>
        } />
        <Route path="/admin/affiliates/payouts" element={
          <LayoutWrapper currentPageName="AdminAffiliatePayouts">
            <AdminAffiliatePayouts />
          </LayoutWrapper>
        } />
        <Route path="/admin/affiliates/:id" element={
          <LayoutWrapper currentPageName="AdminAffiliateDetail">
            <AdminAffiliateDetail />
          </LayoutWrapper>
        } />
        <Route path="/admin/newsletter" element={
          <LayoutWrapper currentPageName="AdminNewsletter">
            <AdminNewsletter />
          </LayoutWrapper>
        } />
        <Route path="/admin/newsletter-popup-preview" element={
          <LayoutWrapper currentPageName="AdminNewsletterPopupPreview">
            <AdminNewsletterPopupPreview />
          </LayoutWrapper>
        } />
      </Route>
      <Route path="/learn/ai-llm-guide" element={
        <LayoutWrapper currentPageName="AILLMGuide">
          <AILLMGuide />
        </LayoutWrapper>
      } />
      <Route element={<ProtectedRoute unauthenticatedElement={<Navigate to="/login" replace />} />}>
        <Route path="/admin/abandoned-carts" element={
          <LayoutWrapper currentPageName="AdminAbandonedCarts">
            <AdminAbandonedCarts />
          </LayoutWrapper>
        } />
      </Route>
      <Route path="/BlogPostDetail" element={
        <LayoutWrapper currentPageName="BlogPostDetail">
          <BlogPostDetail />
        </LayoutWrapper>
      } />
      <Route path="/resources/api-prompts" element={
        <LayoutWrapper currentPageName="ResourcesAPIPrompts">
          <ResourcesAPIPrompts />
        </LayoutWrapper>
      } />
      <Route path="/resources/agent-kits" element={
        <LayoutWrapper currentPageName="ResourcesAgentKits">
          <ResourcesAgentKits />
        </LayoutWrapper>
      } />
      <Route path="/resources/mcp-servers" element={
        <LayoutWrapper currentPageName="ResourcesMCPServers">
          <ResourcesMCPServers />
        </LayoutWrapper>
      } />
      <Route path="/resources/recommender" element={
        <LayoutWrapper currentPageName="ResourcesRecommender">
          <ResourcesRecommender />
        </LayoutWrapper>
      } />
      <Route element={<ProtectedRoute unauthenticatedElement={<Navigate to="/login" replace />} />}>
        <Route path="/admin/import-from-kodeos" element={
          <LayoutWrapper currentPageName="AdminImportFromKodeOS">
            <AdminImportFromKodeOS />
          </LayoutWrapper>
        } />
      </Route>
      <Route path="/resources/:category/:slug" element={
        <LayoutWrapper currentPageName="BlogPostDetail">
          <BlogPostDetail />
        </LayoutWrapper>
      } />
      <Route path="*" element={
        <LayoutWrapper currentPageName="NotFound">
          <PageNotFound />
        </LayoutWrapper>
      } />
    </Routes>
    </ErrorBoundary>
  );
};


function App() {

  return (
    <HelmetProvider>
      <AuthProvider>
        <QueryClientProvider client={queryClientInstance}>
          <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
            <Helmet></Helmet>
            <GoogleAnalytics />
            <NavigationTracker />
            <ConversionTrackerMount />
            <UserNewsletterSync />
            <AuthenticatedApp />
          </Router>
          <Toaster />
          <VisualEditAgent />
        </QueryClientProvider>
      </AuthProvider>
    </HelmetProvider>
  )
}

export default App