---
title: "Design Patterns: Factory Method"
sidebar_label: "Factory Method"
description: "See how Factory Method keeps object creation extensible. Follow TypeScript examples for logistics and notifications, then compare the trade-offs with Simple Factory, Abstract Factory, Builder, and Prototype."
last_update:
  date: 2025-02-06
keywords: [Factory Method Pattern, Factory Pattern, Abstract Factory, Design Patterns]
tags: [Design Patterns]
---

## **Introduction** {#前言}

When you start learning design patterns, the first “factory” you meet is often **Simple Factory**. If you've read the previous article, this will sound familiar. Here's a quick refresher.

> Simple Factory puts object creation in one class. Callers ask that factory for an object instead of instantiating a concrete product with `new`.

That has two benefits.

1. **Looser coupling.** The caller can request a product without knowing the details of its concrete class.
2. **One place for creation logic.** When product setup changes, the factory is where you make the change. Existing callers can keep using it.

That works well until the product list starts growing. More products mean more `if`/`else` or `switch` branches, and one tidy factory can turn into a maze. Each time we add a product, we have to edit the factory, which goes against the **open–closed principle (OCP)** and risks breaking the code for existing products.

Take this example.

```ts
class Factory {
  static createProduct(type: string): Product {
    if (type === "A") {
      return new ProductA();
    } else if (type === "B") {
      return new ProductB();
    } else {
      throw new Error("Invalid product type");
    }
  }
}
```

Adding `ProductC` means going back to `Factory` and adding another branch. Every change touches code that's already handling the existing products.

What if we could add a new product and leave those branches alone? That's the problem the **Factory Method** pattern tackles.

<br/>

## **Why a simple factory can become a problem** {#動機與問題背景}

### **When a simple factory stops being simple** {#當簡單工廠不再簡單時}

Imagine you're building a logistics system. At first, the only option is delivery by **truck**, so most of the code revolves around one class, `Truck`.

```ts
class Truck {
  deliver() {
    console.log("Cargo delivered by truck");
  }
}

// The simple factory creates a truck
class LogisticsFactory {
  static createTransport(): Truck {
    return new Truck();
  }
}

// The caller gets a transport from the factory
const transport = LogisticsFactory.createTransport();
transport.deliver();
```

Everything works until a **shipping company** asks to partner with you and wants the system to support delivery by **ship**.

What would you do? The first thing I'd try is adding a `Ship` branch to `LogisticsFactory`.

```ts
class Ship {
  deliver() {
    console.log("Cargo delivered by ship");
  }
}

class LogisticsFactory {
  static createTransport(type: string) {
    if (type === "truck") {
      return new Truck();
    } else if (type === "ship") {
      return new Ship();
    } else {
      throw new Error("Unknown transport type");
    }
  }
}

// Pass the transport type to the factory
const transport = LogisticsFactory.createTransport("ship");
transport.deliver(); // Cargo delivered by ship
```

That gets the job done for now. But did you spot the catch? We had to change `LogisticsFactory` to add a product. That's exactly what the open–closed principle warns us about.

### **🚨 The simple factory's if-else hell** {#-簡單工廠的-if-else-地獄}

The system takes off. Soon the boss wants to support even more kinds of transport.

- 🚢 **Cargo ships**
- 🚆 **Trains**
- ✈️ **Airplanes**

Now `LogisticsFactory` starts to look like this. The product class definitions are omitted here.

```ts
class LogisticsFactory {
  static createTransport(type: string) {
    if (type === "truck") {
      return new Truck();
    } else if (type === "ship") {
      return new Ship();
    } else if (type === "cargo-ship") {
      return new CargoShip();
    } else if (type === "train") {
      return new Train();
    } else if (type === "airplane") {
      return new Airplane();
    } else {
      throw new Error("Unknown transport type");
    }
  }
}
```

Every new transport type sends us back into `LogisticsFactory`. The list keeps growing, the branches get harder to follow, and a change for one type can break another. At this rate, every new option will turn into a headache. That's the mess **Factory Method** is meant to help us avoid.

<br/>

## **How Factory Method solves the problem** {#工廠方法模式的解決方案}

### **When we need a more flexible factory** {#當我們需要更靈活的工廠}

Right now, the one big factory owns the creation logic for every kind of transport. To extend it, we have to edit its branching logic. The open–closed principle gives us a different goal. Make it possible to add a transport type without reopening that existing logic.

> Move transport creation into separate creators. Each can handle the transport it knows how to create.

That way, a new transport gets its own creation logic. The existing creators can stay as they are.

### **Introducing a creator abstraction** {#將工廠抽象化}

Start with an abstract class or interface that the creators share. Each concrete creator implements the same factory method and decides which kind of transport to return.

- **Easier to extend.** Add a concrete creator for a new transport type. The other creators keep working as before.
- **Looser coupling.** Code that uses the shared creator type can work without knowing which concrete transport it will get.

Let's refactor the logistics example to see what that looks like.

### **Refactoring Simple Factory into Factory Method** {#重構簡單工廠模式--工廠方法模式}

**1️⃣ Define the abstract product**  
All types of transport share a `Transport` contract. Whether the instance is a `Truck` or a `Ship`, callers can use `deliver()`.

```ts
// Abstract product. All transport types implement deliver().
abstract class Transport {
  abstract deliver(): void;
}
```

**2️⃣ Define the concrete products**  
Give each type of transport its own class, and have each one extend `Transport`.

```ts
// Concrete product for delivery by truck
class Truck extends Transport {
  deliver() {
    console.log("🚚 Cargo delivered by truck");
  }
}

// Concrete product for delivery by ship
class Ship extends Transport {
  deliver() {
    console.log("🚢 Cargo delivered by ship");
  }
}
```

New transport types can provide their own delivery behavior while keeping the same contract.

**3️⃣ Define the abstract creator**  
Instead of asking one `LogisticsFactory` to make every decision, give concrete creators a factory method they can implement.

```ts
// Abstract creator that declares the factory method
abstract class Logistics {
  abstract createTransport(): Transport;
}
```

The base `Logistics` class declares `createTransport()`. Subclasses decide what that method returns.

**4️⃣ Define the concrete creators**  
Each creator implements `createTransport()` for its kind of delivery.

```ts
// Concrete creator for road logistics
class RoadLogistics extends Logistics {
  createTransport(): Transport {
    return new Truck(); // Return a truck
  }
}

// Concrete creator for sea logistics
class SeaLogistics extends Logistics {
  createTransport(): Transport {
    return new Ship(); // Return a ship
  }
}
```

To add an airplane, you can add the product and a creator for it, then select the new creator where you wire the application together. The existing delivery workflow can stay the same. That's the open–closed principle at work here.

**5️⃣ Use the factory method from the client**  
The delivery workflow accepts a `Logistics` instance, asks it for a transport, and calls `deliver()`.

```ts
// Run the delivery workflow
function startDelivery(logistics: Logistics) {
  const transport = logistics.createTransport();
  transport.deliver();
}

// Choose which concrete creator to use
startDelivery(new RoadLogistics()); // 🚚 Cargo delivered by truck
startDelivery(new SeaLogistics());  // 🚢 Cargo delivered by ship
```

`startDelivery` depends on `Logistics` and the `Transport` it returns. The code that assembles the application chooses `RoadLogistics` or `SeaLogistics`. The delivery workflow itself can run without knowing about `Truck` or `Ship`.

<br/>

## **The ideas behind Factory Method** {#工廠方法模式的核心概念}

### **The core idea** {#設計概念}

Factory Method hands the decision about which product to create to the concrete creator. In our example, `new` is still there. It lives in the concrete creators instead of being scattered through the delivery logic.

You might ask, “Didn't we just move `new` somewhere else?” Yes, and the new location is what matters. `RoadLogistics` and `SeaLogistics` can each change how they build a transport without changing the other's creation logic. When you add a new product and creator, the delivery workflow can keep using the same `Transport` contract.

Here's how the pieces come together.

1. **Define the creator.** Give the common creator type a factory method such as `createTransport`. The method declares the product contract, and the concrete creator decides what to return.
2. **Implement the concrete creators.** Each one implements `createTransport` for the product it supplies, such as `Truck` or `Ship`.
3. **Give products a common contract.** The products implement the same interface or extend the same base class, here `Transport`.
4. **Have the workflow use the abstraction.** The code that needs a product asks the creator for it. To use a new product, choose the new concrete creator in the code that assembles the application.

### **Design principles** {#設計原則}

- **Open–closed principle (OCP)**

    > Code should be open to extension and closed to modification. In this example, the simple factory needs a new branch in `LogisticsFactory` to handle airplanes. With Factory Method, you can add `Airplane` and `AirLogistics`, then select them in the assembly code. The other creators and the delivery workflow don't need changes.

- **Dependency inversion principle (DIP)**

    > High-level code and low-level details should both depend on abstractions. If `Logistics` called `new Truck()` itself, it would depend on the concrete `Truck` class. Here, the shared workflow uses `Transport`, so adding another product doesn't tie that workflow to another concrete class.

## **Pattern structure** {#模式結構}

Here's the structure in a UML class diagram.

```mermaid
classDiagram
    class Creator {
        <<abstract>>
        + createProduct() Product
    }

    class ConcreteCreatorA {
        + createProduct() ConcreteProductA
    }

    class ConcreteCreatorB {
        + createProduct() ConcreteProductB
    }

    class Product {
        <<abstract>>
        + operation() void
    }

    class ConcreteProductA {
        + operation() void
    }

    class ConcreteProductB {
        + operation() void
    }

    Creator <|-- ConcreteCreatorA
    Creator <|-- ConcreteCreatorB
    Creator --> Product
    Product <|-- ConcreteProductA
    Product <|-- ConcreteProductB

```

### **Roles** {#角色}

- **Product** defines the behavior common to all products. It can be an interface or an abstract class.
- **ConcreteProduct** implements that behavior. Think of phones that all offer the same basic functions but do some things differently.
- **Creator** declares the factory method, called `createProduct` here. Its return type is the product abstraction. In this diagram, the concrete creators implement the method.
- **ConcreteCreator** supplies one kind of product. It's like ordering coffee at a café. Pick the right shop and let it handle the brewing.

<br/>

## **Pseudocode and implementation** {#pseudocode-與實作範例}

We used logistics to see why the pattern exists. For a second example, let's build a **notification system** with three delivery channels.

- 📧 **Email**
- 📱 **SMS**
- 🔔 **Push notifications**

Each channel has its own delivery logic. Email might use an SMTP server, SMS might call a carrier API, and push notifications might use a push service. We'd like to add another channel later without rewriting the logic that sends an alert.

### **Pseudocode**

Let's sketch the notification system before we write the TypeScript.

**1️⃣ Define the abstract product**

The abstract `Notification` class requires every channel to provide `send()`.

```
Class Notification:
    Abstract Method send()
```

**2️⃣ Define the concrete products**

Each notification class extends `Notification` and implements `send()`.

```
Class EmailNotification Extends Notification:
    Method send():
        Print "📧 Email sent!"

Class SMSNotification Extends Notification:
    Method send():
        Print "📱 SMS sent!"

Class PushNotification Extends Notification:
    Method send():
        Print "🔔 Push notification sent!"
```

**3️⃣ Define the abstract creator**

`NotificationFactory` declares `createNotification()`. Each subclass can choose which notification it returns.

```
Class NotificationFactory:
    Abstract Method createNotification()
```

**4️⃣ Define the concrete creators**

Give each notification channel a factory that creates its product.

```
Class EmailNotificationFactory Extends NotificationFactory:
    Method createNotification():
        Return new EmailNotification()

Class SMSNotificationFactory Extends NotificationFactory:
    Method createNotification():
        Return new SMSNotification()

Class PushNotificationFactory Extends NotificationFactory:
    Method createNotification():
        Return new PushNotification()
```

**5️⃣ Use the factory from the client**

`sendAlert` accepts a `NotificationFactory`, calls its factory method, and sends the notification it gets back.

```
Function sendAlert(factory: NotificationFactory):
    notification = factory.createNotification()
    notification.send()

sendAlert(new EmailNotificationFactory())  # 📧 Email sent!
sendAlert(new SMSNotificationFactory())    # 📱 SMS sent!
sendAlert(new PushNotificationFactory())   # 🔔 Push notification sent!
```

### **TypeScript implementation** {#typescript-實作}

Here's the same example in TypeScript. The `export {}` makes the file a module, so this `Notification` class can coexist with the browser's global type of the same name.

```ts
export {};

// Abstract product that defines the notification behavior
abstract class Notification {
  abstract send(): void;
}

// Concrete product for email notifications
class EmailNotification extends Notification {
  send(): void {
    console.log("📧 Email sent!");
  }
}

// Concrete product for SMS notifications
class SMSNotification extends Notification {
  send(): void {
    console.log("📱 SMS sent!");
  }
}

// Concrete product for push notifications
class PushNotification extends Notification {
  send(): void {
    console.log("🔔 Push notification sent!");
  }
}

// Abstract creator that declares createNotification()
abstract class NotificationFactory {
  abstract createNotification(): Notification;
}

// Concrete creator for email notifications
class EmailNotificationFactory extends NotificationFactory {
  createNotification(): Notification {
    return new EmailNotification();
  }
}

// Concrete creator for SMS notifications
class SMSNotificationFactory extends NotificationFactory {
  createNotification(): Notification {
    return new SMSNotification();
  }
}

// Concrete creator for push notifications
class PushNotificationFactory extends NotificationFactory {
  createNotification(): Notification {
    return new PushNotification();
  }
}

// Define the workflow for sending an alert
function sendAlert(factory: NotificationFactory) {
  const notification = factory.createNotification();
  notification.send();
}

// Choose a different factory for each notification channel
sendAlert(new EmailNotificationFactory());  // 📧 Email sent!
sendAlert(new SMSNotificationFactory());    // 📱 SMS sent!
sendAlert(new PushNotificationFactory());   // 🔔 Push notification sent!
```

:::tip[How would we add another notification channel?]
To support **WhatsApp**, add a `WhatsAppNotification` product and a `WhatsAppNotificationFactory` creator.
:::

**The new product**

```ts
class WhatsAppNotification extends Notification {
  send(): void {
    console.log("💬 WhatsApp message sent!");
  }
}
```

**The new creator**

```ts
class WhatsAppNotificationFactory extends NotificationFactory {
  createNotification(): Notification {
    return new WhatsAppNotification();
  }
}
```

Callers can use the new factory with the same `sendAlert` function.

```ts
sendAlert(new WhatsAppNotificationFactory()); // 💬 WhatsApp message sent!
```

<br/>

## **Advantages and drawbacks of Factory Method** {#工廠方法模式的優缺點分析}

### **Advantages** {#優點}

1. **It supports the open–closed principle (OCP).**
   - Add a new concrete product and creator without rewriting the existing creators or the code that uses the shared product contract.
2. **It supports the single responsibility principle (SRP).**
   - The creator handles how the product is obtained. The client handles what to do with it. Those two parts of the program can change independently.
3. **It loosens coupling and supports the dependency inversion principle (DIP).**
   - Code that uses the product can depend on the common contract. Changes to a concrete product need less coordination with that code, as long as it still honors the contract.
4. **It gives you a place to manage how objects are obtained.**
   - If the application frequently needs database connections, file handles, or network resources, a factory method such as `createInstance()` can get an existing object from a pool. Reusing an object saves the cost of creating one on every call.

### **Drawbacks** {#缺點}

1. **It adds classes and indirection.**
   - In this design, each new product comes with another creator. If you already have a large number of products, the extra classes add up quickly.
   - Compared with Simple Factory, there's more structure to follow. If the abstractions are poorly chosen, you can also end up duplicating creation logic across creators.

### **When it fits** {#使用時機}

Factory Method is a good candidate when:

1. **The concrete object or how it's created may change.** A notification channel or a UI component can vary while the code that uses it stays the same.
2. **You expect to add more product types.** An e-commerce system might add a new payment option alongside `CreditCardPayment`, `PayPalPayment`, and `ApplePayPayment`.
3. **You want one place to decide how to obtain a particular kind of resource.** A creator can coordinate with a pool when dealing with resources such as database connections. The pool still needs a way to get the resource back.

It may be a poor fit when:

1. **There are only a few fixed product types.** If the system will only ever use `Truck` and `Ship`, a simple factory may be enough.
2. **Performance requirements are especially tight.** If object creation is a bottleneck, measure the cost of the extra call in your own workload before choosing the design.
3. **Several related products must work together.** Abstract Factory gives you a common factory for a family of compatible products.

<br/>

## **Factory Method compared with other patterns** {#工廠方法模式與其他設計模式的比較}

### **Factory Method vs. Simple Factory** {#工廠方法模式-vs-簡單工廠模式}

| **Feature** | **Factory Method** | **Simple Factory** |
| --- | --- | --- |
| **Open–closed principle** | ✅ Extend the system without editing existing creators | ❌ Add a branch to the existing factory for a new product type |
| **Extensibility** | Add a product and creator, then wire them in | Modify the central factory for each new product type |
| **When to use it** | Product types change often and existing workflows should stay stable | There are a few product types and the list rarely changes |
| **Implementation** | Concrete creators supply their products through a shared method | One factory class handles the product choices |

Choose Factory Method if you expect the product list to grow and want to leave existing creators alone. Adding `WhatsAppNotification` to the notification example doesn't require changing any of the existing factories.

Choose Simple Factory if the set of products is small and stable. A factory that handles two or three database connection types, such as `MySQLConnection` and `PostgreSQLConnection`, may be easier to maintain.

### **Factory Method vs. Abstract Factory** {#工廠方法模式-vs-抽象工廠模式}

| **Feature** | **Factory Method** | **Abstract Factory** |
| --- | --- | --- |
| **Scope** | Variants of one product type, such as `Truck` and `Ship` | Families of related products, such as `MacOSButton` and `MacOSTextBox` |
| **Extensibility** | Add another product and its creator | Add a whole family of matching products |
| **Design** | A concrete creator supplies a product through a shared method | A factory has methods for creating the related products in a family |
| **Complexity** | 🟠 Moderate | 🔴 Higher because there are several product types |

Factory Method fits when a single product abstraction has several implementations. For example, a file parser could have a creator for each of `CSVParser`, `JSONParser`, and `XMLParser`.

Abstract Factory fits when the products are meant to work together. A UI framework might offer matching buttons and text boxes for macOS and for Windows. Choose `MacOSFactory` and you get `MacOSButton` and `MacOSTextBox`, both with the same styling.

### **Factory Method vs. Builder** {#工廠方法模式-vs-建造者模式-builder-pattern}

| **Feature** | **Factory Method** | **Builder** |
| --- | --- | --- |
| **Focus** | Which concrete product to return | How to assemble a product step by step |
| **When to use it** | The caller needs to choose one product through a common contract | The product has several parts or needs a sequence of construction steps |
| **Example** | Return a `Truck` or a `Ship` | Build a `House` with windows, doors, and a roof |

### **Factory Method vs. Prototype** {#工廠方法模式-vs-原型模式-prototype-pattern}

| **Feature** | **Factory Method** | **Prototype** |
| --- | --- | --- |
| **Core idea** | Let the concrete creator choose which product to return | Create an object by copying an existing one |
| **When to use it** | You need to choose among concrete product classes | You need to create objects that share an existing configuration |
| **Design** | Use a shared creator with concrete implementations of its factory method | Clone a prototype object |

Factory Method is useful if the result might need to be one of several concrete classes, such as `Truck` or `Ship`.

Prototype is useful when you already have a configured object and want more like it. In a game, for example, you could call `clone()` on a configured enemy to create another with similar properties.

<br/>

## **References** {#reference}

- [**Factory patterns are a family, not a single pattern**](https://www.youtube.com/watch?v=i5hulSvMalc&list=PLaQXtukllyMIgrCDxyr3StMHyUGVepmsv&index=1&ab_channel=EfficLab%E4%B8%AD%E6%96%87)
- [**What is Factory Method?**](https://www.youtube.com/watch?v=N_EN_qLAh1E&list=PLV5qT67glKSFAhREF8DpbN6fn3VFSr8J7&index=12&t=1s&ab_channel=%E5%9B%BE%E7%81%B5%E6%98%9F%E7%90%83TuringPlanet)
- [**The Factory Method Pattern Explained and Implemented in Java | Creational Design Patterns | Geekific**](https://www.youtube.com/watch?v=EdFq_JIThqM&ab_channel=Geekific)
- [**Refactoring Guru - Factory Method**](https://refactoring.guru/design-patterns/factory-method)
- [**Design Pattern(4) - Factory Method**](https://www.jyt0532.com/2017/04/28/factory-method/)
