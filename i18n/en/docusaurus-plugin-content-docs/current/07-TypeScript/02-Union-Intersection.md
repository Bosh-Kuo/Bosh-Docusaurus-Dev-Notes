---
title: "Union and Intersection Types"
sidebar_label: "Union & Intersection"
description: How TypeScript unions and intersections work, with practical examples of their use cases for building robust applications with the type system.
last_update:
  date: 2024-05-28
keywords:
  - TypeScript
  - Union
  - Intersection
tags:
  - TypeScript
---

## **Union Types: |** {#union聯合型別-}

### **Definition and Usage** {#定義與用法}

A **union** lets a variable hold a value of any of several types. In TypeScript, use `|` to write a union.

```tsx
let value: string | number;
value = "Hello"; // Valid
value = 42; // Valid
value = true; // Error: incompatible type
```

A **union** works like Boolean `OR`: the variable can be any one of the listed types.

### **Common Use Cases and Examples** {#常見應用場景與例子}

Common uses for **unions** include:

1. Accepting multiple types in a function parameter, for example to handle different API response types.

   ```tsx
   function formatValue(value: string | number): string {
     if (typeof value === "string") {
       return value.toUpperCase();
     }
     return value.toFixed(2);
   }
   ```

2. Describing configuration options that can accept values of different types.

   ```tsx
   type ConfigOption = "auto" | "manual" | "none";

   interface Config {
     mode: ConfigOption;
   }

   const config: Config = {
     mode: "auto",
   };
   ```

## **Intersection Types: &** {#intersection交集型別-}

### **Definition and Usage** {#定義與用法-1}

An **intersection** requires a variable to satisfy several types at once. In TypeScript, use `&` to write an intersection.

```tsx
interface Person {
  name: string;
}

interface Employee {
  employeeId: number;
}

type EmployeePerson = Person & Employee;

const john: EmployeePerson = {
  name: "John",
  employeeId: 123,
};
```

An **intersection** works like Boolean `AND`: the variable must meet all the types' requirements.

:::info[**Intersections of Primitive Types**]
Intersecting two primitive types, such as **string** and **number**, produces `never`: no value can be both primitives at once. Watch out for this, because no value can be assigned to a variable with that resulting type.
:::

### **Common Use Cases and Examples** {#常見應用場景與例子-1}

Common uses for **intersections** include:

1. Requiring a function parameter to satisfy several contracts at once.

   ```tsx
   interface Serializable {
     serialize(): string;
   }

   interface Deserializable {
     deserialize(input: string): void;
   }

   type SerializableDeserializable = Serializable & Deserializable;

   function process(data: SerializableDeserializable) {
     const serialized = data.serialize();
     data.deserialize(serialized);
   }
   ```

2. Extending an existing type with additional properties or methods.

   ```tsx
   interface BasicUser {
     name: string;
   }

   interface PremiumFeatures {
     premiumSupport: boolean;
     accessToBeta: boolean;
   }

   type PremiumUser = BasicUser & PremiumFeatures;

   const premiumUser: PremiumUser = {
     name: "Bob",
     premiumSupport: true,
     accessToBeta: true,
   };
   ```

## **Reference** {#reference}

- **[@TypeScript - TypeScript for Functional Programmers](https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes-func.html#unions)**
- **[Day 17: Combining Types with TypeScript Union & Intersection](https://ithelp.ithome.com.tw/articles/10216794)**
