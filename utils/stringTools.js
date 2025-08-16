let string_to_transform;

export function stringTranformer(string_to_transform){

// Reverse the string and convert it into uppercase
string_to_transform = "stringFile"
let rev = string_to_transform.split('').reverse().join('')
let caps = rev.toUpperCase()
console.log(`The string ${string_to_transform} is reversed : ${caps}`)

//Check for vowels
let string = "String"
let count = 0;
let vowels = 'aeiou'

for(let vow of vowels){
string.includes(vow) ? count++ : null
}
console.log(`The string contains ${count} number(s) of vowel(s)`)
}