
function sizeFormatter(sizeFormat) {
    const sizes = sizeFormat.availableSizes
    const sizeStrings = sizes.map(inch =>{
        const cm = Math.round(inch * 2.54);
        return `${inch} inch (${cm} cm)`;
    });
    return sizeStrings.join(" | ");
}

export default sizeFormatter;