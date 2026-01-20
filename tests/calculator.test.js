const calculator = require("./../functions/calculator");

test("12 + 1 equals 13", () => {
    expect(calculator.add(12, 1)).toBe(13);
});
test("33 - 11 equals 22", () => {
    expect(calculator.subtract(33, 11)).toBe(22);
});
test("144 / 12 equals 12", () => {
    expect(calculator.divide(144, 12)).toBe(12);
});
test("1 divided by 0 is infinity", () => {
    expect(calculator.divide(1, 0)).toBe(Infinity);
})
test("5 * 5 is 25", () => {
    expect(calculator.multiply(5, 5)).toBe(25);
});