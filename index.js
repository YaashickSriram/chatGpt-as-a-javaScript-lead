import { stringTranformer } from "./utils/stringTools.js";
import { arrayAnalyzer } from "./utils/arrayTools.js";
import {duplicates} from "./utils/arrayTools.js";
import { occurences } from "./utils/arrayTools.js";
import { deepCloneObj, flattenNestedObject, objDeepKeys } from "./utils/objectTools.js";
import { flattenNestedArray, recurFact, recurFib } from "./utils/recurssion.js";

let object = {
name: "Alice",
age: 28,
isStudent: false,
address: {
street: "123 Main St",
city: "New York",
zipCode: "10001",
coordinates: {
latitude: 40.7128,
longitude: -74.0060
}
},
}

stringTranformer()
arrayAnalyzer()
duplicates()
console.log(`deepCloneObj(object)`)
console.log(flattenNestedObject(object)) // Corrected line
console.log(occurences())
console.log(recurFact(5))
console.log(recurFact(6))
console.log(recurFib(6))
console.log(flattenNestedArray([1,2,3,[4,5,[6,7]]]))
console.log(objDeepKeys(object))