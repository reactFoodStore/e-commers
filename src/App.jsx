import { Route, Routes } from 'react-router-dom';
import { DataProvider } from '@/context/DataContext';
import './App.css';
import HomePage from '@/Pages/Home/HomePage';
import Navbar from '@/Pages/Navbar/Navbar';  
import BrandPage from './Components/Products Brand/BrandPage';

function App() {
  return (
    <main className='app-container'>
      <Navbar />  

      <DataProvider>
        <Routes>
          <Route path='/' element={<HomePage />} />
          <Route path='/:brand' element={<BrandPage />} />
        </Routes>
      </DataProvider>
    </main>
  );
}

export default App;

