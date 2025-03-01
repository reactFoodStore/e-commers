import { useParams } from "react-router-dom";
//import DogProducts from "@/Products/DogProduct";
import { useNavigate } from "react-router-dom";
import { useContext } from 'react';
import DataContext from '@/context/DataContext';

const Form = ({ setUserName, comment,
    setComment, ratingChanged,
    userName, reviews }) => {
    const { allDogProducts } = useContext(DataContext)
    const { id, brand } = useParams();
    const productBrand = allDogProducts.find((product) => product.name === brand);
    const product = productBrand.types.find((t) => t.id == id);
    const navigate = useNavigate();

    const handleNavigate = () => {
        navigate(`/${productBrand.name}/${product.id}/reviews`, {
            state: { productData: reviews }
        }
        )
    }


    return (
        <form action="#" onSubmit={ratingChanged} className='review-form'>

            <label htmlFor="name">Username:</label>
            <input
                type="text"
                placeholder='username'
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                required />

            <br />
            <label htmlFor="comment">Comment:</label>
            <textarea
                name="comment" id="#"
                rows={3} placeholder='Enter comment for this product'
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                required
            ></textarea>

            <div>
                <button>Add Review</button>
                <span
                    onClick={handleNavigate}
                    className="navigation-review hidden-review"
                >View all reviews for this product...
                </span>
            </div>

        </form>
    );
}

export default Form;
