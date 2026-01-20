function analyzeArray(arr) {
    return {
        average: arr.reduce((curr, prev) => curr + prev, 0) / arr.length,
        min: Math.min(...arr),
        max: Math.max(...arr),
        length: arr.length,
    };
}

module.exports = analyzeArray;