import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import SiteLayout from './components/SiteLayout';
import ScrollToTop from './components/ScrollToTop';
import ErrorBoundary from './components/ErrorBoundary';
import PageLoader from './components/PageLoader';
import CinematicIntro from './components/CinematicIntro';

// Route-based code splitting for production grade performance
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Reels = lazy(() => import('./pages/Reels'));
const Services = lazy(() => import('./pages/Services'));
const CaseStudies = lazy(() => import('./pages/CaseStudies'));
const Categories = lazy(() => import('./pages/Categories'));
const CategoryView = lazy(() => import('./pages/CategoryView'));
const Project = lazy(() => import('./pages/Project'));
const Pricing = lazy(() => import('./pages/Pricing'));
const Contact = lazy(() => import('./pages/Contact'));
const Blog = lazy(() => import('./pages/Blog'));
const BlogPost = lazy(() => import('./pages/BlogPost'));
const Licenses = lazy(() => import('./pages/Licenses'));
const Changelog = lazy(() => import('./pages/Changelog'));
const StyleGuide = lazy(() => import('./pages/StyleGuide'));
const Protected = lazy(() => import('./pages/Protected'));
const NotFound = lazy(() => import('./pages/NotFound'));

// Pre-warm high-frequency routes during browser idle time to eliminate transition delays
if (typeof window !== 'undefined') {
  const idleWarmup = () => {
    import('./pages/Categories');
    import('./pages/CategoryView');
    import('./pages/Pricing');
    import('./pages/Reels');
    import('./pages/About');
  };
  if ('requestIdleCallback' in window) {
    (window as any).requestIdleCallback(idleWarmup, { timeout: 2500 });
  } else {
    setTimeout(idleWarmup, 1200);
  }
}

// Indian Digital Law Compliance Pages (DPDP Act 2023, IT Rules, Consumer Protection) - Lazy loaded
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));
const TermsOfService = lazy(() => import('./pages/TermsOfService'));
const CancellationRefund = lazy(() => import('./pages/CancellationRefund'));
const GrievanceRedressal = lazy(() => import('./pages/GrievanceRedressal'));

export default function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <CinematicIntro />
        <ScrollToTop />
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route
              path="/template-info/style-guide"
              element={
                <div className="style-guide-body">
                  <StyleGuide />
                </div>
              }
            />
            <Route path="/401" element={<Protected />} />
            <Route element={<SiteLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/reels" element={<Reels />} />
              <Route path="/services" element={<Services />} />
              <Route path="/case-studies" element={<CaseStudies />} />
              <Route path="/categories" element={<Categories />} />
              <Route path="/category/:slug" element={<CategoryView />} />
              <Route path="/categories/:slug" element={<CategoryView />} />
              <Route path="/project/:slug" element={<Project />} />
              <Route path="/pricing" element={<Pricing />} />
              <Route path="/packages" element={<Pricing />} />
              <Route path="/investment" element={<Pricing />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:slug" element={<BlogPost />} />
              <Route path="/blog-post/:slug" element={<BlogPost />} />
              <Route path="/template-info/licenses" element={<Licenses />} />
              <Route path="/template-info/changelog" element={<Changelog />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/terms-of-service" element={<TermsOfService />} />
              <Route path="/cancellation-refund" element={<CancellationRefund />} />
              <Route path="/grievance-redressal" element={<GrievanceRedressal />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </Suspense>
      </BrowserRouter>
    </ErrorBoundary>
  );
}
