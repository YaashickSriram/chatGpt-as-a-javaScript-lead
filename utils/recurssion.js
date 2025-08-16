export function recurFact(num){
    if(num < 1) return 1
     return num * recurFact(num-1)
}

export function recurFib(num){
    if(num < 2) return num
     return recurFib(num-1) + recurFib(num-2)
}

// export function flattenNestedArray(arr){
// let flattendArray = arr.flat(2)
// return flattendArray
// }

export function flattenNestedArray(array) {
  // Check if the input is an array. If not, return an empty array.
  if (!Array.isArray(array)) {
    return [];
  }

  let flatArray = [];

  // Iterate over each element of the input array.
  for (let i = 0; i < array.length; i++) {
    const element = array[i];

    // Check if the element is an array. This is the recursive step.
    if (Array.isArray(element)) {
      // Recursively call the function on the nested array and concatenate the result.
      flatArray = flatArray.concat(flattenNestedArray(element));
    } else {
      // If the element is not an array, push it directly to the result array.
      flatArray.push(element);
    }
  }

  return flatArray;
}
