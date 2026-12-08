---
title: "type or interface: Which Should You Choose?"
sidebar_label: "Type Definitions: type & interface"
description: A comparison of TypeScript's type and interface, covering their syntax, strengths, use cases, practical examples, and guidelines for choosing between them.
last_update:
  date: 2025-03-07
keywords: [TypeScript, Interface, Type]
tags: [TypeScript]
---

## **Introduction** {#前言}

One of the first things you run into in TypeScript is the choice between `type` and `interface`. Both can describe objects. In many cases they even seem interchangeable, which leaves you wondering:

> “Which one should I use here, `type` or `interface`?”

I never gave the choice much thought. Then, while maintaining an older project, I realized how hard I'd made my own code to read by using the two interchangeably. I looked into where they differ so I'd have a clearer way to pick one next time.

<br/>

## **Comparing `type` and `interface` Syntax** {#type-與-interface-語法比較}

Here's how `type` and `interface` compare across different features:

|                                             | `type`      | `interface` |
| ------------------------------------------- | ----------- | ----------- |
| **Define object types** | ✅ | ✅ |
| **Extend types (inheritance)** | `&` (intersection) | `extends` |
| **Define union types** | ✅ | ❌ |
| **Define primitive types such as string or number** | ✅ | ❌ |
| **Define tuples** | ✅ | ❌ |
| **Repeat declarations (merged automatically)** | ❌ | ✅ |
| **Use with `class implements`** | ⚠️ | ✅ |

### **1️⃣ Basic Object Type Definitions** {#1️⃣-物件型別的基本定義}

**Using type**

```tsx
type User = {
  name: string;
  age: number;
};
```

**Using interface**

```tsx
interface User {
  name: string;
  age: number;
}
```

The simplest use of either `type` or `interface` is to define an object type. For these basic definitions, they are **equivalent**. The differences start to show when we extend them.

### **2️⃣ Extending Types (Inheritance)** {#2️⃣-型別擴展繼承}

**Using interface extends**

An `interface` uses `extends` to extend another `interface`:

```tsx
interface User {
  name: string;
  age: number;
}

interface Admin extends User {
  role: string;
}

const admin: Admin = {
  name: "Alice",
  age: 30,
  role: "superadmin",
};
```

If you’re used to class inheritance in object-oriented design, this syntax should look familiar.

**Using type &**

A `type` uses an **intersection type (`&`)** to combine types:

```tsx
type User = {
  name: string;
  age: number;
};

type Admin = User & { role: string };

const admin: Admin = {
  name: "Alice",
  age: 30,
  role: "superadmin",
};
```

Although `&` and `extends` appear to produce the same result here, `&` **can combine any types**, not just objects. This is one way `type` is more flexible.

### **3️⃣ type Can Define Unions** {#3️⃣-type-可以定義聯合型別}

One of `type`'s biggest strengths is defining a type with several possible alternatives. An `interface` cannot do this.

**Defining a union with type**

```tsx
type Status = "success" | "error" | "loading";

let currentStatus: Status;

currentStatus = "success"; // ✅ Valid
currentStatus = "loading"; // ✅ Valid
currentStatus = "failed"; // ❌ Error: "failed" is not a member of Status
```

:::warning
An `interface` can only describe objects. It cannot define primitives or unions the way `type` can.
:::

### **4️⃣ type Can Define Primitive Types** {#4️⃣-type-可以定義基本型別}

A `type` **can define an alias for a primitive type**, while an `interface` **can only define objects**.

**Defining a primitive type with type**

```tsx
type ID = string | number;

let userId: ID;

userId = "abc123"; // ✅ Valid
userId = 123456; // ✅ Valid
userId = true; // ❌ Error: boolean is not a member of ID
```

**interface cannot do this**

```tsx
interface ID = string | number; // ❌ Error: interface cannot define primitive types
```

### **5️⃣ type Can Define Tuples** {#5️⃣-type-可以定義元組tuple}

For **arrays with a fixed length and a specific order**, `type` is a better fit.

**Defining a tuple with type**

```tsx
type Coordinate = [number, number];

const point: Coordinate = [10, 20]; // ✅ Valid
const invalidPoint: Coordinate = [10, "20"]; // ❌ Error: the second value must be a number
```

:::warning
**interface cannot define tuples directly**
:::

### **6️⃣ interface Supports Declaration Merging** {#6️⃣-interface-具備宣告合併特性}

When interfaces with the same name are declared in different places, TypeScript merges them automatically.

```tsx
interface User {
  name: string;
}

interface User {
  age: number;
}

const user: User = { name: "Alice", age: 30 }; // ✅ Declarations merged automatically
```

::: warning
However, **merging can cause unpredictable problems in large projects**. A type might be modified elsewhere without a developer noticing right away.
:::

Try defining two type aliases with the same name:

```tsx
type User = { name: string };
type User = { age: number }; // ❌ TypeScript error: Duplicate identifier 'User'
```

### **7️⃣ interface Is a Better Fit for class implements** {#7️⃣-interface-更適合-class-implements}

Although a class **can** implement a `type`, an `interface` is **usually a better fit**: it supports extension and provides better error checking with `class implements`.

**✅ Using interface with a class**

```tsx
interface Serializable {
  serialize(): string;
}

class User implements Serializable {
  serialize() {
    return JSON.stringify(this);
  }
}
```

An `interface` defines the structure directly, and a class can implement it. This is the approach recommended by TypeScript's documentation.

**✅ A class can also implement a type, provided it describes an object**

If a `type` defines an object structure, a class can implement it:

```tsx
type Serializable = {
  serialize(): string;
};

class User implements Serializable {
  serialize() {
    return JSON.stringify(this);
  }
}
```

This is a valid use of `implements` because `Serializable` is an object type.

**❌ A class cannot implement a non-object type**

If a `type` represents a union or a function rather than a plain object structure, a class **cannot implement it**:

```tsx
type StringOrNumber = string | number;

class MyClass implements StringOrNumber {} // ❌ Error: cannot implement a union type
```

This produces an error because `StringOrNumber` has no single, explicit object structure for the class to conform to.

<br/>

## **Where interface Works Well** {#interface-的優勢與適用情境}

Although `type` is more flexible, `interface` still has **distinct advantages** in some situations. Here are three practical strengths, with examples of when to use it.

### **Object-Oriented Design** {#適合用於物件導向設計}

In object-oriented development, we often have **one type derived from another**. When types form a **hierarchy** and need **inheritance** or **extension**, `interface`'s `extends` is more intuitive than a `type` intersection with `&`. This is particularly helpful for types that need extensive extension, such as API response objects and backend DTOs.

```tsx
interface User {
  name: string;
  age: number;
}

interface Admin extends User {
  role: string;
}

const admin: Admin = {
  name: "Alice",
  age: 30,
  role: "superadmin",
};
```

### **class implements** {#適合-class-implements}

An `interface` is usually a better fit than `type` for defining a class's contract in TypeScript. It is designed to describe object structures, and `implements` lets a class ensure it meets that contract. Support for `extends` also fits object-oriented design well.

📌 **Use an interface to enforce a class contract**

```tsx
interface Serializable {
  serialize(): string;
}

class User implements Serializable {
  serialize() {
    return JSON.stringify(this);
  }
}
```

The class explicitly follows a defined type contract, helping a team maintain a consistent design.

📌 **A class can implement a type, but interface is a better fit**

A class can implement a `type` only if it represents an object type. A union or another non-object type cannot be implemented. For example:

```tsx
type StringOrNumber = string | number;

class Example implements StringOrNumber {
  // ❌ Error: cannot implement a union type
  value = "hello";
}
```

### **Extending Third-Party Library Types** {#擴展第三方函式庫型別}

We often need to extend types from third-party libraries. Express’s `Request` type is one example. Declaration merging makes `interface` particularly useful here.

```tsx
declare module "express" {
  interface Request {
    user?: User;
  }
}
```

This gives `Request` an additional `user` property without changing the original definition.

<br/>

## **Where type Works Well** {#type-的優勢與適用情境}

### **Using Built-in Utility Types** {#適合使用-typescript-內建的工具型別}

TypeScript's **utility types** make type transformations easier. The syntax for using them is **more straightforward with type** than with `interface`.

Suppose we have this `User` type:

```tsx
type User = {
  name: string;
  age: number;
  createdAt: Date;
};
```

To define a `Guest` similar to `User` but without `name` and `age`, use **Omit**:

```tsx
type Guest = Omit<User, "name" | "age">;

const guest: Guest = {
  createdAt: new Date(),
}; // ✅ Valid
```

An `interface` can achieve something similar with `extends`, but the syntax is more verbose:

```tsx
interface User {
  name: string;
  age: number;
  createdAt: Date;
}

interface Guest extends Omit<User, "name" | "age"> {} // ✅ Valid, but less intuitive
```

### **Better Index Signature Compatibility with type** {#type-具備更好的-index-signature-相容性}

Another subtle difference is how **index signatures** behave.

**🛑 An error you may encounter with interface**

Suppose `KnownAttributes` defines `x` and `y`:

```tsx
interface KnownAttributes {
  x: number;
  y: number;
}

const knownAttributes: KnownAttributes = {
  x: 1,
  y: 2,
};

type RecordType = Record<string, number>;

const oi: RecordType = knownAttributes;
// ❌ Error: Type 'KnownAttributes' is not assignable to type 'RecordType'.
// An index signature is missing.
```

:::warning
An `interface` can be extended later, and TypeScript cannot guarantee that new properties will still match `Record<string, number>`.
:::

**✅ Solution 1: Add an explicit index signature to the interface**

We can address this by declaring an index signature explicitly:

```tsx
interface KnownAttributes {
  x: number;
  y: number;
  [index: string]: number; // Match the value type in Record<string, number>
}
```

**✅ Solution 2: Use type directly**

A `type` does not need an extra index signature here because implicit matching is allowed:

```tsx
type KnownAttributes = {
  x: number;
  y: number;
};

const knownAttributes: KnownAttributes = {
  x: 1,
  y: 2,
};

type RecordType = Record<string, number>;

const oi: RecordType = knownAttributes; // ✅ No error here
```

This shows how **type can be more compatible than interface in some situations**: it is not affected by an interface's potential for extension.

<br/>

## **Choosing Between type and interface** {#結論type-vs-interface-如何選擇}

Earlier TypeScript documentation mentioned a small type-checking performance advantage for `interface`, but the team later clarified that it is no longer a factor in modern versions. There is no significant performance difference, so performance should not drive the choice. After plenty of discussion in the TypeScript community, the answer comes down to each option's strengths: which fits the situation better? Here's my takeaway:

> **interface works well for OOP and extension; type is more flexible and suits most situations.**

Based on the comparisons above, these are the practices I'd follow in a TypeScript project:

- Default to `type` in most projects: it is more flexible and avoids unexpected declaration merging.
- Use `interface` when you need `extends`, `implements`, or third-party library augmentation.
- Agree on consistent type design conventions within the team to reduce the maintenance cost of mixing the two.

<br/>

## **Reference** {#reference}

- [**Why use Type and not Interface in TypeScript**](https://www.youtube.com/watch?v=Idf0zh9f3qQ&ab_channel=ByteGrad)
- [**Type vs Interface: Which Should You Use?**](https://www.totaltypescript.com/type-vs-interface-which-should-you-use)
- [**TypeScript: Should you use Types or Interfaces?**](https://www.youtube.com/watch?v=zM9UPcIyyhQ&ab_channel=MattPocock)
