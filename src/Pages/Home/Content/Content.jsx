import { useState, useEffect, useContext } from 'react';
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

            <TopProducts
                title={"Top Dog Products "}
                product={dogHotProducts}
                direction={'left'}
                setChoiceToView={setChoiceToView}
                choice={'dog'}
            />

            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Totam dolore exercitationem iste magni! Delectus harum, asperiores dignissimos et voluptatem commodi optio, nesciunt velit voluptate, quis blanditiis. Error non et corrupti.</p>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Totam dolore exercitationem iste magni! Delectus harum, asperiores dignissimos et voluptatem commodi optio, nesciunt velit voluptate, quis blanditiis. Error non et corrupti.</p>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Totam dolore exercitationem iste magni! Delectus harum, asperiores dignissimos et voluptatem commodi optio, nesciunt velit voluptate, quis blanditiis. Error non et corrupti.</p>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Totam dolore exercitationem iste magni! Delectus harum, asperiores dignissimos et voluptatem commodi optio, nesciunt velit voluptate, quis blanditiis. Error non et corrupti.</p>
           
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Totam dolore exercitationem iste magni! Delectus harum, asperiores dignissimos et voluptatem commodi optio, nesciunt velit voluptate, quis blanditiis. Error non et corrupti.</p>
           
          
           <h2 className='brands-text'>BRANDS</h2>
            <ImageProducts
                allCatProducts={allCatProducts}
                allDogProducts={allDogProducts}
                setChoiceToView={setChoiceToView}
           />
          

            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Totam dolore exercitationem iste magni! Delectus harum, asperiores dignissimos et voluptatem commodi optio, nesciunt velit voluptate, quis blanditiis. Error non et corrupti.</p>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Totam dolore exercitationem iste magni! Delectus harum, asperiores dignissimos et voluptatem commodi optio, nesciunt velit voluptate, quis blanditiis. Error non et corrupti.</p>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Totam dolore exercitationem iste magni! Delectus harum, asperiores dignissimos et voluptatem commodi optio, nesciunt velit voluptate, quis blanditiis. Error non et corrupti.</p>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Totam dolore exercitationem iste magni! Delectus harum, asperiores dignissimos et voluptatem commodi optio, nesciunt velit voluptate, quis blanditiis. Error non et corrupti.</p>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Totam dolore exercitationem iste magni! Delectus harum, asperiores dignissimos et voluptatem commodi optio, nesciunt velit voluptate, quis blanditiis. Error non et corrupti.</p>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Totam dolore exercitationem iste magni! Delectus harum, asperiores dignissimos et voluptatem commodi optio, nesciunt velit voluptate, quis blanditiis. Error non et corrupti.</p>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Totam dolore exercitationem iste magni! Delectus harum, asperiores dignissimos et voluptatem commodi optio, nesciunt velit voluptate, quis blanditiis. Error non et corrupti.</p>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Totam dolore exercitationem iste magni! Delectus harum, asperiores dignissimos et voluptatem commodi optio, nesciunt velit voluptate, quis blanditiis. Error non et corrupti.</p>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Totam dolore exercitationem iste magni! Delectus harum, asperiores dignissimos et voluptatem commodi optio, nesciunt velit voluptate, quis blanditiis. Error non et corrupti.</p>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Totam dolore exercitationem iste magni! Delectus harum, asperiores dignissimos et voluptatem commodi optio, nesciunt velit voluptate, quis blanditiis. Error non et corrupti.</p>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Totam dolore exercitationem iste magni! Delectus harum, asperiores dignissimos et voluptatem commodi optio, nesciunt velit voluptate, quis blanditiis. Error non et corrupti.</p>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Totam dolore exercitationem iste magni! Delectus harum, asperiores dignissimos et voluptatem commodi optio, nesciunt velit voluptate, quis blanditiis. Error non et corrupti.</p>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Totam dolore exercitationem iste magni! Delectus harum, asperiores dignissimos et voluptatem commodi optio, nesciunt velit voluptate, quis blanditiis. Error non et corrupti.</p>

            <hr />

            <TopProducts
                title={"Top Cat Products "}
                product={catHotProducts}
                direction={'right'}
                setChoiceToView={setChoiceToView}
                choice={'cat'}
            />

            <hr />

            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Totam dolore exercitationem iste magni! Delectus harum, asperiores dignissimos et voluptatem commodi optio, nesciunt velit voluptate, quis blanditiis. Error non et corrupti.</p>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Totam dolore exercitationem iste magni! Delectus harum, asperiores dignissimos et voluptatem commodi optio, nesciunt velit voluptate, quis blanditiis. Error non et corrupti.</p>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Totam dolore exercitationem iste magni! Delectus harum, asperiores dignissimos et voluptatem commodi optio, nesciunt velit voluptate, quis blanditiis. Error non et corrupti.</p>
        </section>
    );
}

export default Content;
