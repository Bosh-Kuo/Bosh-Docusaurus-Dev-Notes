---
title: "A Practical Reference for JavaScript Array Methods"
sidebar_label: "Arrays"
description: A practical reference for JavaScript array methods, with explanations and examples of sorting, filtering, mapping, iteration, and other common operations for new and experienced developers.
last_update:
  date: 2023-05-21
keywords:
  - Javascript
  - Array
tags:
  - Javascript
---

:::note
Arrays are one of JavaScript's most frequently used data structures. These notes collect common array methods for a quick lookup whenever I forget the syntax.
:::


## **Adding and Removing Elements** {#新增與移除方法}

### **`push()` - Add one or more elements to the end and return the new length** {#push---在陣列末端添加一個或多個元素並返回陣列的新長度}

- Example:

```jsx
const animals = ['pigs', 'goats', 'sheep'];
const count = animals.push('cows');
console.log(count);
// Expected output: 4
console.log(animals);
// Expected output: Array ["pigs", "goats", "sheep", "cows"]
```

- Syntax:

```jsx
arr.push(element1[, ...[, elementN]])
```

- Returns the new `length` of the object on which the method was called.

### **`pop()` - Remove and return the last element** {#pop---從陣列末端移除最後一個元素並返回該元素的值}

- Example:

```jsx
const animals = ['pigs', 'goats', 'sheep', 'cows'];
const lastAnimal = animals.pop();
console.log(lastAnimal);
// Expected output: "cows"
console.log(animals);
// Expected output: Array ["pigs", "goats", "sheep"]
```

- Syntax:

```jsx
arr.pop()
```

- Returns the removed element, or undefined if the array is empty.

### **`shift()` - Remove and return the first element** {#shift---從陣列開頭移除第一個元素並返回該元素的值}

- Example:

```jsx
const animals = ['pigs', 'goats', 'sheep'];
const firstAnimal = animals.shift();
console.log(firstAnimal);
// Expected output: "pigs"
console.log(animals);
// Expected output: Array ["goats", "sheep"]
```

- Syntax:

```jsx
arr.shift()
```

- Returns the removed element, or undefined if the array is empty.

### **`unshift()` - Add one or more elements at the beginning and return the new length** {#unshift---在陣列開頭添加一個或多個元素並返回陣列的新長度}

- Example:

```jsx
const animals = ['pigs', 'goats', 'sheep'];
const count = animals.unshift('cows');
console.log(count);
// Expected output: 4
console.log(animals);
// Expected output: Array ["cows", "pigs", "goats", "sheep"]
```

- Syntax:

```jsx
arr.unshift(element1[, ...[, elementN]])
```

- Returns the array's new `length`.

### **`splice()` - Insert or remove elements at a specified position and return the removed elements** {#splice---在指定位置插入或移除元素並返回被移除的元素}

- Example:

```jsx
const months = ['January', 'February', 'March', 'April', 'May'];
const removedMonths = months.splice(2, 2, 'June', 'July');
console.log(removedMonths);
// Expected output: Array ["March", "April"]
console.log(months);
// Expected output: Array ["January", "February", "June", "July", "May"]
```

- Syntax:

```jsx
array.splice(start[, deleteCount[, item1[, item2[, ...]]]])
```

- Returns an array of removed elements, or an empty array if none were removed.


<br/>


## **Access Methods** {#存取方法}

### **`indexOf()` - Return the first index of an element, or -1 if it is absent** {#indexof---回傳指定元素在陣列中第一個出現的索引若不存在則回傳--1}

- Example:

```jsx
const fruits = ['apple', 'banana', 'orange', 'apple'];
console.log(fruits.indexOf('apple'));
// Expected output: 0
console.log(fruits.indexOf('grape'));
// Expected output: -1
```

- Syntax:

```jsx
arr.indexOf(searchElement[, fromIndex])
```

- Returns the element's index, or -1 if it is absent.

### **`slice()` - Return a new array containing a specified range** {#slice---回傳指定範圍的陣列元素組成的新陣列}

- Example:

```jsx
const fruits = ['apple', 'banana', 'orange', 'grape', 'kiwi'];
const slicedFruits = fruits.slice(1, 4);
console.log(slicedFruits);
// Expected output: Array ["banana", "orange", "grape"]
console.log(fruits);
// Expected output: Array ["apple", "banana", "orange", "grape", "kiwi"]
```

- Syntax:

```jsx
arr.slice([begin[, end]])
```

- Returns a new array containing the extracted elements.


<br/>


## **Traversal and Iteration** {#遍歷與迭代方法}

### **`forEach()` - Iterate over the array and perform an operation** {#foreach---迭代陣列並執行指定操作}

- Example:

```jsx
const numbers = [1, 2, 3, 4, 5];
numbers.forEach((number) => {
  console.log(number * 2);
});
// Expected output:
// 2
// 4
// 6
// 8
// 10
```

- Syntax:

```jsx
arr.forEach(function callback(currentValue[, index[, array]]) {
    //your iterator
}[, thisArg]);
```

- Returns undefined. `forEach()` calls the callback for each present element and creates no new array.


<br/>


## **Search Methods** {#搜尋方法}

### **`filter()` - Return a new array of elements that satisfy a condition** {#filter---回傳符合條件的元素組成的新陣列}

- Example:

```jsx
const numbers = [1, 2, 3, 4, 5];
const evenNumbers = numbers.filter((number) => {
  return number % 2 === 0;
});
console.log(evenNumbers);
// Expected output: Array [2, 4]
```

- Syntax:

```jsx
var newArray = arr.filter(callback(element[, index[, array]])[, thisArg])
```

- Returns a new array containing the elements that satisfy the condition.

### **`find()` - Return the first element that satisfies a condition** {#find---回傳第一個符合條件的元素}

- Example:

```jsx
const fruits = ['apple', 'banana', 'orange'];
const foundFruit = fruits.find((fruit) => {
  return fruit === 'banana';
});
console.log(foundFruit);
// Expected output: "banana"
```

- Syntax:

```jsx
arr.find(callback[, thisArg])
```

- Returns the first matching element, or undefined if none is found.

### **`findLast()` - Return the last element that satisfies a condition** {#findlast---回傳最後一個符合條件的元素}

- Example:

```jsx
const numbers = [1, 2, 3, 4, 5];
const lastEvenNumber = numbers.findLast((number) => {
  return number % 2 === 0;
});
console.log(lastEvenNumber);
// Expected output: 4
```

- Syntax:

```jsx
arr.findLast(callback(element[, index[, array]])[, thisArg])
```

- Returns the last matching element, or undefined if none is found.

### **`findIndex()` - Return the index of the first matching element** {#findindex---回傳第一個符合條件的元素索引}

- Example:

```jsx
const numbers = [1, 2, 3, 4, 5];
const evenIndex = numbers.findIndex((number) => {
  return number % 2 === 0;
});
console.log(evenIndex);
// Expected output: 1
```

- Syntax:

```jsx
arr.findLast(callback(element[, index[, array]])[, thisArg])
```

- Returns the first matching element's index, or -1 if none is found.

### **`findLastIndex()` - Return the index of the last matching element** {#findlastindex---回傳最後一個符合條件的元素索引}

- Example:

```jsx
const numbers = [1, 2, 3, 4, 5];
const lastEvenIndex = numbers.findLastIndex((number) => {
  return number % 2 === 0;
});
console.log(lastEvenIndex);
// Expected output: 3
```

- Syntax:

```jsx
arr.findLastIndex(callback(element[, index[, array]])[, thisArg])
```

- Returns the last matching element's index, or -1 if none is found.

### **`includes()` - Check whether the array contains an element and return a Boolean** {#includes---判斷陣列是否包含指定元素回傳布林值}

- Example:

```jsx
const fruits = ['apple', 'banana', 'orange'];
const hasBanana = fruits.includes('banana');
console.log(hasBanana);
// Expected output: true
```

- Syntax:

```jsx
arr.includes(searchElement[, fromIndex])
```

- Returns true if the array contains the element, or false otherwise.

### **`every()` - Check whether every element satisfies a condition** {#every---判斷陣列中所有元素是否符合條件回傳布林值}

- Example:

```jsx
const numbers = [1, 2, 3, 4, 5];
const allEven = numbers.every((number) => {
  return number % 2 === 0;
});
console.log(allEven);
// Expected output: false
```

- Syntax:

```jsx
arr.every(callback(element[, index[, array]])[, thisArg])
```

- Returns true if every element satisfies the condition, or false otherwise.

### **`some()` - Check whether any element satisfies a condition** {#some---判斷陣列中是否存在符合條件的元素回傳布林值}

- Example:

```jsx
const numbers = [1, 2, 3, 4, 5];
const hasEven = numbers.some((number) => {
  return number % 2 === 0;
});
console.log(hasEven);
// Expected output: true
```

- Syntax:

```jsx
arr.some(callback(element[, index[, array]])[, thisArg])
```

- Returns true if at least one element satisfies the condition, or false otherwise.


<br/>


## **Sorting and Reversing** {#排序與反轉方法}

### **`sort()` - Sort the array's elements** {#sort---對陣列元素進行排序}

- Example:

```jsx
const fruits = ['apple', 'banana', 'orange', 'grape'];
fruits.sort();
console.log(fruits);
// Expected output: ["apple", "banana", "grape", "orange"]
```

- Syntax:

```jsx
arr.sort([compareFunction])
```

- Returns the array after sorting it in place.

### **`reverse()` - Reverse the order of the elements** {#reverse---反轉陣列元素的順序}

- Example:

```jsx
const numbers = [1, 2, 3, 4, 5];
numbers.reverse();
console.log(numbers);
// Expected output: [5, 4, 3, 2, 1]
```

- Syntax:

```jsx
arr.reverse()
```

- Reverses the array in place and returns it.


<br/>


## **Transformation Methods** {#轉換方法}

### **`join()` - Join the elements into a string** {#join---將陣列元素連接為字串}

- Example:

```jsx
const fruits = ['apple', 'banana', 'orange'];
const joinedString = fruits.join(', ');
console.log(joinedString);
// Expected output: "apple, banana, orange"
```

- Syntax:

```jsx
arr.join(separator)
```

- Returns a string combining all the elements. If `arr.length` is `0`, returns an empty string.

### **`map()` - Transform each element with a function** {#map---透過指定的函式對陣列的每個元素進行轉換}

- Example:

```jsx
const numbers = [1, 2, 3, 4, 5];
const doubledNumbers = numbers.map(num => num * 2);
console.log(doubledNumbers);
// Expected output: [2, 4, 6, 8, 10]
```

- Syntax:

```jsx
arr.map(callback(element[, index[, array]])[, thisArg])
```

- Returns a new array containing the callback's result for each element.

### **`with()` - Replace the element at an index and return a new array** {#with---修改指定索引值並返回新陣列}

- Example:

```jsx
const arr = [1, 2, 3, 4, 5];
console.log(arr.with(2, 6)); // [1, 2, 6, 4, 5]
console.log(arr); // [1, 2, 3, 4, 5]
```

- Syntax:

```jsx
array.with(index, value)
```

- Returns a new array with the element at `index` replaced by `value`.

### **`toString()` - Convert the array to a string** {#tostring---將陣列轉換為字串}

- Example:

```jsx
const fruits = ['apple', 'banana', 'orange'];
const fruitsString = fruits.toString();
console.log(fruitsString);
// Expected output: "apple,banana,orange"
```

- Syntax:

```jsx
arr.toString()
```

- Returns a string representing the array and its elements.

### **`concat()` - Combine multiple arrays into one** {#concat---合併多個陣列為一個陣列}

- Example:

```jsx
const fruits = ['apple', 'banana'];
const moreFruits = ['orange', 'grape'];
const allFruits = fruits.concat(moreFruits);
console.log(allFruits);
// Expected output: ["apple", "banana", "orange", "grape"]
```

- Syntax:

```jsx
arr.concat(value1[, value2[, ...[, valueN]]])
```

- Returns a new combined array.

### **`flat()` - Recursively flatten nested arrays to a specified depth into a new array** {#flat---以遞迴方式將特定深度的子陣列展平成為一新的陣列}

- Example:

```jsx
var arr1 = [1, 2, [3, 4]];
arr1.flat();
// [1, 2, 3, 4]

var arr2 = [1, 2, [3, 4, [5, 6]]];
arr2.flat();
// [1, 2, 3, 4, [5, 6]]

var arr3 = [1, 2, [3, 4, [5, 6]]];
arr3.flat(2);
// [1, 2, 3, 4, 5, 6]

var arr4 = [1, 2, , 4, 5];
arr4.flat();
// [1, 2, 4, 5]
```

- Syntax:

```jsx
var newArray = arr.flat([depth]);
```

- Returns a new array formed by concatenating the original array's nested arrays.

### **`flatMap()` - Map each element, then flatten the results one level into a new array** {#flatmap---對陣列的每個元素執行映射然後將結果展平成一個新陣列}

- Example:

```jsx
const numbers = [1, 2, 3, 4, 5];
const squaredAndDoubledNumbers = numbers.flatMap(num => [num ** 2, num * 2]);
console.log(squaredAndDoubledNumbers);
// Expected output: [1, 2, 4, 4, 9, 6, 16, 8, 25, 10]
```

- Syntax:

```jsx
arr.flatMap(callback(element[, index[, array]])[, thisArg])
```

- Returns a new flattened array.

### **`from()` - Convert an array-like or iterable object to an array** {#from---將類陣列或可迭代物件轉換為陣列}

- Example:

```jsx
const string = 'hello';
const stringArray = Array.from(string);
console.log(stringArray);
// Expected output: ["h", "e", "l", "l", "o"]
```

- Syntax:

```jsx
Array.from(arrayLike[, mapFn[, thisArg]])
```

- Returns the new array after conversion.

### **`of()` - Create an array from the supplied arguments** {#of---根據提供的引數創建一個新陣列}

- Example:

```jsx
const numbersArray = Array.of(1, 2, 3, 4, 5);
console.log(numbersArray);
// Expected output: [1, 2, 3, 4, 5]
```

- Syntax:

```jsx
Array.of(element0, element1, /* … ,*/ elementN)
```

- Returns a new array containing the arguments.


<br/>


## **Array Iterator Methods** {#陣列迭代器方法}

### **`entries()` - Return an iterator over indices and elements** {#entries---回傳一個陣列迭代器包含索引與元素}

- Example:

```jsx
const array = ['a', 'b', 'c'];
const iterator = array.entries();

for (const [index, value] of iterator) {
  console.log(index, value);
}
// Expected output: 0 a
//          1 b
//          2 c
```

- Syntax:

```jsx
array.entries()
```

- Returns a new array iterator over index/value pairs.

### **`keys()` - Return an iterator over indices** {#keys---回傳一個陣列迭代器包含索引}

- Example:

```jsx
const array = ['a', 'b', 'c'];
const iterator = array.keys();

for (const index of iterator) {
  console.log(index);
}
// Expected output: 0
//          1
//          2
```

- Syntax:

```jsx
array.keys()
```

- Returns a new array iterator over the array's indices.

### **`values()` - Return an iterator over elements** {#values---回傳一個陣列迭代器包含元素}

- Example:

```jsx
const array = ['a', 'b', 'c'];
const iterator = array.values();

for (const value of iterator) {
  console.log(value);
}
// Expected output: 'a'
//          'b'
//          'c'
```

- Syntax:

```jsx
array.values()
```

- Returns a new array iterator over the array's values.


<br/>


## **Other Useful Methods** {#其他常用方法}

### **`fill()` - Fill positions in an index range with a specified value** {#fill---將陣列中索引的第一個到最後一個的每個位置填入指定值}

- Example:

```jsx
const array = [1, 2, 3, 4, 5];
array.fill(0, 2, 4);
console.log(array);
// Expected output: [1, 2, 0, 0, 5]
```

- Syntax:

```jsx
array.fill(value, start, end)
```

- Returns the modified array.

### **`reduce()` - Accumulate a result over the elements** {#reduce---對陣列元素進行累加計算}

- Example:

```jsx
const array = [1, 2, 3, 4, 5];
const sum = array.reduce((accumulator, currentValue) => accumulator + currentValue, 0);
console.log(sum);
// Expected output: 15
```

- Syntax:

```jsx
array.reduce(callback, initialValue)
```

- Returns the final accumulated value. If the array is empty and you supply an initial value, it returns that value.

### **`reduceRight()` - Accumulate a result from right to left** {#reduceright---從右至左對陣列元素進行累加計算}

- Example:

```jsx
const array = ['a', 'b', 'c'];
const concatenatedString = array.reduceRight((accumulator, currentValue) => accumulator + currentValue);
console.log(concatenatedString);
// Expected output: 'cba'
```

- Syntax:

```jsx
array.reduceRight(callback, initialValue)
```

- Returns the final accumulated value. If the array is empty and you supply an initial value, it returns that value.


<br/>


## **Reference** {#reference}
- **[Array methods](https://javascript.info/array-methods#most-methods-support-thisarg) (@JAVASCRIPT.INFO)**
- **[Array Extensions](https://es6.ruanyifeng.com/#docs/array) (@Introduction to ECMAScript 6)**