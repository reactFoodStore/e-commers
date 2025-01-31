import { bosch } from "./BOSCH/bosch"
import { eukanuba } from "./EUCANUBA/eukanuba"


const products = [
    {
        name: "BOSCH",
        types: bosch

    },
    {
        name: "EUCANUBA",
        types: eukanuba
    },
    {
        name: "ROYAL CANIN",
        types: [1, 2, 3, 4, 5]
    },
    {
        name: "WOLF OF WILDERNESS",
        types: [1, 2, 3, 4, 5]
    }
]

export default products