import { Route, Routes } from 'react-router-dom';
import { DataProvider } from '@/context/DataContext';
import './App.css';
import HomePage from '@/Pages/Home/HomePage';
import Navbar from '@/Pages/Navbar/Navbar';  // Импортирай новия Navbar

function App() {
  return (
    <main className='app-container'>
      <Navbar />  {/* Използвай новия Navbar */}

      <DataProvider>
        <Routes>
          <Route path='/' element={<HomePage />} />
        </Routes>
      </DataProvider>
    </main>
  );
}

export default App;

