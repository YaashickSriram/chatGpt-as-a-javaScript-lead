// let object = {
// name: "Alice",
// age: 28,
// isStudent: false,
// address: { // This is the first level of nesting
// street: "123 Main St",
// city: "New York",
// zipCode: "10001",
// coordinates: { // This is the second level of nesting
// latitude: 40.7128,
// longitude: -74.0060
// }
// },
// }

export function deepCloneObj(obj){
    let clonedObj = {}
    clonedObj = Object.assign(obj)
    return clonedObj
    }

export function flattenNestedObject(obj, prefix = '', flattenObject = {}){
    for(let key in obj){
        let newKey = prefix === '' ? key : prefix + "." + key;
        if(typeof obj[key] === 'object' && obj[key] !== null && !Array.isArray(obj[key])){ // Added obj[key] !== null check
            flattenNestedObject(obj[key], newKey, flattenObject);
        }
        else{
           flattenObject[newKey] = obj[key]; // Corrected typo here
        }
    }
    return flattenObject;
}

export function objDeepKeys(obj, prefix = '') {
  let keys = [];
  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      const currentKey = prefix ? `${prefix}.${key}` : key;
      const value = obj[key];

      // Check if the value is a nested object
      if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
        // If it's an object, recursively call the function and concatenate the results
        keys = keys.concat(objDeepKeys(value, currentKey));
      } else {
        // If it's a primitive value, push the full path to the keys array
        keys.push(currentKey);
      }
    }
  }
  return keys;
}