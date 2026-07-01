import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import PresencePage from './pages/PresencePage';
import ResourcesPage from './pages/ResourcesPage';
import HistoryPage from './pages/HistoryPage';
import ConferencesPage from './pages/ConferencesPage';
import MediaPage from './pages/MediaPage';
import GalleryPage from './pages/GalleryPage';
import ContactPage from './pages/ContactPage';
import IntroductionPage from './pages/about/IntroductionPage';
import OrganizationPage from './pages/about/OrganizationPage';
import OrganizationalPage from './pages/about/OrganizationalPage';
import MovementsPage from './pages/about/MovementsPage';
import YouthPage from './pages/about/YouthPage';
import SocialServicePage from './pages/about/SocialServicePage';
import FAQsPage from './pages/about/FAQsPage';
import './App.css';

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/about/introduction" element={<IntroductionPage />} />
        <Route path="/about/organization" element={<OrganizationPage />} />
        <Route path="/about/organizational" element={<OrganizationalPage />} />
        <Route path="/about/movements" element={<MovementsPage />} />
        <Route path="/about/youth" element={<YouthPage />} />
        <Route path="/about/social-service" element={<SocialServicePage />} />
        <Route path="/about/faqs" element={<FAQsPage />} />
        <Route path="/presence" element={<PresencePage />} />
        <Route path="/resources" element={<ResourcesPage />} />
        <Route path="/history" element={<HistoryPage />} />
        <Route path="/conferences" element={<ConferencesPage />} />
        <Route path="/media" element={<MediaPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
    </Layout>
  );
}

export default App;
