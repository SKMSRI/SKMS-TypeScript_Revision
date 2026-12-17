/*never is a TypeScript type used when a function never returns normally, such as when it throws an error or runs
 indefinitely.*/

 function throwError(message: string): never {
    throw new Error(message);
}

throwError("Something went wrong");

