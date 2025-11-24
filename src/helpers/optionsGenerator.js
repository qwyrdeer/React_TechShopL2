import checkIcon from "../assets/check.png";
import minusIcon from "../assets/minus.png";

function optionFormatter(tvOptions) {
    // Return een array van objecten met icon en naam
    tvOptions.forEach(option => {
        if (option.applicable === true) {
            return {
                name: option.name,
                icon: checkIcon
            };
        } else {
            return {
                name: option.name,
                icon: minusIcon
            };
        }
    });
}

export default optionFormatter;