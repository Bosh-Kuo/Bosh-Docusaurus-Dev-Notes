---
title: "A Beginner's Guide to Dependency Injection, IoC, and DIP"
sidebar_label: "Dependency injection"
description: "An introduction to dependency injection, inversion of control, and the dependency inversion principle. Start with everyday examples, then see how the three ideas fit together in TypeScript."
last_update:
  date: 2024-09-15
keywords:
  - Dependency Injection
  - DI
  - Inversion of Control
  - IoC
  - Dependency Inversion Principle
  - DIP
  - Design Patterns
tags:
  - Design Patterns
---

> **A little background**
>
> When I first tried to learn DI, IoC, and DIP, I read article after article that threw *dependencies*, *coupling*, and *abstractions* at me right away. Then came *high-level and low-level modules*, *containers*, and *injection*. If you're new to object-oriented programming, as I was, it's hard to get your head around the three ideas when you're still trying to figure out what half the words mean.
>
> I wanted to write the explanation I could have used back then. We'll start with everyday examples to get a feel for each idea, then work our way up to the vocabulary and the code.

## **DI, IoC, and DIP at a glance** {#快速認識依賴注入-di控制反轉-ioc依賴反轉原則-dip}

The D in SOLID stands for the **dependency inversion principle (DIP)**. It comes up often in object-oriented design alongside **inversion of control (IoC)** and **dependency injection (DI)**. Imagine running a restaurant to get a feel for how the three fit together.

- **DIP — Dependency inversion principle**

    You're the chef, and your restaurant needs a steady supply of ingredients. If you tie your kitchen to one farm, the whole restaurant is in trouble if that farm closes or misses a delivery. Instead, you can work with any supplier that meets your requirements. You can switch suppliers and keep the kitchen running.

    > DIP is a design principle. High-level modules and low-level modules should depend on an abstraction, such as an interface or a contract. That makes implementations easier to swap and the system easier to extend without breaking what already works.

- **IoC — Inversion of control**

    Suppose you normally go to the market and pick out ingredients yourself. You could hand that job to a supplier who knows what your kitchen needs and arranges the delivery. You still decide what to cook, but someone else runs the supply process.

    > IoC is the idea of handing responsibility for a decision or process to something outside the component. Here, the application can assemble its objects and their dependencies in separate code, with or without a container or framework.

- **DI — Dependency injection**

    The ingredients show up right in your kitchen. You can start cooking as soon as they're delivered. The supplier has already handled where to get them.

    > DI is one way to put IoC into practice. An object receives the services or resources it needs from outside. Keeping the object separate from the code that creates its dependencies makes it easier to test and maintain.

<br/>

## **Core OOP concepts** {#oop-中的核心概念}

### **Dependencies** {#依賴}

Before we can invert or inject a dependency, it helps to see what one looks like.

In OOP, a **dependency** is another object or service that an object needs to do its job. A coffee shop needs a coffee machine to make coffee. In the example below, `CoffeeShop` depends on `CoffeeMachine`.

```tsx
// Define the CoffeeMachine class
class CoffeeMachine {
  makeCoffee(): string {
    return 'Here is your coffee!';
  }
}

// CoffeeShop depends on CoffeeMachine
class CoffeeShop {
  private coffeeMachine: CoffeeMachine;

  constructor() {
    this.coffeeMachine = new CoffeeMachine();
  }

  serveCustomer(): void {
    const coffee = this.coffeeMachine.makeCoffee();
    console.log(coffee);
  }
}
```

```mermaid
classDiagram
    class CoffeeMachine {
      +makeCoffee() string
    }

    class CoffeeShop {
      -coffeeMachine: CoffeeMachine
      +serveCustomer() void
    }

    CoffeeShop --> CoffeeMachine : depends on
```

### **Coupling** {#耦合}

**Coupling** describes how closely objects, modules, or systems depend on one another. When they're tightly coupled, a change in one can force changes in the other or even stop it from working.

Think about a restaurant and its ingredient supplier. If the restaurant can use ingredients from only one supplier, it can't serve customers when that supplier runs out. If it can work with several suppliers, it has a way to keep the kitchen open. Those are examples of tight and loose coupling.

In code, tight coupling makes maintenance harder because one small change can ripple through several parts of the system. DIP helps loosen that coupling so we can change one module or add an implementation more easily.

:::tip
A **dependency** tells you what an object needs. **Coupling** tells you how tightly it's tied to what it needs.
:::

### **High-level and low-level modules** {#高階模組與低階模組}

- **High-level modules**

    These usually handle the application's core business logic and decisions. In an ordering system, `OrderService` is a high-level module. It creates and validates orders and initiates payment. It can do those things without knowing the details of charging a credit card or using PayPal.

- **Low-level modules**

    These handle concrete operations such as accessing data, processing payments, or writing logs. In the same system, `CreditCardPaymentProcessor` and `PayPalPaymentProcessor` take care of different payment methods. The overall order workflow lives in `OrderService`.

### **Abstractions, interfaces, and implementations** {#抽象-x-介面--x-實作}

- **Abstraction**

    An abstraction captures the behavior or properties you need and leaves the details to the implementation. It describes what an object does so the code using it can work with a common idea. A class, method, or property can all serve as an abstraction.

    ```tsx
    abstract class CoffeeMachine {
      // Declare an abstract method for subclasses to implement
      abstract makeCoffee(): string;
    }
    ```

- **Interface**

    An interface describes the methods and properties an object must provide. It sets out the contract, and the implementing classes supply the actual behavior.

    ```tsx
    interface CoffeeMaker {
      makeCoffee(): string;
    }
    ```

- **Implementation**

    The implementation is the code that makes the behavior happen. Once you've defined an abstraction, different classes can implement it in their own ways.

    ```tsx
    // EspressoMachine implements the CoffeeMaker interface
    class EspressoMachine implements CoffeeMaker {
      makeCoffee(): string {
        return 'Espresso is ready!';
      }
    }

    class FrenchPressMachine implements CoffeeMaker {
      makeCoffee(): string {
        return 'French Press coffee is ready!';
      }
    }

    // Use the implementations
    const espressoMachine = new EspressoMachine();
    console.log(espressoMachine.makeCoffee()); // Output: Espresso is ready!

    const frenchPressMachine = new FrenchPressMachine();
    console.log(frenchPressMachine.makeCoffee()); // Output: French Press coffee is ready!

    ```

<br/>

## **The dependency inversion principle (DIP)** {#依賴反轉原則dependency-inversion-principle-dip}

### **What is the dependency inversion principle?** {#什麼是依賴反轉原則dip}

With that vocabulary in place, let's look at the two parts of DIP, as explained in the course [SOLID Principles of Object-Oriented Design and Architecture](https://www.udemy.com/course/solid-principles-object-oriented-design-architecture).

1. **Keep high-level modules independent of concrete low-level modules. Both should depend on abstractions.**
2. **Details should depend on abstractions. The abstractions should be independent of the details.**

In everyday terms, the core business logic should go through a common contract to get work done. When an implementation detail changes, the logic can keep using the same contract.

Imagine you usually work remotely on a laptop. Then one day you have to work from your phone, and suddenly you have to rethink your whole workflow. Who wants to do that every time they switch devices? That's what it looks like when a high-level process depends directly on a low-level detail.

### **Why avoid a direct dependency on a low-level module?** {#為什麼不該讓高階模組直接依賴低階模組}

In an e-commerce system, `OrderService` handles orders, so it's the **high-level module**. `CreditCardPaymentProcessor` handles the details of taking a payment, so it's the **low-level module**. It's easy to start with something like this.

```tsx
class CreditCardPaymentProcessor {
  processPayment(amount: number): void {
    console.log(`Processing credit card payment of ${amount}`);
  }
}

class OrderService {
  private paymentProcessor: CreditCardPaymentProcessor;

  constructor() {
    this.paymentProcessor = new CreditCardPaymentProcessor();
  }

  placeOrder(amount: number): void {
    console.log('Placing order...');
    this.paymentProcessor.processPayment(amount);
  }
}

// Use OrderService to process an order
const orderService = new OrderService();
orderService.placeOrder(100);
```

**The dependency looks like this.**

```mermaid
classDiagram
    class CreditCardPaymentProcessor {
      +processPayment(amount: number) void
    }

    class OrderService {
      -paymentProcessor: CreditCardPaymentProcessor
      +placeOrder(amount: number) void
    }

    OrderService ..> CreditCardPaymentProcessor

```

**Where's the problem?**

- `OrderService` depends on a particular payment processor, much like the workflow that only works on one laptop. If you add PayPal, you have to go into `OrderService` and change how it chooses and uses the processor.

### **How do you follow the dependency inversion principle?** {#如何遵循依賴反轉原則}

Start by defining a `PaymentProcessor` interface. `OrderService` can use the method it defines, and each payment method can implement it in its own way.

```tsx
interface PaymentProcessor {
  process(amount: number): void;
}

class CreditCardPaymentProcessor implements PaymentProcessor {
  process(amount: number): void {
    console.log(`Processing credit card payment of ${amount}`);
  }
}

class PayPalPaymentProcessor implements PaymentProcessor {
  process(amount: number): void {
    console.log(`Processing PayPal payment of ${amount}`);
  }
}

class OrderService {
  private paymentProcessor: PaymentProcessor;

  constructor() {
    // We can switch the payment method here
    // const paypalProcessor = new PayPalPaymentProcessor();
    this.paymentProcessor = new CreditCardPaymentProcessor();
  }

  processOrder(amount: number): void {
    console.log('Order is being processed...');
    this.paymentProcessor.process(amount);
  }
}

// Use OrderService to process an order
const orderService1 = new OrderService();
orderService1.processOrder(100);
```

**Here's how the dependencies look now.**

```mermaid
classDiagram
    class PaymentProcessor {
      <<interface>>
      +process(amount: number) void
    }

    class CreditCardPaymentProcessor {
      +process(amount: number) void
    }

    class PayPalPaymentProcessor {
      +process(amount: number) void
    }

    class OrderService {
      -paymentProcessor: PaymentProcessor
      +processOrder(amount: number) void
    }

    PaymentProcessor <|.. CreditCardPaymentProcessor
    PaymentProcessor <|.. PayPalPaymentProcessor
    OrderService ..> PaymentProcessor
    OrderService ..> CreditCardPaymentProcessor : creates an instance

```

**What did the abstraction improve?**

- The order workflow calls the method defined by `PaymentProcessor`. To add PayPal, the low-level `PayPalPaymentProcessor` can implement that interface, and the order-processing method can continue making the same call.

**What's still missing?**

- `OrderService` still uses `new` to choose and build a payment processor. Switching to PayPal still means editing its constructor, so the class still depends on the concrete implementation. We've separated the logic that *uses* the processor. Now we need to move the logic that *creates* it.

<br/>

## **Inversion of control (IoC)** {#控制反轉inversion-of-control-ioc}

`OrderService` now uses the method defined by `PaymentProcessor`, but its constructor still picks and instantiates the payment processor. Whose job should that be?

> This is where **inversion of control (IoC)** comes in.

### **What is inversion of control?** {#什麼是控制反轉-ioc}

**Inversion of control (IoC)** means handing a responsibility the component used to control to something outside it. Here, we move the choice and creation of the payment processor out of `OrderService`. The service can focus on processing orders.

In this example, we'll use an IoC container to help with that job.

### **IoC containers** {#ioc-容器ioc-container}

So what's an **IoC container**? It's a tool for managing dependencies. When a component needs a concrete implementation, the container can create it from the application's configuration.

In the small example below, the container calls a registered factory function to create a payment processor. The code that assembles the application then passes that instance to `OrderService`.

### **Refactoring with IoC** {#使用-ioc-重構}

```tsx
// A minimal IoC container
class IoCContainer {
  private factories = new Map<string, () => PaymentProcessor>();

  // Register a factory function
  register(serviceName: string, factory: () => PaymentProcessor): void {
    this.factories.set(serviceName, factory);
  }

  // Call the registered factory to get a service instance
  resolve(serviceName: string): PaymentProcessor {
    const factory = this.factories.get(serviceName);
    if (!factory) {
      throw new Error(`Unregistered service: ${serviceName}`);
    }
    return factory();
  }
}

// Define the interface and its concrete implementations
interface PaymentProcessor {
  process(amount: number): void;
}

class CreditCardPaymentProcessor implements PaymentProcessor {
  process(amount: number): void {
    console.log(`Processing credit card payment of ${amount}`);
  }
}

class PayPalPaymentProcessor implements PaymentProcessor {
  process(amount: number): void {
    console.log(`Processing PayPal payment of ${amount}`);
  }
}

// The high-level OrderService depends on the interface
class OrderService {
  private paymentProcessor: PaymentProcessor;

  constructor(paymentProcessor: PaymentProcessor) {
    this.paymentProcessor = paymentProcessor;
  }

  processOrder(amount: number): void {
    console.log('Order is being processed...');
    this.paymentProcessor.process(amount);
  }
}

// Register a dependency with the IoC container
const container = new IoCContainer();
container.register('PaymentProcessor', () => new PayPalPaymentProcessor()); // This could also create a CreditCardPaymentProcessor

// Resolve the dependency and pass it to OrderService
const paymentProcessor = container.resolve('PaymentProcessor');
const orderService = new OrderService(paymentProcessor);
orderService.processOrder(100);
```

**What did we gain?**

- To use a different processor, change the factory function registered with the container. `OrderService` stays the same. The container handles registration and resolution, and the assembly code passes the resolved instance to the constructor.

### **How the responsibility shifts** {#流程控制責任的轉移}

Before the refactor, `OrderService` actively chose and created the `PaymentProcessor`. Now it receives the processor as an input. That shift in who controls the dependency is the inversion of control in this example.

**Here's the dependency flow before and after.**

- Before the refactor, the high-level module creates the low-level objects it needs.

```mermaid
classDiagram
    class HighLevelModule
    class LowLevelModule1
    class LowLevelModule2

    HighLevelModule --> LowLevelModule1 : creates directly
    HighLevelModule --> LowLevelModule2 : creates directly

```

- After the refactor, the assembly code registers factory functions, asks the container for an instance, and **injects** that instance into the high-level module.

```mermaid
classDiagram
    class HighLevelModule
    class AssemblyCode
    class IoCContainer
    class LowLevelModule1
    class LowLevelModule2

    AssemblyCode --> IoCContainer : registers factories and resolves a dependency
    AssemblyCode --> HighLevelModule : injects the dependency
    IoCContainer --> LowLevelModule1 : creates an instance
    IoCContainer --> LowLevelModule2 : creates an instance


```

### **IoC vs. DIP** {#ioc-和-dip-的差異}

The names sound similar, and the two ideas often show up together. They answer different questions.

1. **DIP asks what the code should depend on.**

    Business logic should talk to low-level modules, such as databases or payment services, through abstractions. Both sides depend on the contract.

2. **IoC asks who has control.**

    In our example, **dependency injection (DI)** moves control of object creation outside the high-level module. Using DI together with an interface lets this example follow DIP.

<br/>

## **Dependency injection (DI)** {#依賴注入dependency-injection-di}

In the previous section, the order service handed off control over creating its dependencies. **Dependency injection (DI)** is a common way to do that.

### **What is dependency injection?** {#什麼是依賴注入-di}

**Dependency injection** is a design pattern in which an object receives its dependencies from outside. In our example, the code that assembles the application chooses a `PaymentProcessor` and passes it to the service. The service can get straight to work.

DI helps implement DIP when the receiving code depends on an abstraction, as `OrderService` does with `PaymentProcessor`. If its parameter is typed as a concrete class, the dependency on that class remains even though the instance comes from outside.

### **How dependency injection relates to IoC** {#依賴注入與-ioc-的關係}

IoC is the broader idea of transferring control. DI applies that idea to dependencies by supplying them from the outside. The assembly code can inject them directly or use an IoC container to handle the wiring.

### **Common forms of dependency injection** {#常見的依賴注入方式}

There are a few common ways to supply a dependency. Which one fits depends on how the system is designed and what it needs.

**1. Constructor injection**

Constructor injection is the most common approach. The code that creates the object passes the dependency to its constructor, so the object has what it needs as soon as it exists.

```tsx
class OrderService {
  private paymentProcessor: PaymentProcessor;

  // Inject the dependency through the constructor
  constructor(paymentProcessor: PaymentProcessor) {
    this.paymentProcessor = paymentProcessor;
  }

  processOrder(amount: number): void {
    this.paymentProcessor.process(amount);
  }
}
```

**Advantages**

- Required dependencies are ready when the object is created.
- Unit tests can easily pass a mock or stub.

**2. Property injection**

With property injection, code sets a property after the object has been created. In this example, the assembly code sets a public property, and the service checks that it has been set before using it.

```tsx
class OrderService {
  // Inject the dependency through a property
  public paymentProcessor?: PaymentProcessor;

  processOrder(amount: number): void {
    if (!this.paymentProcessor) {
      throw new Error("No payment processor has been set");
    }
    this.paymentProcessor.process(amount);
  }
}

// Set the property in the assembly code
const orderService = new OrderService();
orderService.paymentProcessor = new PayPalPaymentProcessor();
```

**Advantage**

- You can supply the dependency after the object has been created.

**Drawbacks**

- There may be a gap between creation and injection. If something calls the object too soon, the dependency won't be ready.
- The object's setup is harder to reason about because it happens in more than one place.

**3. Method injection**

Here, the caller passes the dependency to a method. A setter like this one can swap out the dependency after the object has already been created.

```tsx
class OrderService {
  private paymentProcessor?: PaymentProcessor;

  // Inject the dependency through a method
  setPaymentProcessor(paymentProcessor: PaymentProcessor): void {
    this.paymentProcessor = paymentProcessor;
  }

  processOrder(amount: number): void {
    if (!this.paymentProcessor) {
      throw new Error("No payment processor has been set");
    }
    this.paymentProcessor.process(amount);
  }
}

// Call the method to inject the dependency
const orderService = new OrderService();
orderService.setPaymentProcessor(new PayPalPaymentProcessor());
orderService.processOrder(100);
```

**Advantages**

- A dependency can change at runtime.
- This works for cases where the object needs to switch implementations while it runs.

**Drawback**

- It can be harder to track where a dependency changed, especially if several parts of the application can call the setter.

<br/>

## **References** {#reference}

- [**An introduction to the dependency inversion principle**](https://www.jyt0532.com/2020/03/24/dip/)
- [**DI and IoC in .NET and C#**](https://medium.com/wenchin-rolls-around/%E6%B7%BA%E5%85%A5%E6%B7%BA%E5%87%BA-dependency-injection-ea672ba033ca)
- [**A practical introduction to dependency injection**](https://medium.com/wenchin-rolls-around/%E6%B7%BA%E5%85%A5%E6%B7%BA%E5%87%BA-dependency-injection-ea672ba033ca)
- [**A closer look at dependency injection**](https://old-oomusou.goodjack.tw/tdd/tdd-di/#)
- [**What is dependency injection, and when should you use it?**](https://www.freecodecamp.org/chinese/news/a-quick-intro-to-dependency-injection-what-it-is-and-when-to-use-it/)
