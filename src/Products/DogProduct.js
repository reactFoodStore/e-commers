import { bosch } from "./BOSCH/bosch";
import { eukanuba } from "./EUCANUBA/eukanuba";
import { royalCanin } from "./ROYAL CANIN/royalCanin";
import { wolfOfWilderness } from "./WOLF OF WILDERNESS/wolfOfWilderness";
import logoBosch from "../assets/Logo's/Bosch.webp";
import logoEucanuba from "../assets/Logo's/eukanuba.webp";
import logoRoyal from "../assets/Logo's/royalCanin.webp";
import logoWolf from "../assets/Logo's/wolf.webp"


const DogProducts = [
    {
        name: "BOSCH",
        types: bosch,
        logo: logoBosch

    },
    {
        name: "EUCANUBA",
        types: eukanuba,
        logo: logoEucanuba
        
    },
    {
        name: "ROYAL CANIN",
        types: royalCanin,
        logo: logoRoyal
    },
    {
        name: "WOLF OF WILDERNESS",
        types: wolfOfWilderness,
        logo: logoWolf
    }
]

export default DogProducts