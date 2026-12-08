---
title: "只看一次絕對學不會的 JavaScript 原型指南(二)：建構函式與 prototype 屬性"
sidebar_label: "建構函式與 prototype 屬性"
description: "
這篇筆記詳細介紹了 JS 中建構函式與 prototype 的概念及其運作機制，涵蓋了建構函式的定義、原型屬性的預設值和修改方法，以及 instanceof 運算符的應用。通過具體範例和圖示，幫助讀者理解建構函式、物件實例與原型之間的關係，並模擬 new 運算子的內部工作原理，深入解析了 JavaScript 原型鏈的運作模式。"
last_update:
  date: 2024-07-06
keywords:
  - Javascript
  - Prototype
  - __proto__
  - "[[Prototype]]"
  - 原型
  - 原型鏈
  - 建構函式
tags:
  - Javascript
---


## **建構函式的概念與作用**

### **什麼是建構函式(constructor function)？**

在正式介紹 **prototype** 屬性之前，我們需要先認識與 **prototype** 屬性密切相關的**建構函式（constructor function）**，這個詞會在本文中多次出現。

在 JavaScript 中，建構函式是一種特殊的函式，用於創建和初始化物件實例。建構函式的主要功能是設置新物件的初始狀態，將屬性和方法賦值給新物件。此外，建構函式通常以大寫字母開頭，以區分於普通函式。

當使用 `new` 關鍵字來調用函式時，這個函式就被認為是建構函式。以下是建構函式的一般語法：

```jsx
function Person(name, age) {
  this.name = name; // 初始化 name 屬性
  this.age = age; // 初始化 age 屬性
  // 可以執行其他初始化操作
}
```

建構函式與普通函式在語法上非常相似，乍看之下可能會分不清兩者之間具體的區別，以下我整理了它們在用途和調用方式上的一些重要區別：

1. **用途**：
    - **建構函式**：主要用於創建新的物件實例，並初始化該物件的屬性和方法。
    - **普通函式**：執行特定的任務或計算，並返回結果。
2. **調用方式**：
    - **建構函式**：使用 `new` 關鍵字來調用，這會自動創建一個新物件，並將 `this` 綁定到這個新物件上。
    - **普通函式**：直接調用，不使用 `new` 關鍵字，`this` 綁定根據調用環境而定。

以下是兩者的區別範例：

```jsx
// 普通函式
function greet() {
  console.log("Hello!");
}
greet(); // Hello!

// 建構函式
function Person(name, age) {
  this.name = name;
  this.age = age;
}
let john = new Person('John', 30);
console.log(john.name); // John
```

### **建構函式與直接宣告物件的區別**

我在學習**建構函式**時發現一個有趣現象，就是大多數的人平常都不會用建構函式來創建物件，而是用下列這種寫法：

```jsx
const person = {
  name: 'Alice',
  age: 30
};
console.log(person.name); // Alice
```

在知道如何使用**建構函式**建立物件後不免心裡會產生一些疑問：

> 哦？ 原來物件還能這樣定義啊？
哦？ 原來這才是創建物件的正式寫法啊？
難道我一直都寫錯了嗎？
> 

在 JavaScript 中，創建物件的方式有多種，其中最常見的是使用**物件字面量**和**建構函式**。**物件字面量**是一種簡單直觀的創建物件方式。通過直接定義物件的屬性和值，可以快速創建一個新的物件，如上面的範例所示。

這個例子用物件字面量或 `new Object()` 都可以得到相同的屬性。兩種寫法建立的普通物件都繼承自 `Object.prototype`，但字面量本身不會呼叫 `Object` 建構函式。

```jsx
const person = { name: 'Alice', age: 30 };
// 另一種寫法
const anotherPerson = new Object();
anotherPerson.name = 'Alice';
anotherPerson.age = 30;
```

**陣列字面量**同樣可以直接列出元素來建立陣列。下面兩種寫法都會建立繼承自 `Array.prototype`、包含相同元素的陣列。字面量不會呼叫 `Array` 建構函式。

```jsx
const numbers = [1, 2, 3];
// 另一種寫法
const anotherArray = new Array(1, 2, 3);
```

### **靜態成員與實例成員的差異**

在 JavaScript 中，建構函式可以有**靜態成員(Static Members)** 和**實例成員(Instance Members)**。

**靜態成員**是直接定義在建構函式本身上的屬性或方法。這些成員只能通過建構函式本身來訪問，而不能通過實例來訪問。

```jsx
function Person(name) {
  this.name = name;
}

// 定義靜態屬性
Person.species = 'Homo sapiens';

// 定義靜態方法
Person.describeSpecies = function() {
  console.log(`All humans belong to the species ${this.species}.`);
};

console.log(Person.species); // 'Homo sapiens'
Person.describeSpecies(); // "All humans belong to the species Homo sapiens."

let alice = new Person('Alice');
console.log(alice.species); // undefined
console.log(typeof alice.describeSpecies); // undefined

```

**實例成員**是在建構函式中使用 `this` 關鍵字定義的屬性或方法。這些成員是特定於每個實例的，必須通過實例來訪問。

```jsx
function Person(name) {
  this.name = name; // 定義實例屬性
  this.greet = function() { // 定義實例方法
    console.log(`Hello, my name is ${this.name}.`);
  };
}

let alice = new Person('Alice');
alice.greet(); // "Hello, my name is Alice."

let bob = new Person('Bob');
bob.greet(); // "Hello, my name is Bob."
```


<br/>


## **F.prototype 的定義與用途**

### **什麼是 F.prototype？**

在一般的建構函式 `F` 上，`F.prototype` 預設是一個提供**共享方法和屬性**的物件。當 `F.prototype` 是物件時，`new F()` 建立的新物件就會從它繼承屬性和方法。

> 簡單來說，`new F()` 建立的物件，其 `Object.getPrototypeOf(object)` 會指向當時的 `F.prototype`。
> 

```mermaid
classDiagram
  class F {
    +F()
  }
  
  class `F.prototype` {
    +sharedMethod()
    +sharedProperty
  }
  
  class object {
    +instanceProperty
    +instanceMethod()
    +[[Prototype]]
  }
  
  F --> `F.prototype` : .prototype
  object --> `F.prototype` : [[Prototype]]
  F --> object : new F()

```

這種共享的機制可以確保所有由同一建構函式創建的物件實例共享相同的方法和屬性，而不需要在每次創建新實例時重複定義它們，不僅節省了內存，還提供了一種簡單的方式來統一管理實例的方法和屬性。

:::note[注意]
`F.prototype` 是一個**屬性**，與前面提到的原型(prototype) 並不是同個東西。
:::

以下範例說明將方法定義於建構函式 **F** 本身，以及 **F.prototype** 的差別：

```jsx
function Person(name, age) {
  this.name = name;
  this.age = age;
  // 將方法定義於建構函式本身
  this.greet = function () {
	  console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);
  }
}

// 在原型上定義方法
Person.prototype.sayHi = function() {
  console.log(`Hi, my name is ${this.name}.`);
};
  
let alice = new Person('Alice', 30);
let bob = new Person('Bob', 25);

alice.greet(); // "Hello, my name is Alice and I am 30 years old."
bob.greet();   // "Hello, my name is Bob and I am 25 years old."
console.log(alice.greet === bob.greet); // false

alice.sayHi(); // "Hi, my name is Alice."
bob.sayHi();   // "Hi, my name is Bob."
console.log(alice.sayHi === bob.sayHi); // true
```

### **F.prototype 的預設值**

當我們創建一個新的建構函式 `F` 時，JavaScript 會自動為這個建構函式分配一個預設的 `prototype` 物件。這個預設的 **prototype** 物件包含了一個唯一的屬性：`constructor`。這個 **constructor** 屬性指向建構函式 **F** 本身。

```jsx
function F() {}

// 檢查預設的 F.prototype 內容
console.log(F.prototype.constructor === F); // true
```

由於`constructor` 屬性默認指向創建該物件的建構函式，因此我們可以透過以下方法來檢查或追蹤物件的來源建構函式

```jsx
function Person(name) {
  this.name = name;
}

console.log(Person.prototype.constructor); 
// 輸出：function Person(name) { this.name = name; }

let john = new Person('John');
console.log(john.constructor); 
// 輸出：function Person(name) { this.name = name; }
```

除此之外，也可以觀察**物件字面量**和**陣列字面量**從各自的原型繼承哪個 `constructor`。這個屬性反映的是原型上的值。

```jsx
// 使用物件、陣列字面量來宣告變數
const a = [1, 2, 3];
const b = {"name": "b"};

console.log(a.constructor === Array); // true
console.log(b.constructor === Object); // true
console.log(a.__proto__.constructor === Array); // true
console.log(b.__proto__.constructor === Object); // true
```

### **修改 F.prototype**

直接更改 `F.prototype` 上的屬性時，已建立的實例也會看到變更，因為它們仍指向同一個原型物件。

若把 `F.prototype` **換成另一個物件**，之後建立的實例就會用新物件作為原型，先前的實例仍沿用原先的原型。

以下舉一個修改 F.prototype 範例來輔助理解：

```jsx
// 定義建構函式
function Person(name) {
  this.name = name;
}

// 初始原型方法
Person.prototype.greet = function() {
  console.log(`Hello, my name is ${this.name}.`);
};

// 創建實例
let alice = new Person('Alice');
alice.greet(); // "Hello, my name is Alice."

// 修改原型上的方法
Person.prototype.greet = function() {
  console.log(`Hi, I'm ${this.name}.`);
};

// 創建新實例
let bob = new Person('Bob');
bob.greet(); // "Hi, I'm Bob."

// 檢查已創建的實例
alice.greet(); // "Hi, I'm Alice."

// 完全替換原型物件
Person.prototype = {
  introduce: function() {
    console.log(`I'm ${this.name}.`);
  }
};

// 創建另一個新實例
let charlie = new Person('Charlie');
charlie.introduce(); // "I'm Charlie."

// 檢查已創建的實例
bob.greet(); // "Hi, I'm Bob."
// bob 無法訪問新的 introduce 方法
console.log(typeof bob.introduce); // undefined
// alice 也無法訪問新的 introduce 方法
console.log(typeof alice.introduce); // undefined
```


<br/>


## **建構函式 F、物件實例與 F.prototype 的關係**

到目前為止，我們分別認識了建構函式與 `F.prototype`，相信第一次學習 JS 原型的你可能會對它們之間的關係感到困惑。這個章節我將簡單整理它們之間的關係，並通過範例來理解它們的互動方式。

### **建構函式 F 與 F.prototype 的關係**

每個建構函式在創建時，JavaScript 會自動為它分配一個 `prototype` 屬性，該屬性指向一個物件，這個物件包含了所有實例應該共享的方法和屬性。換句話說，`F.prototype` 是一個提供給所有由 `F` 創建的實例共享屬性和方法的容器。

```jsx
function Person(name) {
  this.name = name;
}

console.log(Person.prototype.constructor === Person); // true
```

### **物件實例與 F.prototype 的關係**

當使用 `new F()` 創建一個物件實例時，這個實例的內部屬性 `[[Prototype]]` 會被設置為 `F.prototype`，從而使得該實例可以訪問 `F.prototype` 上的所有屬性和方法。

```jsx
let alice = new Person('Alice');
console.log(alice.__proto__ === Person.prototype); 
// 輸出：true
```

### **原型鏈關係視覺化圖**

```mermaid
flowchart LR
    F[Constructor Function F]
    F -- "prototype" --> FPrototype{{F.prototype}}
    FPrototype -- "constructor" --> F
    FPrototype -- "greet: function" --> Greet[Function]
    FPrototype -- "sayGoodbye: function" --> SayGoodbye[Function]
    Instance((instance))
    Instance -- "__proto__" --> FPrototype

```


<br/>


## **instanceof 與 F.prototype 的關聯**

### **instanceof 的運作機制**

`instanceof` 是 JavaScript 中用來檢查一個物件是否是某個建構函式的實例的運算符。具體來說，它檢查的是該物件的原型鏈上是否存在該建構函式的 `prototype` 屬性。這個運算符的用途是確定物件與建構函式之間的繼承關係。

```jsx
function Person(name) {
  this.name = name;
}

let alice = new Person('Alice');

console.log(alice instanceof Person); // true
console.log(alice instanceof Object); // true
console.log(alice instanceof Array);  // false
```

### **使用 F.prototype 模擬實現 instanceof**

知道原理之後，我們也可以自己走一遍原型鏈，模擬一般建構函式的預設 `instanceof` 檢查：

```jsx
function Person(name) {
  this.name = name;
}

let alice = new Person('Alice');

// 模擬 instanceof 運作機制
function myInstanceof(instance, constructor) {
  if (Object(instance) !== instance) return false;

  for (let proto = Object.getPrototypeOf(instance); proto !== null; proto = Object.getPrototypeOf(proto)) {
    if (proto === constructor.prototype) return true;
  }
  return false;
}

console.log(myInstanceof(alice, Person)); // true
console.log(myInstanceof(alice, Object)); // true
console.log(myInstanceof(alice, Array));  // false

```


<br/>


## **回顧建構函式的實作細節**

看到這邊我們已經完整地認識了建構函式 F、**F.prototype**、**F.prototype** 的預設值等等知識，現在讓我們一起回頭來看建構函式的完整實作細節。

### **定義建構函式的步驟**

1. 宣告建構函式 

2. 在建構函式中，將物件屬性定義在 this 上 

3. 將建構函式的共享方法定義在 prototype 屬性裡 

4. 用 new 運算子呼叫建構函式創建一個新的物件實例。

### **new 運算子的內部工作**

當使用 `new` 關鍵字調用建構函式時，JavaScript 會自動執行以下操作：

1. 創建一個新的空物件。
2. 將新物件的 `[[Prototype]]` 設為建構函式的 `prototype`。若後者不是物件，一般建構函式會使用 `Object.prototype`。
3. 執行建構函式中的程式碼，並將 `this` 綁定到這個新物件上。
4. 如果建構函式沒有顯示地返回其他物件，則自動返回這個新物件 (`this`)。

知道原理後，我們可以寫一個 `newObj` 模擬一般建構函式的 `new`。這個例子用 `.apply()` 呼叫函式，所以適用於像 `Person` 這種可直接呼叫的函式。`class` 建構函式和 `new.target` 需要真正的建構呼叫。

```jsx
function Person(name, age) {
  this.name = name;
  this.age = age;
}

Person.prototype.greet = function() {
	console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);
}

function newObj(Constructor, args) {
  const prototype = Constructor.prototype;
  const instance = Object.create(Object(prototype) === prototype ? prototype : Object.prototype);
  const result = Constructor.apply(instance, args);
  return Object(result) === result ? result : instance;
}

let alice = newObj(Person, ['Alice', 30]);
alice.greet(); // "Hello, my name is Alice and I am 30 years old."

```

### **如果沒有使用 new 運算子的話？**

當我們在調用建構函式時沒有使用 `new` 運算子，那麼建構函式內部的 `this` 將不會指向新創建的物件，而是會指向全域物件（在瀏覽器中是 `window`，在 Node.js 中是 `global`）或者在嚴格模式下是 `undefined`。這會導致以下問題：

1. `this` **綁定錯誤**
    
    在非嚴格模式下，`this` 會指向全域物件，可能意外地修改全域變數。
    
    ```jsx
    function Person(name, age) {
      this.name = name;
      this.age = age;
    }
    
    // 沒有使用 new
    const alice = Person('Alice', 30);
    console.log(alice); // undefined
    console.log(window.name); // 'Alice' (在瀏覽器中)
    console.log(window.age);  // 30 (在瀏覽器中)
    ```
    
2. **在嚴格模式下會引發錯誤**
    
    在嚴格模式下，`this` 為 `undefined`，直接調用建構函式會導致錯誤。
    
    ```jsx
    'use strict';
    
    function Person(name, age) {
      this.name = name;
      this.age = age;
    }
    
    // 沒有使用 new，會拋出錯誤
    const alice = Person('Alice', 30);
    // TypeError: Cannot set property 'name' of undefined
    ```
    

<br/>


## **Reference**

- [ECMAScript：Object Initializer](https://tc39.es/ecma262/multipage/ecmascript-language-expressions.html#sec-object-initializer)
- [ECMAScript：OrdinaryCreateFromConstructor](https://tc39.es/ecma262/multipage/ordinary-and-exotic-objects-behaviours.html#sec-ordinarycreatefromconstructor)
- [**@Javascript.info - F.prototype**](https://javascript.info/function-prototype)
- [**[教學] JavaScript Prototype (原型) 的用法**](https://www.shubo.io/javascript-prototype/)
- [**[教學] JavaScript new 運算子及建構函式的用法**](https://www.shubo.io/javascript-new/)
- [**最常見的 JavaScript 原型 (prototype) 面試題 ：原型 (prototype)、原型鏈 (prototype chain) 、原型繼承 (prototypal inheritance)**](https://www.explainthis.io/zh-hant/swe/most-common-js-prototype-questions)
