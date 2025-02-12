import { Link } from "react-router-dom";

const Form = ({ setUserName, comment, setComment, ratingChanged, userName }) => {
    return (
        <form action="#" onSubmit={ratingChanged} className='review-form'>
            <label htmlFor="name">Username:</label>
            <input
                type="text"
                placeholder='username'
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                required />

            <br /><label htmlFor="comment">Comment:</label>

            <textarea
                name="comment" id="#"
                rows={3} placeholder='Enter comment for this product'
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                required
            ></textarea>

            <div>
                <button>Add Review</button>
                <Link>View all review for this product...</Link>
            </div>

        </form>
    );
}

export default Form;
