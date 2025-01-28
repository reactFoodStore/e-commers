import { Route, Routes } from 'react-router-dom';
import { DataProvider } from '@/context/DataContext';
import './App.css'
import HomePage from '@/Pages/Home/HomePage';
import Nav from '@/Pages/Navbar/Nav';

function App() {




  return (
    <main>
      <Nav />

      <DataProvider>
        <Routes>
          <Route path='/' element={<HomePage />} />
        </Routes>
      </DataProvider>


    </main>
  )
}

export default App
