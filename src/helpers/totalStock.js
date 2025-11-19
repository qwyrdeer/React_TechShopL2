import {inventory} from "../constants/inventory.js";

function tvStock() {
    let sumStock = 0;
    for (let i = 0; i < inventory.length; i++) {
        sumStock += inventory[i].originalStock;
    }
    // sumStock +- bestSellingTv.originalStock
    return sumStock;
}

export default tvStock;
