import { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import useLoadData from '@/Hooks/LoadData';
import useResultWithRating from '@/Hooks/ResultWithRating';
import DataContext from '@/context/DataContext'
import TopProducts from './TopProducts';
import ImageProducts from './ImageProducts';
import Tips from './Tips';


const Content = () => {

    const [dogHotProducts, setDogHotProducts] = useState(null)
    const [catHotProducts, setCatHotProducts] = useState(null)
    const { allProductRating, loadRating } = useLoadData()
    const { filteredResult } = useResultWithRating(4.7)
    const { allDogProducts, allCatProducts, setChoiceToView } = useContext(DataContext)

    useEffect(() => {
        loadRating();
    }, []);

    useEffect(() => {

        setDogHotProducts(filteredResult(allDogProducts));
        setCatHotProducts(filteredResult(allCatProducts));

    }, [allProductRating]);

    return (
        <section className='home-page-content'>
            <h5>Welcome to Zoo Store!</h5>

            <article onClick={() => setChoiceToView('dog')}>
                <p><b>Bosch</b> –  Premium German-made dog food crafted with high-quality, natural ingredients and free from artificial additives.
                    <Link to='/BOSCH'> read more...</Link>
                </p>
                <hr />
                <p><b>Eukanuba</b> –  High-protein dog food enriched with quality animal proteins to promote lean muscle development and an active lifestyle.
                    <Link to='/EUCANUBA'> read more...</Link>
                </p>
            </article>

            <TopProducts
                title={"Top Dog Products "}
                product={dogHotProducts}
                direction={'left'}
                setChoiceToView={setChoiceToView}
                choice={'dog'}
            />

            <article onClick={() => setChoiceToView('dog')}>
                <p><b>Royal Canin</b> – Specialized dog food developed through scientific research to provide precisely balanced nutrition tailored to your dog's age, breed, and specific health needs .
                    <Link to='/ROYAL CANIN'> read more...</Link>
                </p>
                <hr />
                <p><b>Wolf of Wilderness</b> – Grain dog food inspired by the natural diet of wolves. With a high meat content and a blend of wild herbs.
                    <Link to='/WOLF OF WILDERNESS'> read more...</Link>
                </p>
            </article>

            <div className='brand-text'>
                <hr />
                <h2 >Brands</h2>
                <hr />
            </div>

            <ImageProducts
                allCatProducts={allCatProducts}
                allDogProducts={allDogProducts}
                setChoiceToView={setChoiceToView}
            />

            <article onClick={() => setChoiceToView('cat')}>
                <p><b>Royal Canin</b> – Scientifically formulated cat food designed to meet the specific nutritional needs of cats based on their breed.
                    <Link to='/ROYAL CANIN'> read more...</Link>
                </p>
                <hr />
                <p><b>IAMS</b> – Premium cat food enriched with essential nutrients and high-quality protein to promote healthy muscles, a strong heart, and a vibrant coat.
                    <Link to='/IAMS'> read more...</Link>
                </p>
            </article>

            <TopProducts
                title={"Top Cat Products "}
                product={catHotProducts}
                direction={'right'}
                setChoiceToView={setChoiceToView}
                choice={'cat'}
            />

            <article onClick={() => setChoiceToView('cat')}>
                <p><b>Eukanuba</b> – Advanced nutrition for cats, crafted with high animal protein content and vital nutrients to support lean muscles.
                    <Link to='/EUCANUBA'> read more...</Link>
                </p>
                <hr />
                <p><b>Purina</b> – High-quality cat food developed with veterinarians and nutritionists to support a cat’s overall health.
                    <Link to='/PURINA'> read more...</Link>
                </p>
            </article>
            
            <Tips />

        </section>
    );
}

export default Content;
