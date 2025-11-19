import {inventory} from "../constants/inventory.js";

function soldTV() {
    let sumSold = 0;
    for (let i = 0; i < inventory.length; i++) {
        sumSold += inventory[i].sold;
    }
    // sumSold +- bestSellingTv.Sold
    return sumSold;
    }

export default soldTV;

