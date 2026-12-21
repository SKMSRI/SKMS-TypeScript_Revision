//using map to find first non-repeated character in a string


function firstNonRepeatedChar(str: string): string | null {
    let charCount = new Map<string, number>();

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
