const caesarCipher = require("./../functions/caesarCipher");

test("xyz with a shift factor of 3 is abc", () => {
    expect(caesarCipher.cipher("xyz", 3)).toBe("abc");
});
test("XyZ with a shift factor of 4 is BcD", () => {
    expect(caesarCipher.cipher("XyZ", 4)).toBe("BcD");
});

test("Punctuation should remain unchanged", () => {
    expect(caesarCipher.cipher("Hello, World!", 3)).toBe("Khoor, Zruog!");
});
