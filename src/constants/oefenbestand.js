import {inventory} from "./inventory.js";

function showOutcomeInConsole() {
    const tvType = inventory.map((tvTypes) => tvTypes.type);
    console.log(tvType);

    const soldOutTv = inventory.filter((soldOut) => {
    if (soldOut.originalStock === soldOut.sold) {
        return true
    } else {
        return false
    }
    })
    console.log(soldOutTv);

    const findSmart = inventory.find((tvFinder) => {
        if (tvFinder.type === "NH3216SMART") {
            return true
        } else {
            return false
        }
    })
    console.log(findSmart);

    const tvSportSupport = inventory.map(tvSport => {
        return {
            ...tvSport,
            suitableForSports: tvSport.refreshRate >= 100
        };
    });

    console.log(tvSportSupport);

    const sizeFinder = inventory.filter(findSize => findSize.availableSizes.some(size => size >= 65));
    const filterSizes = sizeFinder.map(size => {
        return {...size,
        availableSizes: size.availableSizes.filter(size => size >= 65)}
    })
    const foundSizes = filterSizes.map(size => {
        return `${size.brand} ${size.type} - ${size.name} [${size.availableSizes.join(", ")}]`;
    });
    console.log(foundSizes);

    // de verkorte versie van 1 keten.

    // const foundSizes = inventory
    //     .filter(tv => tv.availableSizes.some(size => size >= 65))
    //     .map(tv => ({
    //         ...tv,
    //         availableSizes: tv.availableSizes.filter(size => size >= 65)
    //     }))
    //     .map(tv => `${tv.brand} ${tv.type} - ${tv.name} [${tv.availableSizes.join(", ")}]`);
    //
    // console.log(foundSizes);


}

export default showOutcomeInConsole;