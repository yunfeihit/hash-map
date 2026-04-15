import { HashMap } from "./hash-map.js";

const testHashMap = new HashMap();

testHashMap.set('apple', 'red')
testHashMap.set('banana', 'yellow')
testHashMap.set('carrot', 'orange')
testHashMap.set('dog', 'brown')
testHashMap.set('elephant', 'gray')

console.log(testHashMap.keys())