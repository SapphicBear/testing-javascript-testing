const stringFunctions = require("./../functions/stringManip");

test("Prints out capitalized first letter of a string", () => {
    expect(stringFunctions.capitalize("string")).toBe("String");
});
test("Reverses given string", () => {
    expect(stringFunctions.reverseString("String")).toBe("gnirtS");
});