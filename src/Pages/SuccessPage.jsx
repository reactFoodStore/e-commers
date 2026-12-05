import React, { useEffect, useState, useContext } from 'react';
import DataContext from '../context/DataContext';
import { useSearchParams } from 'react-router-dom';
import { Link } from 'react-router-dom';
import '@/Styles/successPage.css'

const SuccessPage = () => {
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get("session_id");
  const [sessionData, setSessionData] = useState(null);
  const {setCart} = useContext(DataContext)

  useEffect(() => {
    const fetchSession = async () => {
      if (!sessionId) return;

      try {
        const response = await fetch(`/.netlify/functions/get-session?session_id=${sessionId}`);
        const data = await response.json();
        setSessionData(data);

        // Изчистваме количката само ако плащането е успешно
        if (data.payment_status === "paid") {
          setCart([]);
        }
      } catch (error) {
        console.error("Error fetching session data:", error);
      }
    };

    fetchSession();
  }, [sessionId, setCart]);


  //console.log(sessionData);


  return (
    <div className='success-page-content'>
      {sessionData ? (
        <header className='header-success-page'>
          <h2>Thank you for your order!</h2>
          <hr />
          <p>Your pet will be grateful for your choice.</p>
        </header>)
        :
        null
      }

      <main>
        {sessionData ? (
          <div className='session-info'>
            <p><strong>Payment Status:</strong> {sessionData.payment_status} ✔</p>
            <p><strong>Total Amount:</strong> £{(sessionData.amount_total / 100).toFixed(2)}</p>
            <p className='payment-id'><b>Payment:</b> {sessionData.payment_intent}</p>
            <span>Please save this number for any questions about your order</span>
          </div>
        ) : (
          null
        )}
      </main>

      <footer>
        {sessionData ? (
          <div>
            <hr />
            <p className='notify-text'>We will notify you as soon as we have processed and shipped your order.</p>
            <p>
              For any questions related to your order, you can contact us in the  <Link to='/contact'>contact session...</Link>
            </p>
          </div>
        ) : <p>Loading order details...</p>
        }
      </footer>
      <Link to='/'>Back to Home Page...</Link>
    </div>
  );
};

export default SuccessPage;

