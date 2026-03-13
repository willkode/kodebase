import './App.css'
import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import VisualEditAgent from '@/lib/VisualEditAgent'
import NavigationTracker from '@/lib/NavigationTracker'
import { pagesConfig } from './pages.config'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import { AuthProvider, useAuth } from '@/lib/AuthContext';
import UserNotRegisteredError from '@/components/UserNotRegisteredError';
import Sentinel from '@/pages/Sentinel';
import SentinelConsole from '@/pages/SentinelConsole';
import Home from '@/pages/Home';
import Home2 from '@/pages/Home2';
import KodeSessions from '@/pages/KodeSessions';
import ERService from '@/pages/ERService';
import SecurityAudit from '@/pages/SecurityAudit';
import SentinelPro from '@/pages/SentinelPro';
import CustomProject from '@/pages/CustomProject';
import ServicesHub from '@/pages/services/ServicesHub';
import KodeSessionsPage from '@/pages/services/KodeSessionsPage';
import ERServicePage from '@/pages/services/ERServicePage';
import SecurityAuditPage from '@/pages/services/SecurityAuditPage';
import SentinelProPage from '@/pages/services/SentinelProPage';
import HireMePage from '@/pages/services/HireMePage';
import KodeCarePage from '@/pages/services/KodeCarePage';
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
import Cart from '@/pages/Cart';
import { Navigate } from 'react-router-dom';
import GoogleAnalytics from '@/components/GoogleAnalytics';

const { Pages, Layout, mainPage } = pagesConfig;
const mainPageKey = mainPage ?? Object.keys(Pages)[0];
const MainPage = mainPageKey ? Pages[mainPageKey] : <></>;

const LayoutWrapper = ({ children, currentPageName }) => Layout ?
  <Layout currentPageName={currentPageName}>{children}</Layout>
  : <>{children}</>;

const AuthenticatedApp = () => {
  const { isLoadingAuth, isLoadingPublicSettings, authError, isAuthenticated, navigateToLogin } = useAuth();

  // Show loading spinner while checking app public settings or auth
  if (isLoadingPublicSettings || isLoadingAuth) {
    return (
      <div className="fixed inset-0 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-slate-200 border-t-slate-800 rounded-full animate-spin"></div>
      </div>
    );
  }

  // Handle authentication errors
  if (authError) {
    if (authError.type === 'user_not_registered') {
      return <UserNotRegisteredError />;
    } else if (authError.type === 'auth_required') {
      // Redirect to login automatically
      navigateToLogin();
      return null;
    }
  }

  // Render the main app
  return (
    <Routes>
      <Route path="/" element={
        <LayoutWrapper currentPageName="Home2">
          <Home2 />
        </LayoutWrapper>
      } />
      <Route path="/Home" element={
        <LayoutWrapper currentPageName="Home">
          <Home />
        </LayoutWrapper>
      } />
      {Object.entries(Pages).map(([path, Page]) => (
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
      <Route path="/Home2" element={<Navigate to="/" replace />} />
      <Route path="/KodeSessions" element={
        <LayoutWrapper currentPageName="KodeSessions">
          <KodeSessions />
        </LayoutWrapper>
      } />
      <Route path="/ERService" element={
        <LayoutWrapper currentPageName="ERService">
          <ERService />
        </LayoutWrapper>
      } />
      <Route path="/SecurityAudit" element={
        <LayoutWrapper currentPageName="SecurityAudit">
          <SecurityAudit />
        </LayoutWrapper>
      } />
      <Route path="/SentinelPro" element={
        <LayoutWrapper currentPageName="SentinelPro">
          <SentinelPro />
        </LayoutWrapper>
      } />
      <Route path="/CustomProject" element={
        <LayoutWrapper currentPageName="CustomProject">
          <CustomProject />
        </LayoutWrapper>
      } />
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
      <Route path="/crm" element={<LayoutWrapper currentPageName="CRMDashboard"><CRMDashboard /></LayoutWrapper>} />
      <Route path="/crm/contacts" element={<LayoutWrapper currentPageName="CRMContacts"><CRMContacts /></LayoutWrapper>} />
      <Route path="/crm/contacts/:id" element={<LayoutWrapper currentPageName="CRMContactDetail"><CRMContactDetail /></LayoutWrapper>} />
      <Route path="/crm/companies" element={<LayoutWrapper currentPageName="CRMCompanies"><CRMCompanies /></LayoutWrapper>} />
      <Route path="/crm/leads" element={<LayoutWrapper currentPageName="CRMLeads"><CRMLeads /></LayoutWrapper>} />
      <Route path="/crm/orders" element={<LayoutWrapper currentPageName="CRMOrders"><CRMOrders /></LayoutWrapper>} />
      <Route path="/crm/interactions" element={<LayoutWrapper currentPageName="CRMInteractions"><CRMInteractions /></LayoutWrapper>} />
      <Route path="/crm/pipeline" element={<LayoutWrapper currentPageName="CRMPipeline"><CRMPipeline /></LayoutWrapper>} />
      <Route path="/crm/actions" element={<LayoutWrapper currentPageName="CRMActionQueue"><CRMActionQueue /></LayoutWrapper>} />
      <Route path="/admin/agent-test" element={
        <LayoutWrapper currentPageName="AdminAgentTest">
          <AdminAgentTest />
        </LayoutWrapper>
      } />
      <Route path="/cart" element={
        <LayoutWrapper currentPageName="Cart">
          <Cart />
        </LayoutWrapper>
      } />
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
};


function App() {

  return (
    <AuthProvider>
      <QueryClientProvider client={queryClientInstance}>
        <Router>
          <GoogleAnalytics />
          <NavigationTracker />
          <AuthenticatedApp />
        </Router>
        <Toaster />
        <VisualEditAgent />
      </QueryClientProvider>
    </AuthProvider>
  )
}

export default App