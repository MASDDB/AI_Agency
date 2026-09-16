import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import RouteMetadata from './components/RouteMetadata';

function ScrollToTop() {
 const { pathname } = useLocation();
 useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
 return null;
}

function NoIndex({ children }: { children: React.ReactNode }) {
 return <>{children}<RouteMetadata robots="noindex, follow" /></>;
}
import Layout from './components/Layout';
import Home from './pages/Home';
import Services from './pages/Services';
import Industries from './pages/Industries';
import About from './pages/About';
// import Resources from './pages/Resources'; // hidden
import Blog from './pages/Blog';
import BookDemo from './pages/BookDemo';
import Contact from './pages/Contact';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import BlogPost from './pages/BlogPost';
import HvacReceptionistChicago from './pages/HvacReceptionistChicago';
import HvacMissedCallCost from './pages/HvacMissedCallCost';
import HvacAiVsAnsweringService from './pages/HvacAiVsAnsweringService';
import HvacAfterHoursCalls from './pages/HvacAfterHoursCalls';
import HvacDatabaseReactivation from './pages/HvacDatabaseReactivation';
import ScorecardLandingPage from './pages/ScorecardLandingPage';
import ScorecardAssessmentPage from './pages/ScorecardAssessmentPage';
import ScorecardResultsPage from './pages/ScorecardResultsPage';
import ScorecardBookPage from './pages/ScorecardBookPage';
import ScorecardPrivacyPage from './pages/ScorecardPrivacyPage';
import HiddenProfitLanding from './pages/HiddenProfitLanding';
import HiddenProfitQuizExperiment from './pages/HiddenProfitQuizExperiment';
import HiddenProfitResults from './pages/HiddenProfitResults';

import HiddenProfitPrivacy from './pages/HiddenProfitPrivacy';
import HiddenProfitApply from './pages/HiddenProfitApply';
import HiddenProfitBook from './pages/HiddenProfitBook';
import HiddenProfitThankYou from './pages/HiddenProfitThankYou';

function App() {
 return (
  <Router>
   <ScrollToTop />
   <Layout>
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
     <Route path="/hidden-profit/privacy" element={<HiddenProfitPrivacy />} />
     <Route path="/hidden-profit/apply" element={<NoIndex><HiddenProfitApply /></NoIndex>} />
     <Route path="/hidden-profit/book" element={<NoIndex><HiddenProfitBook /></NoIndex>} />
     <Route path="/hidden-profit/thank-you" element={<NoIndex><HiddenProfitThankYou /></NoIndex>} />
    </Routes>
   </Layout>
  </Router>
 );
}

export default App;