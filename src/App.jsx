import { Route, Routes } from 'react-router-dom';
import { DataProvider } from '@/context/DataContext';
import './App.css';
import HomePage from '@/Pages/Home/HomePage';
import Navbar from '@/Pages/Navbar/Navbar';  
import SingleBrandPage from './Components/Products Brand/SingleBrandPage';
import SingleProduct from './Components/Single Product/SingleProduct';

function App() {
  return (
    <main className='app-container'>
      <Navbar />  

      <DataProvider>
        <Routes>
          <Route path='/' element={<HomePage />} />
          <Route path='/:brand' element={<SingleBrandPage />} />
          <Route path='/:brand/:id' element={<SingleProduct />} />
        </Routes>
      </DataProvider>
    </main>
  );
}

export default App;

