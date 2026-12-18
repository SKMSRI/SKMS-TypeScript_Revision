"use strict";
//using map to find first non-repeated character in a string
Object.defineProperty(exports, "__esModule", { value: true });
function firstNonRepeatedChar(str) {
    let charCount = new Map();
    // Step 1: Count frequency of each character
    for (let char of str) {
        charCount.set(char, (charCount.get(char) || 0) + 1);
    }
    // Step 2: Find first non-repeated character
    for (let char of str) {
        if (charCount.get(char) === 1) {
            return char;
        }
    }
    return null;
}
console.log(firstNonRepeatedChar("swiss"));
//# sourceMappingURL=prac2_NonReptcharc.js.map