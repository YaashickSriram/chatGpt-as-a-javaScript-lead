let array = [500, 150, 200, 200, 150, 1000, 150]
let lengthArr = array.length
export function arrayAnalyzer(){

    //Maximum Number logic
let minimum_number = array.sort((a,b) => a-b)
console.log(`${minimum_number[0]} is the minimum number`)
// Minimum number logic
let maximum_number = array.sort((a,b) => b-a)
console.log(`${maximum_number[0]} is the maximum number`)
//Average
let summation = array.reduce((accumulator, element) => {
   return accumulator+element
})
console.log(`The average of the given array is `+ (summation/lengthArr))
}
export function duplicates(){
    //Remove duplicates
    let count = 1;
    let set = new Set(array)
    let arr = []
    arr.push(...set)
    console.log(`The unique elements in the array ${array} are ${arr}`)
  
}

export function occurences(){
    let count = 1;
    let retrunObj = {}
    array.forEach((el,index) => {
       if(array.indexOf(el) !== index){
        retrunObj[el]+= 1
       }
       else{
retrunObj[el] = 1
       }
    })
    return `The duplicate counts of the elements in the array are ${retrunObj}`
}