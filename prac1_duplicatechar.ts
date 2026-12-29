//
let str: string = "programming";
let charCount: { [key: string]: number } = {};
for (let char of str) {
    charCount[char] = (charCount[char] || 0) + 1;
}
for (let char in charCount) {
    if ((charCount[char] ?? 0) > 1) {
        console.log(char);
    }
}


