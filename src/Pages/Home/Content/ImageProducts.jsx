import { Link } from 'react-router-dom';
import logoRoyal from "@/assets/Logo's/royalCanin.webp"
import logoBosh from "@/assets/Logo's/Bosch.webp"
import logoEukanuba from "@/assets/Logo's/eukanuba.webp"
import logoPurina from "@/assets/Logo's/purina.webp"
import logoWolf from "@/assets/Logo's/wolf.webp"
import logoIams from "@/assets/Logo's/iams-logo.webp"

const ImageProducts = ({ setChoiceToView }) => {
    return (

        <div className='image-products'>
            <section className='dog-links-container'>
                <div className="dog-links" onClick={() => setChoiceToView('dog')}>

                    <Link to='/BOSCH' ><img src={logoBosh} alt="brand" loading='lazy' /></Link>
                    <Link to='/EUCANUBA'> <img src={logoEukanuba} alt="brand" loading='lazy' /></Link>
                    <Link to='/ROYAL CANIN'><img src={logoRoyal} alt="brand" loading='lazy' /></Link>
                    <Link to='/WOLF OF WILDERNESS'> <img src={logoWolf} alt="brand" loading='lazy' /></Link>

                </div>
            </section>

            <section className="cat-links-container" onClick={() => setChoiceToView('cat')} >
                <div className="cat-links">
                    
                    <Link to='/ROYAL CANIN'> <img src={logoRoyal} alt="brand" loading='lazy' /></Link>
                    <Link to='/IAMS'><img src={logoIams} alt="brand" loading='lazy' /></Link>
                    <Link to='/EUCANUBA'> <img src={logoEukanuba} alt="brand" loading='lazy' /></Link>
                    <Link to='/PURINA' ><img src={logoPurina} alt="brand" loading='lazy' /></Link>
                </div>
            </section>
        </div>
    )
}

export default ImageProducts
