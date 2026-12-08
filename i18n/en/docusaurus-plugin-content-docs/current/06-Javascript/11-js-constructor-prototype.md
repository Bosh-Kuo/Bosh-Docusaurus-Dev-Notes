---
title: "You Won't Get JavaScript Prototypes in One Read, Part 2: Constructors and the prototype Property"
sidebar_label: "Constructors and the prototype Property"
description: "Explore constructor functions, prototype defaults and changes, and instanceof, with examples and diagrams connecting constructors, instances, and prototypes and a simulation of new."
last_update:
  date: 2024-07-06
keywords:
  - Javascript
  - Prototype
  - __proto__
  - "[[Prototype]]"
  - Prototype
  - Prototype Chain
  - Constructor Function
tags:
  - Javascript
---

## **What Constructor Functions Are For** {#建構函式的概念與作用}

### **What Is a Constructor Function?** {#什麼是建構函式constructor-function}

Before discussing the **prototype** property, we need to understand **constructor functions**, which are closely related and will come up throughout this article.

In JavaScript, a constructor function creates and initializes object instances. Its main job is to set a new object's initial state by assigning properties and methods. Constructor names conventionally start with a capital letter to distinguish them from regular functions.

A function called with `new` acts as a constructor. Its general form looks like this:

```jsx
function Person(name, age) {
  this.name = name; // Initialize name
  this.age = age; // Initialize age
  // Other initialization can go here
}
```

Constructors and regular functions look similar syntactically, so the distinction may not be obvious at first. Here are their main differences in purpose and invocation:

1. **Purpose**:
    - **Constructor**: Create an object instance and initialize its properties and methods.
    - **Regular function**: Perform a task or calculation and return a result.
2. **Invocation**:
    - **Constructor**: Called with `new`, which creates an object and binds `this` to it.
    - **Regular function**: Called without `new`; the call context determines `this`.

For example:

```jsx
// Regular function
function greet() {
  console.log("Hello!");
}
greet(); // Hello!

// Constructor function
function Person(name, age) {
  this.name = name;
  this.age = age;
}
let john = new Person('John', 30);
console.log(john.name); // John
```

### **Constructors Versus Object Literals** {#建構函式與直接宣告物件的區別}

When I was learning about constructors, I noticed that most people I saw writing JavaScript created objects like this:

```jsx
const person = {
  name: 'Alice',
  age: 30
};
console.log(person.name); // Alice
```

Learning the constructor form left me wondering:

> Oh, you can define an object that way too?
> Is that actually the proper way to create one?
> Have I been doing it wrong all this time?

JavaScript offers several ways to create objects, most commonly **object literals** and **constructors**. An object literal is a direct, straightforward way to create an object by defining its properties and values, as above.

For this example, an object literal and `new Object()` can give us the same properties. Both produce an ordinary object that inherits from `Object.prototype`. The literal creates its object without calling the `Object` constructor.

```jsx
const person = { name: 'Alice', age: 30 };
// Another way to create it
const anotherPerson = new Object();
anotherPerson.name = 'Alice';
anotherPerson.age = 30;
```

An **array literal** lets us list the elements directly. Both forms below create arrays with the same elements that inherit from `Array.prototype`. The literal does this without calling the `Array` constructor.

```jsx
const numbers = [1, 2, 3];
// Another way to create it
const anotherArray = new Array(1, 2, 3);
```

### **Static Members Versus Instance Members** {#靜態成員與實例成員的差異}

Constructors can have **static members** and **instance members**.

**Static members** are properties or methods on the constructor itself. Access them through the constructor, not an instance.

```jsx
function Person(name) {
  this.name = name;
}

// Define a static property
Person.species = 'Homo sapiens';

// Define a static method
Person.describeSpecies = function() {
  console.log(`All humans belong to the species ${this.species}.`);
};

console.log(Person.species); // 'Homo sapiens'
Person.describeSpecies(); // "All humans belong to the species Homo sapiens."

let alice = new Person('Alice');
console.log(alice.species); // undefined
console.log(typeof alice.describeSpecies); // undefined

```

**Instance members** are properties or methods defined with `this` inside the constructor. They belong to individual instances and are accessed through those instances.

```jsx
function Person(name) {
  this.name = name; // Define an instance property
  this.greet = function() { // Define an instance method
    console.log(`Hello, my name is ${this.name}.`);
  };
}

let alice = new Person('Alice');
alice.greet(); // "Hello, my name is Alice."

let bob = new Person('Bob');
bob.greet(); // "Hello, my name is Bob."
```

<br/>

## **What F.prototype Means and How It's Used** {#fprototype-的定義與用途}

### **What Is F.prototype?** {#什麼是-fprototype}

For an ordinary constructor function `F`, `F.prototype` starts out as an object for **shared methods and properties**. When that property holds an object, new objects created with `new F()` inherit from it.

> Put simply, `Object.getPrototypeOf(object)` on the object created by `new F()` points to the `F.prototype` it had at the time.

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

Instances from the same constructor can share methods and properties instead of defining them again for every new instance. This saves memory and gives us one place to manage shared behavior.

:::note[Note]
`F.prototype` is a **property**, which is distinct from the prototype concept introduced earlier.
:::

The following example compares defining a method in constructor **F** itself with defining it on **F.prototype**:

```jsx
function Person(name, age) {
  this.name = name;
  this.age = age;
  // Define the method inside the constructor
  this.greet = function () {
	  console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);
  }
}

// Define a method on the prototype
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

### **The Default F.prototype** {#fprototype-的預設值}

When we create a constructor `F`, JavaScript automatically gives it a default `prototype` object containing one property: `constructor`, which points back to **F**.

```jsx
function F() {}

// Inspect the default F.prototype
console.log(F.prototype.constructor === F); // true
```

Since `constructor` points to the function that created the object by default, we can use it to inspect or trace an object's originating constructor:

```jsx
function Person(name) {
  this.name = name;
}

console.log(Person.prototype.constructor); 
// Output: function Person(name) { this.name = name; }

let john = new Person('John');
console.log(john.constructor); 
// Output: function Person(name) { this.name = name; }
```

We can also see which `constructor` property object and array literals inherit from their respective prototypes. The property tells us what's on the prototype.

```jsx
// Declare variables with array and object literals
const a = [1, 2, 3];
const b = {"name": "b"};

console.log(a.constructor === Array); // true
console.log(b.constructor === Object); // true
console.log(a.__proto__.constructor === Array); // true
console.log(b.__proto__.constructor === Object); // true
```

### **Changing F.prototype** {#修改-fprototype}

If you change a property on `F.prototype`, existing instances see the change too. They still point to that same prototype object.

If you **assign a different object** to `F.prototype`, new instances use the replacement and existing instances keep their original prototype.

Here's an example to help make that distinction concrete:

```jsx
// Define the constructor
function Person(name) {
  this.name = name;
}

// Initial prototype method
Person.prototype.greet = function() {
  console.log(`Hello, my name is ${this.name}.`);
};

// Create an instance
let alice = new Person('Alice');
alice.greet(); // "Hello, my name is Alice."

// Change a method on the prototype
Person.prototype.greet = function() {
  console.log(`Hi, I'm ${this.name}.`);
};

// Create a new instance
let bob = new Person('Bob');
bob.greet(); // "Hi, I'm Bob."

// Check existing instances
alice.greet(); // "Hi, I'm Alice."

// Replace the prototype object entirely
Person.prototype = {
  introduce: function() {
    console.log(`I'm ${this.name}.`);
  }
};

// Create another new instance
let charlie = new Person('Charlie');
charlie.introduce(); // "I'm Charlie."

// Check existing instances
bob.greet(); // "Hi, I'm Bob."
// bob cannot access the new introduce method
console.log(typeof bob.introduce); // undefined
// alice cannot access the new introduce method either
console.log(typeof alice.introduce); // undefined
```

<br/>

## **The Relationship Between F, Its Instances, and F.prototype** {#建構函式-f物件實例與-fprototype-的關係}

We've now covered constructors and `F.prototype` separately. If this is your first time learning prototypes, their relationship may still feel confusing. Let's put the pieces together and look at how they interact.

### **The Constructor F and F.prototype** {#建構函式-f-與-fprototype-的關係}

When a constructor is created, JavaScript assigns a `prototype` property pointing to an object for the methods and properties instances should share. Think of `F.prototype` as a shared container for instances created by `F`.

```jsx
function Person(name) {
  this.name = name;
}

console.log(Person.prototype.constructor === Person); // true
```

### **Instances and F.prototype** {#物件實例與-fprototype-的關係}

Creating an instance with `new F()` sets its internal `[[Prototype]]` to `F.prototype`, making the latter's properties and methods accessible to the instance.

```jsx
let alice = new Person('Alice');
console.log(alice.__proto__ === Person.prototype); 
// Output: true
```

### **A Diagram of the Prototype Relationships** {#原型鏈關係視覺化圖}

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

## **How instanceof Relates to F.prototype** {#instanceof-與-fprototype-的關聯}

### **How instanceof Works** {#instanceof-的運作機制}

`instanceof` checks whether an object is an instance of a constructor. More specifically, it checks whether that constructor's `prototype` occurs in the object's prototype chain, establishing the inheritance relationship between them.

```jsx
function Person(name) {
  this.name = name;
}

let alice = new Person('Alice');

console.log(alice instanceof Person); // true
console.log(alice instanceof Object); // true
console.log(alice instanceof Array);  // false
```

### **Simulating instanceof with F.prototype** {#使用-fprototype-模擬實現-instanceof}

Now that we know the idea, we can walk the prototype chain ourselves to simulate the default `instanceof` check for an ordinary constructor.

```jsx
function Person(name) {
  this.name = name;
}

let alice = new Person('Alice');

// Simulate instanceof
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

## **Revisiting the Constructor Implementation** {#回顧建構函式的實作細節}

We've covered constructor F, **F.prototype**, its default value, and related concepts. Let's return to the full implementation details.

### **Steps for Defining a Constructor** {#定義建構函式的步驟}

1. Declare the constructor function.
2. Define object properties on `this` inside it.
3. Define shared methods on the constructor's `prototype`.
4. Call it with `new` to create an instance.

### **What new Does Internally** {#new-運算子的內部工作}

Calling a constructor with `new` makes JavaScript:

1. Create a new empty object.
2. Set its `[[Prototype]]` to the constructor's `prototype`. If that property doesn't hold an object, an ordinary constructor falls back to `Object.prototype`.
3. Run the constructor with `this` bound to the new object.
4. Return that new object (`this`) unless the constructor explicitly returns another object.

We can write a `newObj` function to simulate `new` for an ordinary constructor like `Person`. This version calls the function with `.apply()`. Class constructors and `new.target` require a real constructor call.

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

### **What Happens Without new?** {#如果沒有使用-new-運算子的話}

A direct call such as `Person('Alice', 30)` doesn't create an instance. In non-strict code, a bare call sets `this` to the global object, `window` in a browser or `global` in Node.js. In strict mode `this` is `undefined`. Here's what happens in each case.

1. **Incorrect `this` binding**

    In non-strict mode, `this` points to the global object and may accidentally change global variables.

    ```jsx
    function Person(name, age) {
      this.name = name;
      this.age = age;
    }
    
    // No new operator
    const alice = Person('Alice', 30);
    console.log(alice); // undefined
    console.log(window.name); // 'Alice' (in a browser)
    console.log(window.age);  // 30 (in a browser)
    ```

2. **An error in strict mode**

    In strict mode, `this` is `undefined`, so calling the constructor directly causes an error.

    ```jsx
    'use strict';
    
    function Person(name, age) {
      this.name = name;
      this.age = age;
    }
    
    // Without new, this throws
    const alice = Person('Alice', 30);
    // TypeError: Cannot set property 'name' of undefined
    ```

<br/>

## **Reference** {#reference}

- [ECMAScript: Object Initializer](https://tc39.es/ecma262/multipage/ecmascript-language-expressions.html#sec-object-initializer)
- [ECMAScript: OrdinaryCreateFromConstructor](https://tc39.es/ecma262/multipage/ordinary-and-exotic-objects-behaviours.html#sec-ordinarycreatefromconstructor)
- [**@Javascript.info - F.prototype**](https://javascript.info/function-prototype)
- [**Using JavaScript Prototypes**](https://www.shubo.io/javascript-prototype/)
- [**JavaScript's new Operator and Constructor Functions**](https://www.shubo.io/javascript-new/)
- [**Common JavaScript Prototype Interview Questions: Prototypes, Prototype Chains, and Prototypal Inheritance**](https://www.explainthis.io/zh-hant/swe/most-common-js-prototype-questions)
