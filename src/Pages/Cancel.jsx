import { useState, useEffect,  } from "react";
import { Link } from 'react-router-dom';
import '../Styles/cancel.css'

const Cancel = () => {
    const [url, setUrl] = useState('/')

    useEffect(()=>{
       const loadUrl = localStorage.getItem('url')
       if(loadUrl && loadUrl.startsWith('/')){
        setUrl(loadUrl)
       }
       localStorage.removeItem('url')
    },[])


    return (
        <div className="cancel-container">
            <div className="cancel-box">
                <h1 className="cancel-title">Payment Canceled</h1>
                <p className="cancel-text">
                    We're sorry that your session was not completed. If this was a mistake, you can try again.
                </p>
                <p className="cancel-subtext">
                    If you have any questions, feel free to contact our <Link to='/contact'>support team</Link>.
                </p>
                <p className="cancel-subtext">Or you can try again by going to the shopping cart.</p>
                <div className="cancel-actions">
                    <Link to='/' className="cancel-btn home-btn">Return to Home</Link>
                    <Link to={url} className="retry-btn">Continue to shopping</Link>
                </div>
            </div>
        </div>
    );
}

export default Cancel;
