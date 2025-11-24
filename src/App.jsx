import './App.css';
import {bestSellingTv, inventory} from "./constants/inventory.js"
import soldTV from "./helpers/soldAmount.js";
import tvForSale from "./helpers/forSale.js";
import tvStock from "./helpers/totalStock.js";
import nameFormatter from "./helpers/nameGenerator.js";
import priceFormatter from "./helpers/priceGenerator.js"
import sizeFormatter from "./helpers/sizeGenerator.js";
import imageFormatter from "./helpers/imageGenerator.js";

// import showOutcomeInConsole from "./constants/oefenbestand.js"

function App() {
    // return showOutcomeInConsole();
    return (
        <div>
            <div className="boxBestSelling">
                <section className="contentBestSelling">
                    <div>
                        <img className="imageSizer" {...imageFormatter(bestSellingTv)}/>
                    </div>
                    <div>
                        <p>{nameFormatter(bestSellingTv)}</p>
                        <p>{priceFormatter(bestSellingTv)}</p>
                        <p>{sizeFormatter(bestSellingTv)}</p>
                    </div>
                </section>
            </div>
            <div className="boxData">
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
            <section className="buttonBox">
                {/*<button type="button" onClick={}>Meest verkocht eerst</button>*/}
                {/*<button type="button" onClick={}>Goedkoopst eerst</button>*/}
                {/*<button type="button" onClick={}>Meest geschikt voor sport eerst</button>*/}
                <button type="button">Meest verkocht eerst</button>
                <button type="button">Goedkoopst eerst</button>
                <button type="button">Meest geschikt voor sport eerst</button>
            </section>
            <h2>Alle Televisies</h2>
            <div className="boxInventoryList">
                {inventory.map((availableTv, index) => (
                    <section key={index} className="contentInventoryList">
                        <div className="imageContainer">
                            <img className="imageSizer" {...imageFormatter(availableTv)} />
                        </div>
                        <div className="tvInfo">
                            <p>{nameFormatter(availableTv)}</p>
                            <p>{priceFormatter(availableTv)}</p>
                            <p>{sizeFormatter(availableTv)}</p>
                        </div>
                    </section>
                ))}
            </div>
        </div>)
}

export default App
