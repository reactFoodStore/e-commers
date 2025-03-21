import React from 'react'
import '@/Styles/homePage.css'

const Header = () => {
    return (
        <header className="masthead">

            <main className="d-flex">
                <div className="text-center">
                    <h1>Cat & Dog foods</h1>
                    <h4>WE DELIVER THE BEST FOOD FOR YOUR PET</h4>
                    <h4>Free shipping across the UK on all items!</h4>

                </div>
            </main>

            <div className='header-links'>
                <summary className='header-link-cat'>Dry Cats food</summary>
                <summary className='header-link-dog'>Dry Dogs food</summary>
            </div>
        </header>
    )
}

export default Header
