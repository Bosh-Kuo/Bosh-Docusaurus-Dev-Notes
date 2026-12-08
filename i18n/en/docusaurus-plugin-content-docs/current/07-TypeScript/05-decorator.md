---
title: "Understanding TypeScript Decorators"
sidebar_label: "Decorators"
description: "How TypeScript decorators work, from basic syntax to class, method, property, accessor, and parameter decorators, with practical examples of logging, performance measurement, and parameter validation."
last_update:
  date: 2025-11-24
keywords: [TypeScript, Decorator]
tags: [TypeScript]
---

## **Introduction** {#前言}

I first ran into decorators at work when our backend team was moving from Koa to NestJS. I had no idea how they worked, so I did what the docs said. A `@Controller` here, an `@Injectable` there. As long as the code ran, I moved on. How did any of that work in TypeScript? Why was it designed that way? I couldn't have told you. I was still just copying examples.

I finally took some time to see what happens under the hood. These are my notes on how I think about decorators, why you'd want one, and what I noticed when I tried writing them myself.

<br/>

## **What Is a Decorator?** {#什麼是-decorator}

### **The Basic Idea** {#decorator-的本質}

One way to picture a decorator is as a label on a **class** or **method**. Other code or a framework can read that label (**metadata**) and act on it. Your business logic can stay focused on the job it has to do, with logging, permission checks, and caching handled separately. That makes the code easier to read and maintain.

```mermaid
graph LR
    A[Original class/method] --> B["@Decorator"]
    B --> C[Enhanced class/method]
    style B fill:#f9f,stroke:#333,stroke-width:2px

```

### **Why Do We Need Decorators?** {#為什麼需要-decorator}

Without decorators, developers often repeat logging and permission checks inside every method:

```tsx
// Without decorators
class UserService {
  createUser(name: string) {
    // Add logging manually
    console.log("Creating user:", name);

    // Check permissions manually
    if (!this.hasPermission()) {
      throw new Error("Permission denied");
    }

    // Actual business logic
    return { name, id: Math.random() };
  }

  updateUser(id: number, name: string) {
    // Repeat the logging
    console.log("Updating user:", id, name);

    // Repeat the permission check
    if (!this.hasPermission()) {
      throw new Error("Permission denied");
    }

    // Actual business logic
    return { id, name };
  }
}
```

The result:

- 🔴 **Repeated code:** every method needs logging and permission checks.
- 🔴 **Obscured business logic:** the actual logic gets buried in housekeeping code.
- 🔴 **Difficult maintenance:** changing the log format means editing every method.

With decorators, we can write it like this:

```tsx
// With decorators
class UserService {
  @Log
  @CheckPermission
  createUser(name: string) {
    // Focus only on business logic
    return { name, id: Math.random() };
  }

  @Log
  @CheckPermission
  updateUser(id: number, name: string) {
    // Focus only on business logic
    return { id, name };
  }
}
```

The benefits are easy to see:

- ✅ **Cleaner code:** the business logic is immediately visible.
- ✅ **Reuse:** `@Log` and `@CheckPermission` can be applied to any method.
- ✅ **Easier maintenance:** change the log format in one place.

### **Basic Decorator Syntax** {#decorator-的基礎語法}

A decorator takes the form `@expression`, where `expression` must be a function:

```tsx
@DecoratorName
class MyClass {}

@DecoratorName
method() {}

@DecoratorName
property: string;
```

When a decorator needs arguments, we usually use a **decorator factory**. You call the factory with the arguments, and it returns the decorator function.

```tsx
@DecoratorName("argument1", "argument2")
class MyClass {}
```

```mermaid
graph TD
    A["@Decorator"] --> B{Arguments?}
    B -->|No| C[Call the decorator function directly]
    B -->|Yes| D[Call the decorator factory first]
    D --> E[Factory returns the actual decorator function]
    E --> C
```

### **Execution Order with Multiple Decorators** {#多個-decorator-疊加的執行順序}

A method can have several decorators. They run **from bottom to top**:

```tsx
class Example {
  @First
  @Second
  @Third
  method() {}
}

// Execution order: Third → Second → First
```

```mermaid
graph LR
    A[Original method] --> B["Wrapped by @Third"]
    B --> C["Wrapped by @Second"]
    C --> D["Wrapped by @First"]
    D --> E[Final method]
    style E fill:#9f9,stroke:#333
```

### **The Five Types of TypeScript Decorators** {#typescript-decorator-的五種類型}

TypeScript provides five decorator types for different targets:

| Decorator type | Target | Use cases |
| --------------------- | ------------- | ------------------------------ |
| `Class Decorator` | Class | Add metadata or modify the constructor |
| `Method Decorator` | Method | Logging, timing, permission checks |
| `Property Decorator` | Property | Validation, serialization configuration |
| `Accessor Decorator` | getter/setter | Intercept property access, caching |
| `Parameter Decorator` | Method parameter | Parameter validation, dependency injection |

We'll look at each in turn.

### **Required tsconfig.json Settings** {#必要的-tsconfigjson-配置}

The examples in this note use TypeScript's **legacy decorators**. Enable them with `experimentalDecorators` in `tsconfig.json`.

```json
{
  "compilerOptions": {
    "experimentalDecorators": true, // Must be true
    "target": "ES2020", // ES2015 or later is recommended
    "module": "commonjs"
  }
}
```

> Since TypeScript 5.0, the newer decorator syntax works without `experimentalDecorators`. The two modes type-check and emit decorators differently. Angular, NestJS, or TypeORM examples written for legacy decorators still use the legacy setting.

:::warning[Keep in Mind]

- The parameter decorators in this note use legacy mode. The newer decorators support neither parameter decorators nor `emitDecoratorMetadata`.
- The validation example later uses `reflect-metadata` to store validation rules. A parameter decorator on its own works without the package.

:::

<br/>

## **Class Decorator** {#class-decorator}

### **Core Concepts** {#基本概念}

A **class decorator** is a function applied to a class declaration. It receives the class constructor and can observe, modify, or replace the class definition.

```tsx
function ClassDecorator(constructor: Function) {
  // constructor is the decorated class
}
```

```mermaid
graph LR
    A[Define a class decorator] --> B["Apply @Decorator to the class"]
    B --> C[JavaScript calls the decorator when it evaluates the class]
    C --> D[Decorator receives the constructor]
    D --> E[Modify or replace the class]
```

### **Example 1: Inspecting a Class** {#範例-1觀察類別}

The simplest class decorator just logs information about a class:

```tsx
function LogClass(constructor: Function) {
  console.log("Class name:", constructor.name);
  console.log("Constructor:", constructor);
}

@LogClass
class User {
  name = "Bosh";
}

// Output:
// Class name: User
// Constructor: [class User]
```

:::tip

- The decorator runs **when JavaScript evaluates the class definition**.
- Those `console.log` calls run as soon as execution reaches the class, even if the program never calls `new User()`.

:::

### **Example 2: A Decorator Factory with Arguments** {#範例-2decorator-factory接受參數}

Use a decorator factory when arguments need to customize its behavior:

```tsx
function Component(name: string) {
  // The factory returns the actual decorator
  return function (constructor: Function) {
    console.log(`Component: ${name}`);
    // Add a property to the prototype
    (constructor.prototype as any).componentName = name;
  };
}

@Component("LoginButton")
class Button {
  render() {
    return "Button";
  }
}

const button = new Button();
console.log((button as any).componentName); // 'LoginButton'
```

```mermaid
graph TD
    A["@Component('LoginButton')"] --> B[Call the Component factory]
    B --> C[Return the decorator function]
    C --> D[Decorator receives the Button class]
    D --> E[Add componentName to the prototype]
```

### **Example 3: Extending a Class** {#範例-3擴展類別}

A decorator can return a new constructor to replace the original class, adding properties or methods:

```tsx
function Timestamped<T extends { new (...args: any[]): {} }>(constructor: T) {
  // Return a new class extending the original
  return class extends constructor {
    createdAt = new Date();
  };
}

@Timestamped
class Article {
  title = "Hello Decorator";
}

const article = new Article() as any;
console.log(article.title); // 'Hello Decorator'
console.log(article.createdAt); // Current time
```

:::note[How It Works]

1. `@Timestamped` receives the Article class.
2. It returns a new class extending Article.
3. The new class adds a createdAt property.
4. TypeScript replaces the original Article with the new class.

:::

### **Practical Uses for Class Decorators** {#class-decorator-實務應用場景}

Common uses include:

1. **Dependency injection** (Angular, NestJS)

```tsx
@Injectable()
class UserService {}
```

2. **ORM entity definitions** (TypeORM)

```tsx
@Entity()
class User {
  @Column()
  name: string;
}
```

3. **Automatic registration**

```tsx
@AutoRegister
class MyPlugin {}
```

<br/>

## **Method Decorator** {#method-decorator}

### **Core Concepts** {#基本概念-1}

A **method decorator** is a function applied to a method. It can observe, modify, or replace the method definition.

```tsx
function MethodDecorator(
  target: any, // Class prototype for instance methods; constructor for static methods
  propertyKey: string, // Method name
  descriptor: PropertyDescriptor // Method's property descriptor
) {
  // descriptor.value is the method itself
}
```

### **Understanding PropertyDescriptor** {#理解-propertydescriptor}

Before the examples, we need to understand `PropertyDescriptor`: an object describing a property's characteristics.

```tsx
{
  value: any,             // Property value; the function itself for a method
  writable: boolean,      // Whether it can be reassigned
  enumerable: boolean,    // Whether it appears in for...in and Object.keys
  configurable: boolean   // Whether it can be deleted or redefined
}
```

If you've used JavaScript's `Object.defineProperty`, this structure probably looks familiar. It's the same kind of descriptor!

`Object.defineProperty` gives precise control over property behavior:

```tsx
// Using Object.defineProperty
Object.defineProperty(obj, "propertyName", {
  value: "some value",
  writable: true,
  enumerable: true,
  configurable: true,
});
```

A method decorator gives you the descriptor directly so you can modify and return it. This has the same effect as calling `Object.defineProperty` manually:

```tsx
// What the decorator does
function MyDecorator(target, propertyKey, descriptor) {
  descriptor.value = newFunction; // Modify the descriptor
  return descriptor; // Return the modified descriptor
}

// Equivalent to
Object.defineProperty(target, propertyKey, {
  value: newFunction,
  writable: descriptor.writable,
  enumerable: descriptor.enumerable,
  configurable: descriptor.configurable,
});
```

Decorators give us a cleaner way to work with property definitions.

### **Example 1: Logging** {#範例-1日誌記錄}

One common use is logging method calls automatically:

```tsx
function Log(target: any, propertyKey: string, descriptor: PropertyDescriptor) {
  console.log(`@Log decorates the ${propertyKey} method`);

  // Save the original method
  const originalMethod = descriptor.value;

  // Replace it with a new method
  descriptor.value = function (...args: any[]) {
    console.log(`Call: ${propertyKey}(${args.join(", ")})`);

    // Call the original method
    const result = originalMethod.apply(this, args);

    console.log(`Return:`, result);
    return result;
  };

  return descriptor;
}

class Calculator {
  @Log
  add(a: number, b: number): number {
    return a + b;
  }
}

const calc = new Calculator();
calc.add(5, 3);

// Output:
// @Log decorates the add method
// Call: add(5, 3)
// Return: 8
```

### **Example 2: Measuring Execution Time** {#範例-2執行時間測量}

Decorators also make it easy to measure how long a method takes:

```tsx
function Measure(
  target: any,
  propertyKey: string,
  descriptor: PropertyDescriptor
) {
  const originalMethod = descriptor.value;

  descriptor.value = function (...args: any[]) {
    const start = performance.now();
    const result = originalMethod.apply(this, args);
    const end = performance.now();

    console.log(`${propertyKey} execution time: ${(end - start).toFixed(2)}ms`);
    return result;
  };

  return descriptor;
}

class DataProcessor {
  @Measure
  processLargeArray() {
    let sum = 0;
    for (let i = 0; i < 1000000; i++) {
      sum += i;
    }
    return sum;
  }
}

const processor = new DataProcessor();
processor.processLargeArray();
// processLargeArray execution time: 2.34ms
```

### **Example 3: Error Handling** {#範例-3錯誤處理}

Handle errors consistently across methods:

```tsx
function CatchError(
  target: any,
  propertyKey: string,
  descriptor: PropertyDescriptor
) {
  const originalMethod = descriptor.value;

  descriptor.value = function (...args: any[]) {
    try {
      return originalMethod.apply(this, args);
    } catch (error: any) {
      console.error(`${propertyKey} error: ${error.message}`);
      throw error; // Rethrow so the caller can decide how to handle it
    }
  };

  return descriptor;
}

class Calculator {
  @CatchError
  divide(a: number, b: number): number {
    if (b === 0) throw new Error("Cannot divide by zero");
    return a / b;
  }
}

const calc = new Calculator();
calc.divide(10, 2); // Runs normally
calc.divide(10, 0); // divide error: Cannot divide by zero
```

### **Why Use apply(this, args) Instead of Calling the Original Method Directly?** {#重要觀念解析-為什麼要用-applythis-args-而不是直接呼叫原方法}

**❌ Incorrect:**

```tsx
descriptor.value = function (...args: any[]) {
  // Incorrect: a direct call loses this!
  const result = originalMethod(...args);
  return result;
};
```

:::danger[What Goes Wrong with originalMethod(...args)?]

Calling `originalMethod(...args)` directly makes `this` inside the method `undefined` in strict mode or the global object in non-strict mode.

:::

This follows JavaScript's `this` binding rules. The value of `this` depends on **how a function is called**, not where it is defined:

```tsx
class Person {
  name = "Bosh";

  greet() {
    console.log(this.name);
  }
}

const person = new Person();

// Case 1: Call it as a method
person.greet(); // 'Bosh'  ✅ this = person

// Case 2: Extract the method and call it on its own
const greetFunc = person.greet;
greetFunc(); // undefined or an error: this is lost!
```

Inside a decorator, writing:

```tsx
const result = originalMethod(...args); // ❌
```

is equivalent to case 2. The method is called on its own, without being bound to an object:

- **Strict mode** (the TypeScript default): `this` is `undefined`.
- **Non-strict mode:** `this` is the global object (`window` in browsers or `global` in Node.js).

**✅ Correct:**

```tsx
descriptor.value = function (...args: any[]) {
  // Correct: use apply to bind this
  const result = originalMethod.apply(this, args);
  return result;
};
```

`apply(this, args)` does two things:

1. Passes the instance, which is the wrapper's `this`, to the original method.
2. Passes the array's elements as arguments.

```mermaid

graph LR
    A[counter.increment is called] --> B[New method's this = counter]
    B --> C[apply passes this to the original method]
    C --> D[Original this.count correctly refers to counter.count]

    style D fill:#9f9,stroke:#333
```

**Other Options:**

```tsx
// Option 1: apply (recommended)
const result = originalMethod.apply(this, args);

// Option 2: call (for fewer arguments)
const result = originalMethod.call(this, arg1, arg2);

// Option 3: bind (less common)
const boundMethod = originalMethod.bind(this);
const result = boundMethod(...args);
```

### **Practical Uses for Method Decorators** {#method-decorator-實務應用場景}

1. **Permission checks**

```tsx
@RequireAuth
@RequireRole('admin')
deleteUser(id: number) {}
```

2. **Caching**

```tsx
@Cache(3600) // Cache for 1 hour
getExpensiveData() {}
```

3. **Transaction management**

```tsx
@Transaction
async updateUserAndOrder() {}
```

<br/>

## **Property Decorator** {#property-decorator}

### **Core Concepts** {#基本概念-2}

A **property decorator** is applied to a property. Unlike other decorators, it has **no descriptor argument**.

```tsx
function PropertyDecorator(
  target: any, // Class prototype or constructor
  propertyKey: string // Property name
) {
  // Note: no descriptor!
}
```

:::warning[Key Points]

- A property decorator **cannot modify the property's value directly**.
- Use `Object.defineProperty` to intercept reads and writes.

:::

### **Example 1: Setting a Default Value** {#範例-1設定預設值}

```tsx
function Default(value: any) {
  return function (target: any, propertyKey: string) {
    console.log(`@Default(${value}) on ${propertyKey}`);

    let val = value;

    Object.defineProperty(target, propertyKey, {
      get() {
        return val;
      },
      set(newVal) {
        console.log(`${propertyKey} = ${newVal}`);
        val = newVal;
      },
      enumerable: true,
      configurable: true,
    });
  };
}

class Product {
  @Default(0)
  price!: number;
}

const product = new Product();
console.log(product.price); // 0
product.price = 100; // price = 100
```

### **Example 2: Validating a Property** {#範例-2屬性驗證}

Restrict a property to a particular range:

```tsx
function Range(min: number, max: number) {
  return function (target: any, propertyKey: string) {
    let value: number;

    Object.defineProperty(target, propertyKey, {
      get() {
        return value;
      },
      set(newVal: number) {
        if (newVal < min || newVal > max) {
          throw new Error(
            `${propertyKey} must be between ${min} and ${max}, but received ${newVal}`
          );
        }
        value = newVal;
        console.log(`✅ ${propertyKey} = ${value}`);
      },
      enumerable: true,
      configurable: true,
    });
  };
}

class Product {
  @Range(0, 100)
  discount!: number;
}

const product = new Product();
product.discount = 50; // ✅ discount = 50
product.discount = 150; // Error: discount must be between 0 and 100
```

### **Practical Uses for Property Decorators** {#property-decorator-實務應用場景}

1. **ORM column definitions** (TypeORM)

```tsx
class User {
  @Column({ type: "varchar", length: 255 })
  name: string;

  @Column({ type: "int" })
  age: number;
}
```

2. **Data validation**

```tsx
class UserForm {
  @Required
  @Email
  email: string;

  @MinLength(8)
  password: string;
}
```

<br/>

## **Accessor Decorator** {#accessor-decorator}

### **Core Concepts** {#基本概念-3}

An **accessor decorator** applies to a getter or setter. Like a method decorator, it receives a `descriptor` argument.

```tsx
function AccessorDecorator(
  target: any, // Class prototype or constructor
  propertyKey: string, // Accessor name
  descriptor: PropertyDescriptor
) {
  // descriptor.get: getter function
  // descriptor.set: setter function
}
```

:::warning[Key Points]

- TypeScript does not allow decorating both the getter and setter.
- Decorate either one; the decorator applies to both.

:::

### **Example 1: Logging Access** {#範例-1記錄存取}

```tsx
function LogAccess(
  target: any,
  propertyKey: string,
  descriptor: PropertyDescriptor
) {
  const originalGetter = descriptor.get;
  const originalSetter = descriptor.set;

  if (originalGetter) {
    descriptor.get = function () {
      const value = originalGetter.call(this);
      console.log(`Read ${propertyKey}: ${value}`);
      return value;
    };
  }

  if (originalSetter) {
    descriptor.set = function (value: any) {
      console.log(`Set ${propertyKey}: ${value}`);
      originalSetter.call(this, value);
    };
  }

  return descriptor;
}

class Person {
  private _name: string = "";

  @LogAccess
  get name(): string {
    return this._name;
  }

  set name(value: string) {
    this._name = value;
  }
}

const person = new Person();
person.name = "Bosh"; // Set name: Bosh
console.log(person.name); // Read name: Bosh
```

### **Example 2: Caching a Computed Result** {#範例-2計算結果快取}

For an expensive getter, cache the result:

```tsx
function Memoize(
  target: any,
  propertyKey: string,
  descriptor: PropertyDescriptor
) {
  const originalGetter = descriptor.get;

  if (originalGetter) {
    const cacheKey = Symbol(`__cache_${propertyKey}__`);

    descriptor.get = function () {
      // Check the cache
      if ((this as any)[cacheKey] !== undefined) {
        console.log(`💾 Read ${propertyKey} from cache`);
        return (this as any)[cacheKey];
      }

      // Compute and cache
      const value = originalGetter.call(this);
      (this as any)[cacheKey] = value;
      console.log(`⚡ Compute and cache ${propertyKey}: ${value}`);
      return value;
    };
  }

  return descriptor;
}

class Rectangle {
  constructor(public width: number, public height: number) {}

  @Memoize
  get area(): number {
    console.log("🧮 Computing area...");
    return this.width * this.height;
  }
}

const rect = new Rectangle(5, 10);
console.log(rect.area); // 🧮 Computing area... ⚡ Compute and cache area: 50
console.log(rect.area); // 💾 Read area from cache
```

<br/>

## **Parameter Decorator** {#parameter-decorator}

### **Core Concepts** {#基本概念-4}

A **parameter decorator** is the most unusual of the five. It **cannot modify a parameter directly**; it can only observe its presence.

```tsx
function ParameterDecorator(
  target: any, // Class prototype or constructor
  propertyKey: string, // Method name
  parameterIndex: number // Parameter index, starting at 0
) {
  // Record information only; cannot modify the parameter
}
```

### **Limitations of Parameter Decorators** {#parameter-decorator-的限制}

```tsx
function MyDecorator(target: any, propertyKey: string, parameterIndex: number) {
  // ❌ Cannot validate the parameter here
  // ❌ Cannot modify its value here
  // ✅ Can only record that this parameter needs to be handled
}
```

A **parameter decorator** usually works **with a method decorator**:

1. The parameter decorator records which parameters need validation.
2. The method decorator reads those records and validates the arguments when the method runs.

```mermaid
graph TD
    A["@Required marks parameter 0"] --> C[Store metadata]
    B["@Required marks parameter 1"] --> C
    C --> D["@ValidateRequired reads metadata"]
    D --> E{Method is called}
    E --> F[Check parameter 0 for null/undefined]
    F --> G[Check parameter 1 for null/undefined]
    G --> H{All valid?}
    H -->|Yes| I[Run the method]
    H -->|No| J[Throw an error]
```

### **reflect-metadata: Storing Metadata** {#reflect-metadata元數據的儲存庫}

We need somewhere to store which parameters require validation. That's what `reflect-metadata` provides.

**Install:**

```bash
npm install reflect-metadata
```

**Usage:**

```tsx
import "reflect-metadata";

// Store metadata
Reflect.defineMetadata(key, value, target, propertyKey);

// Read metadata
Reflect.getOwnMetadata(key, target, propertyKey);
```

### **Example: Validating Required Parameters** {#範例必填參數驗證}

```tsx
import "reflect-metadata";

const requiredMetadataKey = Symbol("required");

// Parameter decorator: record which parameters are required
function Required(target: any, propertyKey: string, parameterIndex: number) {
  console.log(`@Required on parameter ${parameterIndex}`);

  // Get the recorded list of required parameters
  const existingRequired: number[] =
    Reflect.getOwnMetadata(requiredMetadataKey, target, propertyKey) || [];

  // Add the current parameter's index
  existingRequired.push(parameterIndex);

  // Save it back
  Reflect.defineMetadata(
    requiredMetadataKey,
    existingRequired,
    target,
    propertyKey
  );
}

// Method decorator: validate required parameters
function ValidateRequired(
  target: any,
  propertyKey: string,
  descriptor: PropertyDescriptor
) {
  console.log(`@ValidateRequired on ${propertyKey}`);

  const originalMethod = descriptor.value;

  descriptor.value = function (...args: any[]) {
    // Read the list of required parameters
    const requiredParams: number[] =
      Reflect.getOwnMetadata(requiredMetadataKey, target, propertyKey) || [];

    // Check each one
    for (const index of requiredParams) {
      if (args[index] === undefined || args[index] === null) {
        throw new Error(`Parameter ${index} is required in method ${propertyKey}`);
      }
    }

    // Validation passed; run the original method
    return originalMethod.apply(this, args);
  };

  return descriptor;
}

// Usage example
class UserService {
  @ValidateRequired
  createUser(
    @Required username: string,
    @Required email: string,
    age?: number
  ) {
    console.log(`✅ Creating user: ${username}, ${email}, ${age || "N/A"}`);
    return { username, email, age };
  }
}

const service = new UserService();
service.createUser("Bosh", "bosh@example.com", 25); // ✅ Success
service.createUser("John", null as any); // ❌ Error: Parameter 1 is required in method createUser
```

### **Why Use reflect-metadata?** {#為什麼需要-reflect-metadata}

You might wonder: “Why not store this in an ordinary object or Map?”

You can, in principle, but `reflect-metadata` has several advantages:

| Feature | Ordinary object | reflect-metadata |
| -------- | -------------- | ----------------------- |
| Naming conflicts | Easy to introduce | Uses Symbol to avoid conflicts |
| Global pollution | Pollutes global scope | Metadata is attached to objects |
| Standardization | Define your own API | Consistent API |
| Framework compatibility | Potential conflicts | Used by Angular and NestJS |
| Future standard | Not a standard | TC39 proposal |

<br/>

## **Decorator Execution Order** {#decorator-的執行順序}

When a class has several decorators, their execution order is fixed:

```tsx
@ClassDecorator
class Example {
  @PropertyDecorator
  property: string;

  @AccessorDecorator
  get accessor() { return this.property; }
  set accessor(value: string) { this.property = value; }

  @MethodDecorator
  method(@ParameterDecorator param: string) {}

  static @PropertyDecorator staticProperty: string;

  static @MethodDecorator staticMethod() {}
}
```

**Execution order:**

1. **Instance members:** Parameter → Method/Accessor/Property
2. **Static members:** Parameter → Method/Accessor/Property
3. **Constructor:** Parameter
4. **Class:** Class decorator

```mermaid
graph TD
    A[Start] --> B[Instance member parameter decorators]
    B --> C[Instance member method/accessor/property decorators]
    C --> D[Static member parameter decorators]
    D --> E[Static member method/accessor/property decorators]
    E --> F[Constructor parameter decorators]
    F --> G[Class Decorator]
    G --> H[End]
```

<br/>

## **Reference** {#reference}

- [**@TypeScript - Decorators**](https://www.typescriptlang.org/docs/handbook/decorators.html#handbook-content)
- [**@Javascript.info - Decorators and forwarding, call/apply**](https://javascript.info/call-apply-decorators)
- [**Understanding TypeScript Decorators in Ten Minutes**](https://oldmo860617.medium.com/%E5%8D%81%E5%88%86%E9%90%98%E5%B8%B6%E4%BD%A0%E4%BA%86%E8%A7%A3-typescript-decorator-48c2ae9e246d)
- [**[React.js] Decorate Your Component with @decorator**](https://larrylu.blog/react-decorator-hoc-2536db2737cb)
