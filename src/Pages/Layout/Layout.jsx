import { Outlet } from 'react-router-dom';
import Navbar from '../Navbar/Navbar';
import ProductsBrand from '@/Components/Home Components/productsBrand';


function Layout() {
    return (
        <>
            <Navbar />
            <ProductsBrand />
            <Outlet /> {/* Тук ще се зареждат различните страници */}
        </>
    );
}

export default Layout;
