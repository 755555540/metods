"task1"
// function modifyLast(str, n) {
//   if (str.length === 0) return '';
//   const lastChar = str[str.length - 1];
//   return str.slice(0, -1) + lastChar.repeat(n);
// }
// console.log(modifyLast("Hello", 3));        
// console.log(modifyLast("hey", 6));          
// console.log(modifyLast("excuse me what?", 5)); 
"Task2"
// function firstLast(str) {
//   if (str.length === 0) return '';
//   return str[0] + str[str.length - 1];
// }
// console.log(firstLast("ganesh")); 
// console.log(firstLast("shiva"));  
// console.log(firstLast("vishnu")); 
// console.log(firstLast(""));       
"TAsk3"
// function toInt(str) {
//   return parseInt(str, 10);
// }

// function toStr(num) {
//   return num.toString();
// }
// console.log(toInt("77"));   
// console.log(toStr(77));     
// console.log(toStr(532));    
"Task4"
// function isPlural(word) {
//   return word.endsWith("s");
// }
// console.log(isPlural("changes")); 
// console.log(isPlural("change"));  
// console.log(isPlural("dudes"));   
// console.log(isPlural("bus"));     
// console.log(isPlural("apple"));   
"Task5"
function reverseCapitalize(str) {
  return str.split('').reverse().join('').toUpperCase();
}
console.log(reverseCapitalize("abc"));        
console.log(reverseCapitalize("hellothere")); 
console.log(reverseCapitalize("input"));      

