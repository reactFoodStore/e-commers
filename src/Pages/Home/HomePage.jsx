import React from 'react';
import { useContext } from "react";
import DataContext from '@/context/DataContext';
import '@/Styles/HomePage.css'

const HomePage = () => {
    const { cart } = useContext(DataContext)
    console.log(cart);


    return (
        <div>
            Home
        </div>
    );
}

export default HomePage;
