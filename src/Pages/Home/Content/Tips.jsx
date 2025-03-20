import { Link } from 'react-router-dom';
import '@/Styles/tips.css'

const Tips = () => {
    return (
        <section className="tips-container">
            <div className="tips-text">
                <hr />
                <h2>Useful Tips</h2>
                <hr />
            </div>

            <div className="tips-links">
                <Link to="/cat-tips" className="tips-link">🐱 Useful Tips for Your Cat</Link>
                <Link to="/dog-tips" className="tips-link">🐶 Useful Tips for Your Dog</Link>

            </div>
        </section>
    );
};

export default Tips;