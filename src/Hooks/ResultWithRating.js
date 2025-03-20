import useLoadData from '@/Hooks/LoadData';
import { useEffect } from 'react';


const useResultWithRating = (num) => {
    const { allProductRating, loadRating } = useLoadData()

    useEffect(() => {
        loadRating();
    }, []);

    const highRating = allProductRating.filter((current) => Number(current[1].Averral) > num)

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

    return {
        filteredResult
    }

}

export default useResultWithRating