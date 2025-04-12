import { Route, Routes, useLocation } from 'react-router-dom';
import { useEffect, useState, lazy, Suspense } from 'react';
import { DataProvider } from '@/context/DataContext';
import './App.css';
import Layout from '../src/Pages/Layout/Layout';
import Cookie from './Cookie/Cookie';
import GoogleAnalytics from './Cookie/GoogleAnalytics';
import PageViewTracker from './Cookie/PageViewTracker';
import Maintenance from './Pages/Maintenance';

// Lazy-loaded компоненти
const HomePage = lazy(() => import('@/Pages/Home/HomePage'));
const SingleBrandPage = lazy(() => import('./Components/Products Brand/SingleBrandPage'));
const SingleProduct = lazy(() => import('./Components/Single Product/SingleProduct'));
const About = lazy(() => import('./Pages/About'));
const SuccessPage = lazy(() => import('./Pages/SuccessPage'));
const ProductReviews = lazy(() => import('./Components/Single Product/Review/ProductReviews'));
const Contact = lazy(() => import('./Pages/Contact'));
const ReturnPage = lazy(() => import('./Pages/ReturnPage'));
const PrivacyPolicy = lazy(() => import('./Pages/PrivacyPolicy'));
const TermsOfService = lazy(() => import('./Pages/TermsOfService'));
const DogTips = lazy(() => import('./Pages/DogTips'));
const CatTips = lazy(() => import('./Pages/CatTips'));
const DryFood = lazy(() => import('./Pages/DryFood'));
const Cancel = lazy(() => import('./Pages/Cancel'));

function App() {
  const location = useLocation();
  const [maintenance, setMaintenance] = useState(false); // старт и стоп на сайта

  useEffect(() => {
    window.scrollTo(0, 0);
    const mainContent = document.querySelector('main') || document.querySelector('body');
    if (mainContent) mainContent.focus();
  }, [location]);

  return maintenance ? (
    <Maintenance />
  ) : (
    <DataProvider>
      <Cookie />
      <GoogleAnalytics />
      <PageViewTracker />

      <Suspense fallback={<div style={{ padding: '2rem', textAlign: 'center' }}>Loading...</div>}>
        <Routes>
          <Route path='/' element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path='/:brand' element={<SingleBrandPage />} />
            <Route path='/:brand/:id' element={<SingleProduct />} />
            <Route path='/about' element={<About />} />
            <Route path='/contact' element={<Contact />} />
            <Route path='/success' element={<SuccessPage />} />
            <Route path='/:brand/:id/reviews' element={<ProductReviews />} />
            <Route path='/privacy-policy' element={<PrivacyPolicy />} />
            <Route path='/return' element={<ReturnPage />} />
            <Route path='/terms-of-service' element={<TermsOfService />} />
            <Route path='/dog-tips' element={<DogTips />} />
            <Route path='/cat-tips' element={<CatTips />} />
            <Route path='/:type/dry-food' element={<DryFood />} />
            <Route path='/cancel' element={<Cancel />} />
          </Route>
        </Routes>
      </Suspense>
    </DataProvider>
  );
}

export default App;

