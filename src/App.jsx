import { Route, Routes } from 'react-router-dom';
import { DataProvider } from '@/context/DataContext';
import './App.css';
import HomePage from '@/Pages/Home/HomePage';
import Navbar from '@/Pages/Navbar/Navbar';
import SingleBrandPage from './Components/Products Brand/SingleBrandPage';
import SingleProduct from './Components/Single Product/SingleProduct';
import ProductsBrand from './Components/Home Components/productsBrand';
import About from './Pages/About';
import SuccessPage from './Pages/SuccessPage';
import ProductReviews from './Components/Single Product/Review/ProductReviews';
import Contact from './Pages/Contact';
import ReturnPage from './Pages/ReturnPage';
import PrivacyPolicy from './Pages/PrivacyPolicy'


function App() {
  return (

    <DataProvider>

      <Navbar />

      <ProductsBrand />

      <Routes>

        <Route path='/' element={<HomePage />} />
        <Route path='/:brand' element={<SingleBrandPage />} />
        <Route path='/:brand/:id' element={<SingleProduct />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/success' element={<SuccessPage />} />
        <Route path='/:brand/:id/reviews' element={<ProductReviews />} />
        <Route path='/privacy' element={<PrivacyPolicy />} />
        <Route path='/return' element={<ReturnPage />} />
       
        

      </Routes>

    </DataProvider>

  );
}

export default App;

