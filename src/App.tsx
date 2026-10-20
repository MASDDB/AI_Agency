import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import RouteMetadata from './components/RouteMetadata';
import Layout from './components/Layout';
// The homepage is the entry point for almost every visit — keep it in the first payload.
import Home from './pages/Home';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function NoIndex({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <RouteMetadata robots="noindex, follow" />
    </>
  );
}

/* Everything else is split: the first paint only carries the shell + homepage. */
const Services = lazy(() => import('./pages/Services'));
const Industries = lazy(() => import('./pages/Industries'));
const About = lazy(() => import('./pages/About'));
const Blog = lazy(() => import('./pages/Blog'));
const BookDemo = lazy(() => import('./pages/BookDemo'));
const Contact = lazy(() => import('./pages/Contact'));
const Privacy = lazy(() => import('./pages/Privacy'));
const Terms = lazy(() => import('./pages/Terms'));
const BlogPost = lazy(() => import('./pages/BlogPost'));
const HvacReceptionistChicago = lazy(() => import('./pages/HvacReceptionistChicago'));
const HvacMissedCallCost = lazy(() => import('./pages/HvacMissedCallCost'));
const HvacAiVsAnsweringService = lazy(() => import('./pages/HvacAiVsAnsweringService'));
const HvacAfterHoursCalls = lazy(() => import('./pages/HvacAfterHoursCalls'));
const HvacDatabaseReactivation = lazy(() => import('./pages/HvacDatabaseReactivation'));
const ScorecardLandingPage = lazy(() => import('./pages/ScorecardLandingPage'));
const ScorecardAssessmentPage = lazy(() => import('./pages/ScorecardAssessmentPage'));
const ScorecardResultsPage = lazy(() => import('./pages/ScorecardResultsPage'));
const ScorecardBookPage = lazy(() => import('./pages/ScorecardBookPage'));
const ScorecardPrivacyPage = lazy(() => import('./pages/ScorecardPrivacyPage'));
const HiddenProfitLanding = lazy(() => import('./pages/HiddenProfitLanding'));
const HiddenProfitQuizExperiment = lazy(() => import('./pages/HiddenProfitQuizExperiment'));
const HiddenProfitResults = lazy(() => import('./pages/HiddenProfitResults'));
const CheckupReport = lazy(() => import('./pages/CheckupReport'));
const HiddenProfitPrivacy = lazy(() => import('./pages/HiddenProfitPrivacy'));
const HiddenProfitApply = lazy(() => import('./pages/HiddenProfitApply'));
const HiddenProfitBook = lazy(() => import('./pages/HiddenProfitBook'));
const HiddenProfitThankYou = lazy(() => import('./pages/HiddenProfitThankYou'));

/** Route-level loading state — a quiet line, never a spinner in the middle. */
function RouteFallback() {
  return (
    <div className="mx-auto max-w-shell px-4 py-24 sm:px-6 lg:px-8" aria-busy="true" aria-live="polite">
      <div className="h-1 w-full max-w-xs animate-pulse rounded-full bg-line" />
      <p className="mt-4 text-sm text-ink-faint">Loading…</p>
    </div>
  );
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Layout>
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<NoIndex><Services /></NoIndex>} />
            <Route path="/industries" element={<NoIndex><Industries /></NoIndex>} />
            <Route path="/about" element={<About />} />
            <Route path="/blog" element={<NoIndex><Blog /></NoIndex>} />
            {/* /resources route hidden */}
            <Route path="/book-demo" element={<NoIndex><BookDemo /></NoIndex>} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/blog/:slug" element={<NoIndex><BlogPost /></NoIndex>} />
            <Route path="/hvac-receptionist-chicago" element={<NoIndex><HvacReceptionistChicago /></NoIndex>} />
            <Route path="/hvac-missed-call-cost" element={<NoIndex><HvacMissedCallCost /></NoIndex>} />
            <Route path="/hvac-ai-vs-answering-service" element={<NoIndex><HvacAiVsAnsweringService /></NoIndex>} />
            <Route path="/hvac-after-hours-calls" element={<NoIndex><HvacAfterHoursCalls /></NoIndex>} />
            <Route path="/hvac-database-reactivation" element={<NoIndex><HvacDatabaseReactivation /></NoIndex>} />
            <Route path="/scorecard" element={<NoIndex><ScorecardLandingPage /></NoIndex>} />
            <Route path="/scorecard/assessment" element={<NoIndex><ScorecardAssessmentPage /></NoIndex>} />
            <Route path="/scorecard/results" element={<NoIndex><ScorecardResultsPage /></NoIndex>} />
            <Route path="/scorecard/book" element={<NoIndex><ScorecardBookPage /></NoIndex>} />
            <Route path="/scorecard/privacy" element={<NoIndex><ScorecardPrivacyPage /></NoIndex>} />
            <Route path="/audit-checkup" element={<Navigate to="/hidden-profit" replace />} />
            <Route path="/hidden-profit" element={<HiddenProfitLanding />} />
            <Route path="/hidden-profit/quiz" element={<HiddenProfitQuizExperiment />} />
            <Route path="/hidden-profit/results" element={<HiddenProfitResults />} />
            <Route path="/checkup/report/:token" element={<NoIndex><CheckupReport /></NoIndex>} />
            <Route path="/hidden-profit/privacy" element={<HiddenProfitPrivacy />} />
            <Route path="/hidden-profit/apply" element={<NoIndex><HiddenProfitApply /></NoIndex>} />
            <Route path="/hidden-profit/book" element={<NoIndex><HiddenProfitBook /></NoIndex>} />
            <Route path="/hidden-profit/thank-you" element={<NoIndex><HiddenProfitThankYou /></NoIndex>} />
          </Routes>
        </Suspense>
      </Layout>
    </Router>
  );
}

export default App;
