const stringFunctions = {
    capitalize(string) {
        const first = string.at(0);
        if (first == first.toUpperCase()) {
            return string;
        } else {
            return first.toUpperCase() + string.slice(1);
        }
    },
    reverseString(string) {
        return string
                .split("")
                .reverse()
                .join("");
    }
};

module.exports = stringFunctions;