import './App.css';
import soldTV from "./helpers/soldAmount.js";
import {inventory} from "./constants/inventory.js"
import tvForSale from "./helpers/forSale.js";
import tvStock from "./helpers/totalStock.js";
import nameFormatter from "./helpers/nameGenerator.js";
import priceFormatter from "./helpers/priceGenerator.js"
import sizeFormatter from "./helpers/sizeGenerator.js";

function App() {
    return (
        <div>
            <div className="layoutInformation">
            <div className="boxBestSelling">
                <section className="contentBestSelling">
                    <h2>Best verkochtte televisie</h2>
                </section>
            </div>
            <div className="dataBoxes">
            <section className="tvSoldClass">
                <h2>Totaal verkocht</h2>
                <p>Verkocht: {soldTV(inventory)}</p>
            </section>
            <section className="tvStockClass">
                <h2>Totale voorraad</h2>
                <p>Totale voorraad: {tvStock(inventory)}</p>
            </section>
            <section className="tvForSaleClass">
                <h2>Totaal in de verkoop</h2>
               <p>Te verkopen: {tvForSale()} </p>
            </section>
            </div>
            </div>

            <section>
                <h2>Opzet format</h2>
                <p>{nameFormatter(inventory[0])}</p>
                <p>{priceFormatter(inventory[0])}</p>
                <p>{sizeFormatter(inventory[0])}</p>
            </section>
        </div>
    )
}

export default App
