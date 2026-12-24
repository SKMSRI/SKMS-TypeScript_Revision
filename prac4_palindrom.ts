function isPalindrome(str: string): boolean {

    // Reverse the input string
    let reversed = str.split("").reverse().join("");

    // Return comparison result
    return str === reversed;
}



console.log(isPalindrome("madam"));   // true
console.log(isPalindrome("hello"));   // false
console.log(isPalindrome("racecar")); // true
console.log(isPalindrome("level"));   // true


