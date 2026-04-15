import { HashMap } from "../hash-map.js";

//set a example of hash-map
const testHashMap = new HashMap();
testHashMap.set('apple', 'red')
testHashMap.set('banana', 'yellow')
testHashMap.set('carrot', 'orange')
testHashMap.set('dog', 'brown')
testHashMap.set('elephant', 'gray')
testHashMap.set('frog', 'green')
testHashMap.set('grape', 'purple')
testHashMap.set('hat', 'black')
testHashMap.set('ice cream', 'white')
testHashMap.set('jacket', 'blue')
testHashMap.set('kite', 'pink')
testHashMap.set('lion', 'golden')

test('threhold is 0.75', () => {
    expect(12 / testHashMap.capacity).toBe(0.75);
});

test('overwite will not change the size', () => {
    expect(testHashMap.length()).toBe(12);
    testHashMap.set('apple', 'green');
    expect(testHashMap.length()).toBe(12);
})

test('try to exceed the load factor', () => {
    testHashMap.set('moon', 'silver');
    expect(testHashMap.capacity).toBe(32);
    expect(testHashMap.has('apple')).toBe(true);
})

test('overwirte again', () => {
    expect(testHashMap.get('banana')).toBe('yellow');
    testHashMap.set('banana', 'black');
    expect(testHashMap.get('banana')).toBe('black');
    expect(testHashMap.capacity).toBe(32);
})

test('remove form key will work and not shrink the size', () => {
    testHashMap.remove('carrot');
    expect(testHashMap.get('carrot')).toBe(null);
    expect(testHashMap.capacity).toBe(32);
})

test('clear will make the HashMap empty, but capacity still the same', () => {
    testHashMap.clear();
    expect(testHashMap.keys()).toEqual([]);
    expect(testHashMap.capacity).toBe(32);
})