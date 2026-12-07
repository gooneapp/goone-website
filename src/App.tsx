import { Routes, Route, Navigate } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { WebsiteConfigProvider } from '@/lib/WebsiteConfigContext';
import { LanguageProvider } from '@/lib/LanguageContext';
import Layout from '@/components/layout/Layout';
import Features from '@/pages/Features';
import HowItWorks from '@/pages/HowItWorks';
import Pricing from '@/pages/Pricing';
import DownloadApp from '@/pages/DownloadApp';
import FAQ from '@/pages/FAQ';
import Blog from '@/pages/Blog';
import Careers from '@/pages/Careers';
import PrivacyPolicy from '@/pages/PrivacyPolicy';
import TermsConditions from '@/pages/TermsConditions';
import AdminInquiries from '@/pages/AdminInquiries';
import LocationLanding from '@/pages/LocationLanding';
import AgencyHome from '@/pages/agency/Home';
import AgencyAbout from '@/pages/agency/About';
import Services from '@/pages/agency/Services';
import AgencySolutions from '@/pages/agency/Solutions';
import Work from '@/pages/agency/Work';
import CaseStudy from '@/pages/agency/CaseStudy';
import Technologies from '@/pages/agency/Technologies';
import Process from '@/pages/agency/Process';
import AgencyContact from '@/pages/agency/Contact';

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <WebsiteConfigProvider>
          <Routes>
            <Route path="/" element={<Layout />}>
              {/* GoOne Technologies: software development company */}
              <Route index element={<AgencyHome />} />
              <Route path="about" element={<AgencyAbout />} />
              <Route path="services" element={<Services />} />
              <Route path="solutions" element={<AgencySolutions />} />
              <Route path="work" element={<Work />} />
              <Route path="work/:slug" element={<CaseStudy />} />
              <Route path="case-studies" element={<Navigate to="/work" replace />} />
              <Route path="technologies" element={<Technologies />} />
              <Route path="process" element={<Process />} />
              <Route path="contact" element={<AgencyContact />} />
              <Route path="careers" element={<Careers />} />

              {/* GoOne app pages (consumer and business app) */}
              <Route path="download-app" element={<DownloadApp />} />
              <Route path="app/features" element={<Features />} />
              <Route path="app/how-it-works" element={<HowItWorks />} />
              <Route path="app/pricing" element={<Pricing />} />
              <Route path="faq" element={<FAQ />} />
              <Route path="blog" element={<Blog />} />
              <Route path="privacy-policy" element={<PrivacyPolicy />} />
              <Route path="terms-conditions" element={<TermsConditions />} />
              <Route path="admin/inquiries" element={<AdminInquiries />} />
              <Route path="tamilnadu/:citySlug" element={<LocationLanding />} />
            </Route>
          </Routes>
        </WebsiteConfigProvider>
      </LanguageProvider>
    </MotionConfig>
  );
}

export default App;
