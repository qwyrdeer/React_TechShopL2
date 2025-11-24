
function sizeFormatter(sizeFormat) {
    const sizes = sizeFormat.availableSizes;
    const sizeString = sizes.map(inch =>{
        const cm = Math.round(inch * 2.54);
        return `${inch} inch (${cm} cm)`;
    });
    return sizeString.join(" | ");
}

export default sizeFormatter;