const analyzeArray = require("./../functions/analyzeArray");

test("should return a valid object", () => {
    expect(analyzeArray([90, 100])).toEqual({"average": 95, "length": 2, "max": 100, "min": 90})
});

test("average of 1, 4, 9, 19, 20 is 10.6", () => {
    expect(analyzeArray([1, 4, 9, 19, 20])).toEqual({"average": 10.6, "length": 5, "max": 20, "min": 1})
});