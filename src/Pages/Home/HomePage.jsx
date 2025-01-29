import React from 'react';
import { useContext } from "react";
import DataContext from '@/context/DataContext';
import '@/Styles/HomePage.css'

const HomePage = () => {
    const { cart } = useContext(DataContext)



    return (
        <main>
         <h1>Home page</h1>
        </main>
    );
}

export default HomePage;
