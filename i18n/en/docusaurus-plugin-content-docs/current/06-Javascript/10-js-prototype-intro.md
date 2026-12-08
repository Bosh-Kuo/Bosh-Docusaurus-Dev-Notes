---
title: "You Won't Get JavaScript Prototypes in One Read, Part 1: Prototypes, Inheritance, and the Prototype Chain"
sidebar_label: "Prototypes, Inheritance, and the Prototype Chain"
description: "Understand JavaScript prototypes, prototypal inheritance, and the prototype chain through examples that build up the basic concepts step by step."
last_update:
  date: 2024-06-19
keywords:
  - Javascript
  - Prototype
  - Prototypal Inheritance
  - Prototype Chain
  - __proto__
  - "[[Prototype]]"
  - Prototype
  - Prototypal Inheritance
  - Prototype Chain
tags:
  - Javascript
---

If you've just started learning JavaScript **prototypes**, you've probably had the same experience I did: before getting very far, you get lost in a pile of similar terms such as `proto`, `prototype`, `[[Prototype]]`, **prototype chain**, and **prototypal inheritance**. They look alike but refer to different concepts. Even after using JavaScript for a while, I still needed a fair amount of time to get my head around them.

We rarely manipulate an object's prototype directly in everyday development, but I still think it's worth getting to grips with. **Prototypal inheritance** can feel abstract, and it's central to how objects work in JavaScript. There was too much to fit into one article, so I've broken it up into a few parts. Here I'll start with the terminology and work through **prototypes**, **prototype chains**, and **prototypal inheritance** step by step.

<br/>

## **Prototypes** {#原型-prototype}

### **What Is a Prototype in JavaScript?** {#javascript-中的原型prototype是什麼}

Every JavaScript object has an internal `[[Prototype]]` that points to another object or is `null`. When it points to an object, we call that object its **prototype**. That's where it can inherit properties and methods from.

```mermaid
classDiagram
  Object --> prototype_object : [[Prototype]]

```

`[[Prototype]]` is internal, so you can't access it like an ordinary property. The legacy `__proto__` accessor inherited from `Object.prototype` can read or set an object's prototype.

For example:

```jsx
let animal = {
  eats: true
};

let rabbit = {
  jumps: true
};

rabbit.__proto__ = animal;

console.log(rabbit.eats); // true, inherited from animal
console.log(rabbit.jumps); // true, rabbit’s own property
```

Here, `__proto__` sets animal as rabbit's prototype, allowing rabbit to inherit animal's properties.

```mermaid
classDiagram
	class rabbit{
		jumps: bool
	}
	class animal{
		eats: bool
	}
	
  rabbit --> animal : [[Prototype]]
```

:::danger
ECMAScript retains `Object.prototype.__proto__` for legacy compatibility. Use `Object.getPrototypeOf` and `Object.setPrototypeOf` to read and set a prototype. The object literal syntax `__proto__: animal` you'll see below sets the prototype when you create the object.
:::

### **Properties of Prototypes** {#原型prototype-的特性}

1. **Every object has a prototype**

    An ordinary object created with `{}` inherits from `Object.prototype`. The prototype of `Object.prototype` is `null`. You can also create an object with a null prototype yourself by calling `Object.create(null)`.

    ```jsx
    let obj = {};
    console.log(Object.getPrototypeOf(obj) === Object.prototype); // true
    ```

2. **Prototype pollution**

    Objects inheriting from the same prototype share its properties and methods, so changing a shared prototype can affect all of them. When a write unexpectedly modifies a prototype, we call it **prototype pollution**. This example shows how a change to a shared prototype becomes visible on an object that inherits from it.

    ```jsx
    let animal = {
      eats: true
    };

    let rabbit = {
      jumps: true,
      __proto__: animal
    };

    animal.eats = false;

    console.log(rabbit.eats); // false
    ```

<br/>

## **Prototypal Inheritance** {#原型繼承prototypal-inheritance}

### **The Basic Idea** {#原型繼承prototypal-inheritance的基本概念}

**Prototypal inheritance** lets JavaScript objects share properties and methods. If a property or method isn't on the object itself, JavaScript follows `[[Prototype]]` to look for it. If it still isn't there, it keeps going until it finds the property or reaches `null`. That's the **prototype chain**, which we'll come back to in a moment.

Here's a simple example:

```jsx
let vehicle = {
  hasEngine: true,
  startEngine() {
    console.log("Engine started");
  }
};

let car = {
  wheels: 4,
  __proto__: vehicle
};

let electricCar = {
  batteryCapacity: "100 kWh",
  __proto__: car
};

console.log(electricCar.hasEngine); // true, inherited from vehicle
console.log(electricCar.wheels); // 4, inherited from car
console.log(electricCar.batteryCapacity); // "100 kWh", electricCar’s own property
electricCar.startEngine(); // "Engine started", a method inherited from vehicle
```

electricCar inherits properties and methods from car and vehicle. To read electricCar.hasEngine, JavaScript first checks electricCar itself, then its prototype, car, then car's prototype, vehicle.

### **Overriding Properties and Methods** {#在原型上覆寫屬性和方法}

An **override** defines a property or method on an object with the same name as one on its prototype. The object's own member takes precedence without changing the prototype's version. This lets us customize behavior while retaining inheritance.

Here's an override that keeps the prototype method's behavior and extends it:

```jsx
let vehicle = {
  start() {
    console.log("Vehicle starting");
  }
};

let car = {
  start() {
    // Call the prototype’s start method
    vehicle.start.call(this);
    console.log("Car starting");
  },
  __proto__: vehicle
};

car.start();
// "Vehicle starting"
// "Car starting"
```

car's start method calls vehicle's start first, then performs its own work. The original behavior stays in place with new behavior added afterward.

### **A Property You Use May Not Be Your Own** {#你的屬性不是你的屬性}

Reading a property doesn't mean it's defined on that object. Prototypal inheritance lets it come from the object's prototype or farther up the chain.

Use `hasOwnProperty` to distinguish an object's own property from an inherited one. It returns `true` only for properties on the object itself, without searching its prototype chain.

For example:

```jsx
let animal = {
  eats: true
};

let rabbit = {
  jumps: true,
  __proto__: animal
};

console.log(rabbit.hasOwnProperty('jumps')); // true, because jumps is rabbit’s own property
console.log(rabbit.hasOwnProperty('eats')); // false, because eats is inherited from animal
```

rabbit owns jumps, while eats comes from animal.

<br/>

## **How the Prototype Chain Works** {#原型鏈prototype-chain的運作原理}

### **What Is a Prototype Chain?** {#什麼是原型鏈prototype-chain}

We briefly touched on the chain while discussing inheritance. Let's look at it more closely.

The prototype chain is how JavaScript implements object inheritance. Each object's internal `[[Prototype]]` points to its prototype. If a requested property or method isn't on the object itself, lookup moves to its prototype, then continues upward until it finds the member or reaches `null`. Those links form the **prototype chain**.

Here's an example:

```jsx
let grandparent = {
  hasOwnHouse: true
};

let parent = {
  canDrive: true,
  __proto__: grandparent
};

let child = {
  name: "Alice",
  __proto__: parent
};

console.log(child.name); // "Alice", child’s own property
console.log(child.canDrive); // true, inherited from parent
console.log(child.hasOwnHouse); // true, inherited from grandparent

```

```mermaid
classDiagram
	note for grandparent "hasOwnHouse is found on grandparent"
	class grandparent{
		hasOwnHouse: bool
	}
	note for parent "No hasOwnHouse on parent; search parent’s prototype"
	class parent{
		canDrive: bool
	}
	note for child "No hasOwnHouse on child; look it up on parent, the child’s prototype"
	class child{
		name: string
	}
	
  child --> parent : [[Prototype]]
  parent --> grandparent : [[Prototype]]

```

:::tip
Most objects inherit methods such as **toString** and **hasOwnProperty** from **Object.prototype** somewhere along their chain. Objects made with `Object.create(null)` don't inherit those methods. When the lookup reaches `null`, it stops.

```jsx
console.log(Object.prototype.__proto__); // null
```
:::

### **Implementing Prototype-chain Lookup Yourself** {#自己實作原型鏈的查找機制}

Now that we know the lookup process, we can simulate it with a function to better understand what happens.

```jsx
function getProperty(object, key) {
  for (let current = object; current !== null; current = Object.getPrototypeOf(current)) {
    if (Object.hasOwn(current, key)) {
      return Reflect.get(current, key, object);
    }
  }
  return undefined;
}

let grandparent = {
  hairColor: 'black'
};

let parent = Object.create(grandparent);
parent.canDrive = true;

let child = Object.create(parent);
child.name = 'Alice';

console.log(getProperty(child, 'name')); // 'Alice', child’s own property
console.log(getProperty(child, 'canDrive')); // true, inherited from parent
console.log(getProperty(child, 'hairColor')); // 'black', inherited from grandparent
console.log(getProperty(child, 'age')); // undefined, not found anywhere along the prototype chain

```

### **How this Behaves Along the Chain** {#this-在原型鏈中的行為}

JavaScript determines `this` from how a function is called. In a method call, `this` normally refers to the calling object. When the method is inherited, it still refers to the actual calling object, not the prototype where the method was defined.

For example:

```jsx
let grandparent = {
  greet() {
    console.log(`Hello from ${this.role}`);
  }
};

let parent = {
  __proto__: grandparent,
  role: "parent"
};

let child = {
  __proto__: parent,
  role: "child"
};

child.greet(); // "Hello from child"
parent.greet(); // "Hello from parent"
```

Both child and parent inherit grandparent's greet. Calling child.greet() and parent.greet() sets `this` to child and parent respectively, so each output matches the object making the call.

> **A follow-up question: how can we set `this` explicitly?**

Sometimes we want to choose a function's `this` ourselves.

1. `call`

    **call** supplies a new `this` value and invokes the function immediately.

    ```jsx
    grandparent.greet.call(child); // "Hello from child"
    grandparent.greet.call(parent); // "Hello from parent"
    ```

2. `apply`

    **apply** works similarly, but accepts an array of arguments.

    ```jsx
    let person = {
      setDetails(name, age) {
        this.name = name;
        this.age = age;
      }
    };
    
    let individual = {};
    
    person.setDetails.apply(individual, ["Alice", 30]);
    console.log(individual); // { name: "Alice", age: 30 }
    ```

3. `bind`

    **bind** creates a new function with `this` fixed to the specified object, regardless of how that function is called.

    ```jsx
    let greetChild = grandparent.greet.bind(child);
    greetChild(); // "Hello from child"
    ```

:::caution[The Risk of Arrow Functions in Prototype Objects]
Arrow functions don't have their own `this`. They capture it from where they're defined. An arrow function on a prototype therefore keeps its definition-time `this` rather than using the object calling it.

For example:

```jsx
function createAnimal() {
  return {
    walk() {
      console.log(`${this.name} is walking`);
    },
    jump: () => {
      console.log(`${this.name} is jumping`);
    }
  };
}

const animal = createAnimal.call({ name: 'Outer context' });

let rabbit = {
  name: "Rabbit",
  __proto__: animal
};

rabbit.walk(); // "Rabbit is walking"
rabbit.jump(); // "Outer context is jumping"
```

`rabbit.walk()` calls a regular method, so `this` is `rabbit`. The arrow function `jump` gets `this` from the enclosing `createAnimal` call. We passed in that object with `.call()`, which is why it prints `Outer context`.
:::

<br/>

## **Reference** {#reference}

- [ECMAScript: `Object.prototype.__proto__`](https://tc39.es/ecma262/multipage/fundamental-objects.html#sec-object.prototype.__proto__)
- [**@Javascript.info - Prototypes, inheritance**](https://javascript.info/prototypes)
- [**@Javascript.info - Prototypes, inheritance**](https://javascript.info/prototypes)
- [**Using JavaScript Prototypes**](https://www.shubo.io/javascript-prototype/)
- [**Prototype-based Object-oriented Programming**](https://eyesofkids.gitbooks.io/javascript-start-from-es6/content/part4/prototype.html)
