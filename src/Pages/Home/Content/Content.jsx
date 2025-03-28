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

            <article onClick={() => setChoiceToView('dog')}>
                <div>
                    <p>
                        <b>BOSCH</b> –  Premium German-made <b>dog food</b> crafted with high-quality, natural ingredients and free from artificial additives...
                    </p>
                    <Link to='/BOSCH' aria-label="Go to Bosch description">learn more</Link>
                </div>
                <hr />
                <div>
                    <p>
                        <b>EUKANUBA</b> –  High-protein <b>dog food</b> enriched with quality animal proteins to promote lean muscle development and an active lifestyle...
                    </p>
                    <Link to='/EUKANUBA' aria-label="Go to Eukanuba description"> learn more</Link>
                </div>

            </article>

            <TopProducts
                title={"Top Dog Products "}
                product={dogHotProducts}
                direction={'left'}
                setChoiceToView={setChoiceToView}
                choice={'dog'}
            />

            <article onClick={() => setChoiceToView('dog')}>
                <div>
                    <p>
                        <b>ROYAL CANIN</b> – Specialized <b>dog food</b> developed through scientific research to provide precisely balanced nutrition tailored to your dog's age, breed, and specific health needs...
                    </p>
                    <Link to='/ROYAL CANIN' aria-label="Go to Royal Canine description"> learn more</Link>
                </div>

                <hr />
                <div>
                    <p>
                        <b>WOLF OF WiILDERNESS</b> – Grain <b>dog food</b> inspired by the natural diet of wolves. With a high meat content and a blend of wild herbs...
                    </p>
                    <Link to='/WOLF OF WILDERNESS' aria-label="Go to Wolf description" > learn more</Link>
                </div>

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
                <div>
                    <p>
                        <b>ROYAL CANIN</b> – Scientifically formulated <b>cat food</b> designed to meet the specific nutritional needs of cats based on their breed...
                    </p>
                    <Link to='/ROYAL CANIN' aria-label="Go to Royal Canin description"> learn more</Link>
                </div>

                <hr />
                <div>
                    <p>
                        <b>IAMS</b> – Premium <b>cat food</b> enriched with essential nutrients and high-quality protein to promote healthy muscles, a strong heart, and a vibrant coat...
                    </p>
                    <Link to='/IAMS' aria-label="Go to Iams description"> learn more</Link>
                </div>
            </article>

            <TopProducts
                title={"Top Cat Products "}
                product={catHotProducts}
                direction={'right'}
                setChoiceToView={setChoiceToView}
                choice={'cat'}
            />

            <article onClick={() => setChoiceToView('cat')}>
                <div>
                    <p>
                        <b>EUKANUBA</b> – Advanced nutrition <b>for cats</b>, crafted with high animal protein content and vital nutrients to support lean muscles...
                    </p>
                    <Link to='/EUKANUBA' aria-label="Go to Eukanuba description"> learn more</Link>
                </div>

                <hr />
                <div>
                    <p>
                        <b>PURINA</b> – High-quality <b>cat food</b> developed with veterinarians and nutritionists to support a cat’s overall health...
                    </p>
                    <Link to='/PURINA' aria-label="Go to Purina description"> learn more</Link>
                </div>

            </article>

            <Tips />

        </section>
    );
}

export default Content;
