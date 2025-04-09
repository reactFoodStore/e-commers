import { Route, Routes, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { DataProvider } from '@/context/DataContext';
import './App.css';
import Layout from '../src/Pages/Layout/Layout';
import HomePage from '@/Pages/Home/HomePage';
import SingleBrandPage from './Components/Products Brand/SingleBrandPage';
import SingleProduct from './Components/Single Product/SingleProduct';
import About from './Pages/About';
import SuccessPage from './Pages/SuccessPage';
import ProductReviews from './Components/Single Product/Review/ProductReviews';
import Contact from './Pages/Contact';
import ReturnPage from './Pages/ReturnPage';
import PrivacyPolicy from './Pages/PrivacyPolicy';
import TermsOfService from './Pages/TermsOfService';
import Cookie from './Cookie/Cookie';
import GoogleAnalytics from './Cookie/GoogleAnalytics';
import PageViewTracker from './Cookie/PageViewTracker';
import DogTips from './Pages/DogTips';
import CatTips from './Pages/CatTips';
import DryFood from './Pages/DryFood';
import Cancel from './Pages/Cancel';
import Maintenance from './Pages/Maintenance';


function App() {
  const location = useLocation();
  const [maintenance, setMaintenance] = useState(false)//старт и стоп на сайта
  // Следим промените в URL и при всяка промяна поставяме фокуса върху началото на страницата
  useEffect(() => {
    // Скролиране до началото на страницата
    window.scrollTo(0, 0);

    // Поставяме фокус върху началото на страницата (може да бъде 'main' или 'body')
    const mainContent = document.querySelector('main') || document.querySelector('body');
    if (mainContent) {
      mainContent.focus();
    }
  }, [location]);

  return (
    maintenance ?
      (<Maintenance />)
      :
      (<DataProvider>
        <Cookie />
        <GoogleAnalytics />
        <PageViewTracker />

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

      </DataProvider>)
  );
}

export default App;


