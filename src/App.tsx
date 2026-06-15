import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';

function ScrollToTop() {
 const { pathname } = useLocation();
 useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
 return null;
}
import Layout from './components/Layout';
import Home from './pages/Home';
import Services from './pages/Services';
import Industries from './pages/Industries';
import About from './pages/About';
import Resources from './pages/Resources';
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

function App() {
 return (
  <Router>
   <ScrollToTop />
   <Layout>
    <Routes>
     <Route path="/" element={<Home />} />
     <Route path="/services" element={<Services />} />
     <Route path="/industries" element={<Industries />} />
     <Route path="/about" element={<About />} />
     <Route path="/blog" element={<Blog />} />
     <Route path="/resources" element={<Resources />} />
     <Route path="/book-demo" element={<BookDemo />} />
     <Route path="/contact" element={<Contact />} />
     <Route path="/privacy" element={<Privacy />} />
     <Route path="/terms" element={<Terms />} />
     <Route path="/blog/:slug" element={<BlogPost />} />
     <Route path="/hvac-receptionist-chicago" element={<HvacReceptionistChicago />} />
     <Route path="/hvac-missed-call-cost" element={<HvacMissedCallCost />} />
     <Route path="/hvac-ai-vs-answering-service" element={<HvacAiVsAnsweringService />} />
     <Route path="/hvac-after-hours-calls" element={<HvacAfterHoursCalls />} />
     <Route path="/hvac-database-reactivation" element={<HvacDatabaseReactivation />} />
    </Routes>
   </Layout>
  </Router>
 );
}

export default App;