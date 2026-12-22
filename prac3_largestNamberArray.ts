// Step 1: Declare an array of numbers
let numbers: number[] = [10, 25, 5, 40, 15];

// Step 2: Assume the first element is the largest
let largest: number = numbers[0];

// Step 3: Start the loop from index 1
for (let i = 1; i < numbers.length; i++) {

    // Step 4: Check if the current number is greater than largest
    if (numbers[i] > largest) {

        // Step 5: Update largest if a bigger number is found
        largest = numbers[i];
    }
}

// Step 6: Print the largest number
console.log("Largest Number:", largest);