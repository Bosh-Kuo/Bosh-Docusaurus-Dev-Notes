---
title: "Working with TypeScript Utility Types"
sidebar_label: "Utility Types"
description: TypeScript's built-in utility types simplify transformations of existing types, including object combinations and subsets, unions and intersections, and array and function types. This guide covers their uses for clearer, more maintainable code.
last_update:
  date: 2024-05-30
keywords:
  - TypeScript
  - Utility Types
  - Partial
  - Required
  - Pick
  - Omit
  - Exclude
  - Extract
tags:
  - TypeScript
---

TypeScript has become a staple of modern web development. One of the tools I find useful is its set of built-in **utility types**. They let you work with types you've already defined, so you can avoid repeating yourself and keep the code readable. Drawing on [Hannah Lin's article](https://medium.com/hannah-lin/typescript-%E7%94%A8%E7%94%9F%E6%B4%BB%E4%BE%8B%E5%AD%90%E5%9C%96%E8%A7%A3-utility-type-2eeee27a58cd), I've grouped the common ones by what they do, so they're easier to understand and remember:

- **Property transformations**
- **Extraction and exclusion**
- **Functions and instances**
- **String transformations**

This article covers some common utility types and shows how to use them.

## **Property Transformations** {#屬性操作類型}

### **Partial\<T>: Make Properties Optional** {#partialt將屬性設置為可選}

**Partial\<T>** makes all properties of a type optional.

```tsx
interface User {
  id: number;
  name: string;
  age: number;
}

type PartialUser = Partial<User>;

// Infer:
// type PartialUser = {
//   id?: number;
//   name?: string;
//   age?: number;
// }
const updateUser: PartialUser = {
  name: "John",
};
```

### **Required\<T>: Make Properties Required** {#requiredt將屬性設置為必需}

**Required\<T>** makes all properties of a type required.

```tsx
interface User {
  id?: number;
  name?: string;
  age?: number;
}

type RequiredUser = Required<User>;

// Infer:
// type RequiredUser = {
//   id: number;
//   name: string;
//   age: number;
// }
const newUser: RequiredUser = {
  id: 1,
  name: "Jane",
  age: 30,
};
```

### **Readonly\<T>: Make Properties Read-Only** {#readonlyt將屬性設置為唯讀}

**Readonly\<T>** makes all properties read-only, preventing changes to them.

```tsx
interface User {
  id: number;
  name: string;
  age: number;
}

type ReadonlyUser = Readonly<User>;

// Infer:
// type ReadonlyUser = {
//   readonly id: number;
//   readonly name: string;
//   readonly age: number;
// }
const readonlyUser: ReadonlyUser = {
  id: 1,
  name: "Jane",
  age: 30,
};

// readonlyUser.id = 2; // Error: Cannot assign to 'id' because it is a read-only property.
```

### **Record\<K\, T>: Build an Object with Keys K and Values T** {#recordk-t構建一個物件類型其屬性鍵是類型-k屬性值是類型-t}

**Record\<K\, T>** constructs an object type whose keys are of type **K** and values are of type **T**.

```tsx
type Page = "home" | "about" | "contact";

interface PageInfo {
  title: string;
}

type Pages = Record<Page, PageInfo>;

// Infer:
// type Pages = {
//   home: PageInfo;
//   about: PageInfo;
//   contact: PageInfo;
// }
const pages: Pages = {
  home: { title: "Home" },
  about: { title: "About Us" },
  contact: { title: "Contact" },
};
```

<br/>

## **Extraction and Exclusion** {#提取與排除類型}

### **Pick\<T\, K>: Select Properties to Build a New Type** {#pickt-k從某個類型中挑選一組屬性來構建新類型}

**Pick\<T\, K>** builds a new type from a selected set of properties in an existing type.

```tsx
interface User {
  id: number;
  name: string;
  age: number;
  email: string;
}

type UserPreview = Pick<User, "id" | "name">;

// Infer:
// type UserPreview = {
//   id: number;
//   name: string;
// }
const userPreview: UserPreview = {
  id: 1,
  name: "Jane",
};
```

### **Omit\<T\, K>: Remove Properties to Build a New Type** {#omitt-k從某個類型中排除一組屬性來構建新類型}

**Omit\<T\, K>** is the opposite of **Pick\<T\, K>**: it builds a new type by removing a set of properties.

```tsx
interface User {
  id: number;
  name: string;
  age: number;
  email: string;
}

type UserWithoutEmail = Omit<User, "email">;

// Infer:
// type UserWithoutEmail = {
//   id: number;
//   name: string;
//   age: number;
// }
const userWithoutEmail: UserWithoutEmail = {
  id: 1,
  name: "Jane",
  age: 30,
};
```

### **Exclude\<T\, U>: Remove Members Assignable to Another Type** {#excludet-u從某個類型中排除可以分配給另一個類型的所有屬性}

**Exclude\<T\, U>** removes all members assignable to another type.

```tsx
type T = "a" | "b" | "c";
type U = "a";

type ExcludeTU = Exclude<T, U>; // 'b' | 'c'
```

### **Extract\<T\, U>: Keep Members Assignable to Another Type** {#extractt-u從某個類型中提取可以分配給另一個類型的所有屬性}

**Extract\<T\, U>** is the opposite of **Exclude**: it keeps all members assignable to another type.

```tsx
type T = "a" | "b" | "c";
type U = "a" | "c";

type ExtractTU = Extract<T, U>; // 'a' | 'c'
```

### **NonNullable\<T>: Remove null and undefined** {#nonnullablet排除類型中的-null-和-undefined}

**NonNullable\<T>** removes **null** and **undefined** from a type.

```tsx
type T = string | number | null | undefined;

type NonNullableT = NonNullable<T>; // string | number
```

<br/>

## **Functions and Instances** {#函數與實例操作類型}

### **Parameters\<T>: Get a Tuple of Function Parameter Types** {#parameterst獲取函數類型的參數類型組成的元組}

**Parameters\<T>** produces a tuple containing a **function type's** parameter types.

```tsx
type FunctionType = (x: number, y: string) => void;

type Params = Parameters<FunctionType>; // [number, string]
```

### **ConstructorParameters\<T>: Get a Tuple of Constructor Parameter Types** {#constructorparameterst獲取構造函數類型的參數類型組成的元組}

**ConstructorParameters\<T>** produces a tuple containing a **constructor type's** parameter types.

```tsx
type ClassType = new (x: number, y: string) => void;

type ConstructorParams = ConstructorParameters<ClassType>; // [number, string]
```

### **ReturnType\<T>: Get a Function's Return Type** {#returntypet獲取函數類型的返回值類型}

**ReturnType\<T>** gets the return type of a **function type**.

```tsx
type FunctionType = () => string;

type ReturnTypeOfFunction = ReturnType<FunctionType>; // string
```

### **InstanceType\<T>: Get a Constructor's Instance Type** {#instancetypet獲取構造函數類型的實例類型}

**InstanceType\<T>** gets the instance type of a **constructor type**.

```tsx
class User {
  constructor(public name: string, public age: number) {}
}

type UserInstance = InstanceType<typeof User>; // User
```

### **ThisParameterType\<T>: Get a Function's this Parameter Type** {#thisparametertypet獲取函數類型中的-this-參數類型}

**ThisParameterType\<T>** gets the type of the **this** parameter in a **function type**.

```tsx
function myFunction(this: { name: string }) {
  console.log(this.name);
}

type ThisType = ThisParameterType<typeof myFunction>; // { name: string }
```

### **OmitThisParameter\<T>: Remove a Function's this Parameter** {#omitthisparametert移除函數類型中的-this-參數}

**OmitThisParameter\<T>** removes the **this** parameter from a **function type**.

```tsx
function myFunction(this: { name: string }) {
  console.log(this.name);
}

type NewFunctionType = OmitThisParameter<typeof myFunction>; // () => void
```

### **Awaited\<T>: Resolve a Promise Type to Its Fulfilled Value Type** {#awaitedt解析-promise-類型獲取其解析值的類型}

**Awaited\<T>** resolves a Promise type to the type of its fulfilled value.

```tsx
type ExampleType = Promise<string>;

type AwaitedType = Awaited<ExampleType>; // string
```

<br/>

## **String Transformations** {#字串操作類型}

### **Uppercase\<S>: Convert a String Type to Uppercase** {#uppercases將字符串類型轉換為大寫}

**Uppercase\<S>** converts a string type to uppercase.

```tsx
type Name = "john";

type UppercaseName = Uppercase<Name>; // 'JOHN'
```

### **Lowercase\<S>: Convert a String Type to Lowercase** {#lowercases將字符串類型轉換為小寫}

**Lowercase\<S>** converts a string type to lowercase.

```tsx
type Name = "JOHN";

type LowercaseName = Lowercase<Name>; // 'john'
```

### **Capitalize\<S>: Uppercase the First Letter of a String Type** {#capitalizes將字符串類型的首字母轉換為大寫}

**Capitalize\<S>** converts the first letter of a string type to uppercase.

```tsx
type Name = "john";

type CapitalizedName = Capitalize<Name>; // 'John'
```

### **Uncapitalize\<S>: Lowercase the First Letter of a String Type** {#uncapitalizes將字符串類型的首字母轉換為小寫}

**Uncapitalize\<S>** converts the first letter of a string type to lowercase.

```tsx
type Name = "John";

type UncapitalizedName = Uncapitalize<Name>; // 'john'
```

<br/>

## **Reference** {#reference}

- [**@TypeScript - Utility Types**](https://www.typescriptlang.org/docs/handbook/utility-types.html#uppercasestringtype)
- [**[TypeScript] Utility Types Illustrated with Everyday Examples**](https://medium.com/hannah-lin/typescript-%E7%94%A8%E7%94%9F%E6%B4%BB%E4%BE%8B%E5%AD%90%E5%9C%96%E8%A7%A3-utility-type-2eeee27a58cd#f2be)
