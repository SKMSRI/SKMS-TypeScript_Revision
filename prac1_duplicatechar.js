"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//
let str = "programming";
let charCount = {};
for (let char of str) {
    charCount[char] = (charCount[char] || 0) + 1;
}
for (let char in charCount) {
    if ((charCount[char] ?? 0) > 1) {
        console.log(char);
    }
}
//# sourceMappingURL=prac1_duplicatechar.js.map