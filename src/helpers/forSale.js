import soldTV from "./soldAmount.js";
import tvStock from "./totalStock.js";


function tvForSale() {
    let forSale = tvStock() - soldTV();
    return forSale;
}

export default tvForSale;