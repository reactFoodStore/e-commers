import { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import useLoadData from '@/Hooks/LoadData';
import DataContext from '@/context/DataContext'
import TopProducts from './TopProducts';
import ImageProducts from './ImageProducts';


const Content = () => {

    const [dogHotProducts, setDogHotProducts] = useState(null)
    const [catHotProducts, setCatHotProducts] = useState(null)
    const { allProductRating, loadRating } = useLoadData()
    const { allDogProducts, allCatProducts, setChoiceToView } = useContext(DataContext)

    useEffect(() => {
        loadRating(); // Зареждаме данните
    }, []);

    useEffect(() => {
        const highRating = allProductRating.filter((current) => Number(current[1].Averral) > 4.7)

        const curNames = highRating.map(t => (
            [t[0].concat(), t[1].Averral]
        ))

        // връща филтрирани резултати. Проверява в продуктите дали някое от имената в curNames съвпада с имената на продуктите
        // ако съвпада го добавя в нов масив като добавям към обекта текущия му рейтинг
        const filteredResult = (product) => {
            return product.map(item => {
                // Филтрираме само тези `types`, които имат съвпадение в `curNames`
                const filteredTypes = item.types
                    .map(typeObj => {
                        const match = curNames.find(([name]) =>
                            name.trim().toLowerCase() === typeObj.name.trim().toLowerCase()
                        );
                        return match ? { ...typeObj, rating: match[1] } : null;
                    })
                    .filter(Boolean); // Премахваме `null` стойностите
                // Ако няма съвпадащи `types`, не включваме този продукт
                return filteredTypes.length > 0 ? { ...item, types: filteredTypes } : null;
            }).filter(Boolean); // Премахваме `null` продуктите без съвпадения
        };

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
                    <Link to='/WOLF OF WILDERNESS'> read more...</Link>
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
                    <Link to='/ROYAL CANIN'> read more...</Link>
                </p>
                <hr />
                <p><b>Purina</b> – High-quality cat food developed with veterinarians and nutritionists to support a cat’s overall health.
                    <Link to='/WOLF OF WILDERNESS'> read more...</Link>
                </p>
            </article>
        </section>
    );
}

export default Content;
