const caesarCipher = {
    ALPHABET: "abcdefghijklmnopqrstuvwxyz".split(""),
    cipher(string, shiftFactor) {
        let letters = string.split("");
        for (let i = 0; i < letters.length; i++) {
            for (let j = 0; j < this.ALPHABET.length; j++) {
                if (letters[i] == this.ALPHABET[j]) {
                    letters[i] = this.ALPHABET[(j + this.ALPHABET.length + shiftFactor) % this.ALPHABET.length];
                    break;
                } if (letters[i] == letters[i].toUpperCase() && letters[i].toUpperCase() == this.ALPHABET[j].toUpperCase()) {
                    letters[i] = this.ALPHABET[(j + this.ALPHABET.length + shiftFactor) % this.ALPHABET.length].toUpperCase();
                    break;
                }
            }
        }
        return letters.join("");
    }        
};

module.exports = caesarCipher;