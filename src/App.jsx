import { Route, Routes } from 'react-router-dom';
import { DataProvider } from './context/DataContext';
import './App.css'
import HomePage from './Pages/Home/HomePage'

function App() {
  



  return (
    <>

      <DataProvider>
        <Routes>
          <Route path='/' element={<HomePage />}/>
        </Routes>
      </DataProvider>


    </>
  )
}

export default App
