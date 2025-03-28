import { Popover } from 'antd';
import { useState, useEffect, useContext } from "react";
import DataContext from "@/context/DataContext";
import { Link } from "react-router-dom";

const SearchBar = ({ closeMenu }) => {
    const [currentSearch, setCurrentSearch] = useState('');
    const [searchResultCat, setSearchResultCat] = useState([]);
    const [searchResultDog, setSearchResultDog] = useState([]);
    const [open, setOpen] = useState(false);
    const { allCatProducts, allDogProducts, setChoiceToView } = useContext(DataContext);

    useEffect(() => {
        if (!currentSearch.trim()) {
            setSearchResultCat([]);
            setSearchResultDog([]);
            setCurrentSearch('')
            return;
        }

        const searchTerm = currentSearch.toLowerCase();

        setSearchResultCat(
            allCatProducts.flatMap(brand =>
                brand.types
                    .filter(product => product.name.toLowerCase().includes(searchTerm))
                    .map(product => ({
                        ...product,  // запазваме оригиналния продукт
                        brandName: brand.name // добавяме информация за бранда
                    }))
            )
        );

        setSearchResultDog(
            allDogProducts.flatMap(brand =>
                brand.types
                    .filter(product => product.name.toLowerCase().includes(searchTerm))
                    .map(product => ({
                        ...product,  // запазваме оригиналния продукт
                        brandName: brand.name // добавяме информация за бранда
                    }))
            )
        );

        setOpen(true);

    }, [currentSearch]);

    const handleClick = (choice) => {
        setChoiceToView(choice);

        setTimeout(() => {
            setSearchResultCat([]);
            setSearchResultDog([]);
            closeMenu();
        }, 100)
    }

    const content = (
        <div className="custom-popover">
            {searchResultCat.length > 0 && (
                <ul>
                    <b>Found in Cat products:({searchResultCat.length})</b>
                    {searchResultCat.map((product, i) => (
                        <Link
                            key={i}
                            to={`/${product.brandName}/${product.id}`}
                            onClick={() => handleClick('cat')}
                        >
                            <li >
                                {product.name}
                            </li>
                        </Link>
                    ))}
                </ul>
            )}

            {searchResultDog.length > 0 && (
                <ul>
                    <b>Found in Dog products:({searchResultDog.length})</b>
                    {searchResultDog.map((product, i) => (
                        <Link
                            key={i}
                            to={`/${product.brandName}/${product.id}`}
                            onClick={() => handleClick('dog')}
                        >
                            <li >
                                {product.name}
                            </li>
                        </Link>
                    ))}
                </ul>
            )}

            <p>
                {currentSearch === ''
                    ? 'Type to search'
                    : (searchResultCat.length === 0 && searchResultDog.length === 0 && "No result found")
                }
            </p>
        </div>
    );



    const handleOpenChange = (e) => {
        setTimeout(() => {
            setOpen(false)
            setCurrentSearch('')
        }, 180)
    };

    return (

        <Popover
            content={content}
            trigger='click'
            placement="bottomLeft"
            open={open}
        >
            <input
                type="search"
                name='search'
                id='search-bar'
                placeholder="Search"
                className="search-bar"
                value={currentSearch}
                onChange={(e) => setCurrentSearch(e.target.value)}
                onBlur={handleOpenChange}
            />
        </Popover>

    );
};

export default SearchBar;

