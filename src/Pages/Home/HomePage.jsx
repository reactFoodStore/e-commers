import React from 'react';
import { useContext } from "react";
import DataContext from '@/context/DataContext';
import '@/Styles/homePage.css'

const HomePage = () => {
    const { cart, products } = useContext(DataContext)

    console.log(products);


    return (
        <main>
            <h1>Home page</h1>
            <div style={{ display: 'flex', justifyContent: 'space-around', margin: '3em', flexWrap: 'wrap', gap: '0.6em' }}>
                {products.map((item, i) =>
                    <button key={i}>{item.name}</button>
                )}
            </div>
            <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Reiciendis accusantium eius architecto repudiandae consequatur, molestiae ut! Reprehenderit, facere cupiditate. Dicta voluptates neque odio cupiditate eius assumenda asperiores nisi laboriosam debitis!</p>
            <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Reiciendis accusantium eius architecto repudiandae consequatur, molestiae ut! Reprehenderit, facere cupiditate. Dicta voluptates neque odio cupiditate eius assumenda asperiores nisi laboriosam debitis!</p>
            <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Reiciendis accusantium eius architecto repudiandae consequatur, molestiae ut! Reprehenderit, facere cupiditate. Dicta voluptates neque odio cupiditate eius assumenda asperiores nisi laboriosam debitis!</p>
            <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Reiciendis accusantium eius architecto repudiandae consequatur, molestiae ut! Reprehenderit, facere cupiditate. Dicta voluptates neque odio cupiditate eius assumenda asperiores nisi laboriosam debitis!</p>
            <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Reiciendis accusantium eius architecto repudiandae consequatur, molestiae ut! Reprehenderit, facere cupiditate. Dicta voluptates neque odio cupiditate eius assumenda asperiores nisi laboriosam debitis!</p>
            <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Reiciendis accusantium eius architecto repudiandae consequatur, molestiae ut! Reprehenderit, facere cupiditate. Dicta voluptates neque odio cupiditate eius assumenda asperiores nisi laboriosam debitis!</p>
            <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Reiciendis accusantium eius architecto repudiandae consequatur, molestiae ut! Reprehenderit, facere cupiditate. Dicta voluptates neque odio cupiditate eius assumenda asperiores nisi laboriosam debitis!</p>
            <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Reiciendis accusantium eius architecto repudiandae consequatur, molestiae ut! Reprehenderit, facere cupiditate. Dicta voluptates neque odio cupiditate eius assumenda asperiores nisi laboriosam debitis!</p>
            <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Reiciendis accusantium eius architecto repudiandae consequatur, molestiae ut! Reprehenderit, facere cupiditate. Dicta voluptates neque odio cupiditate eius assumenda asperiores nisi laboriosam debitis!</p>
            <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Reiciendis accusantium eius architecto repudiandae consequatur, molestiae ut! Reprehenderit, facere cupiditate. Dicta voluptates neque odio cupiditate eius assumenda asperiores nisi laboriosam debitis!</p>
            <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Reiciendis accusantium eius architecto repudiandae consequatur, molestiae ut! Reprehenderit, facere cupiditate. Dicta voluptates neque odio cupiditate eius assumenda asperiores nisi laboriosam debitis!</p>
            <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Reiciendis accusantium eius architecto repudiandae consequatur, molestiae ut! Reprehenderit, facere cupiditate. Dicta voluptates neque odio cupiditate eius assumenda asperiores nisi laboriosam debitis!</p>
            <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Reiciendis accusantium eius architecto repudiandae consequatur, molestiae ut! Reprehenderit, facere cupiditate. Dicta voluptates neque odio cupiditate eius assumenda asperiores nisi laboriosam debitis!</p>
            <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Reiciendis accusantium eius architecto repudiandae consequatur, molestiae ut! Reprehenderit, facere cupiditate. Dicta voluptates neque odio cupiditate eius assumenda asperiores nisi laboriosam debitis!</p>
            <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Reiciendis accusantium eius architecto repudiandae consequatur, molestiae ut! Reprehenderit, facere cupiditate. Dicta voluptates neque odio cupiditate eius assumenda asperiores nisi laboriosam debitis!</p>
            <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Reiciendis accusantium eius architecto repudiandae consequatur, molestiae ut! Reprehenderit, facere cupiditate. Dicta voluptates neque odio cupiditate eius assumenda asperiores nisi laboriosam debitis!</p>
            <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Reiciendis accusantium eius architecto repudiandae consequatur, molestiae ut! Reprehenderit, facere cupiditate. Dicta voluptates neque odio cupiditate eius assumenda asperiores nisi laboriosam debitis!</p>
            <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Reiciendis accusantium eius architecto repudiandae consequatur, molestiae ut! Reprehenderit, facere cupiditate. Dicta voluptates neque odio cupiditate eius assumenda asperiores nisi laboriosam debitis!</p>
        </main>
    );
}

export default HomePage;
