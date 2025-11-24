import nameFormatter from "./nameGenerator.js";

function imageFormatter(imageFormat) {
    return {
        src: imageFormat.sourceImg,
        alt: nameFormatter(imageFormat),
    }
    }

export default imageFormatter;