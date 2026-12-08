---
title: "Design Patterns: Simple Factory"
sidebar_label: "Simple Factory"
description: "What ordering bubble tea can teach us about the Simple Factory pattern, with a TypeScript example, trade-offs, and a comparison with Factory Method and Abstract Factory."
last_update:
  date: 2025-01-07
keywords: [Simple Factory Pattern, Factory Pattern, Factory Method, Abstract Factory, Design Patterns]
tags: [Design Patterns]
---

## **Introduction** {#前言}

Before I started learning design patterns, I had a vague idea that the **factory pattern** had something to do with creating objects. I figured it was just one pattern. As it turns out, “factory” covers a few related approaches, including **Simple Factory**, **Factory Method**, and **Abstract Factory**.

They differ in how they work, but they all grew out of the same question. How should we create objects? As the system grows and its requirements change, different answers make sense.

I'll start with Simple Factory, the most straightforward of the three. We'll look at what problem it solves, how it works, and what the trade-offs are. For now, let's order a drink.

## **Why use a simple factory?** {#簡單工廠模式的設計動機}

### **The trouble with creating objects by hand** {#手動創建物件的問題}

Imagine you walk into a tea shop and say, “I'd like a bubble tea!” Someone behind the counter makes it and hands you the finished drink. All you had to do was pick a drink. The shop handled the recipe and the ingredients.

Without a shop, you'd have to do the whole thing yourself every time you wanted a drink.

1. Get the milk tea powder, tapioca pearls, sugar, ice, and anything else you need.
2. Follow the recipe.
3. Clean up.

Sounds like a lot of work just to get a drink, doesn't it? Thank goodness for bubble tea shops. 🤣

In code, the obvious way to create an object is with `new`, as in `new BubbleTea()`. But if every caller needs to know how to configure and initialize the object, you end up with the same work scattered around the application.

Then suppose the shop switches from plastic cups to paper, or the owner decides that bubble tea should now be called “the chewy milky sip of your dreams.” If every caller knows the concrete class or repeats its setup, you may have to hunt down every `new BubbleTea()` to make the change. That makes the code fragile.

### **The simple factory solution** {#簡單工廠模式的解法}

> How can we loosen the coupling that comes from creating concrete objects directly?

Put object creation behind a **factory**. The caller tells the factory what kind of product it needs, and the factory selects the concrete class and returns an instance. The caller can get on with using the product without knowing its class name or how it was initialized.

When the recipe changes or a new product comes along, you can update the factory in one place. Code that uses the existing products can keep doing what it was doing.

Separating creation from use also supports the **single responsibility principle (SRP)**. The factory handles the setup, however involved it gets, and the caller focuses on what the application needs to do with the result.

<br/>

## **The idea and principles behind Simple Factory** {#簡單工廠模式的概念與原則}

### **The core idea** {#設計概念}

A simple factory collects object creation logic in one class. The caller passes a product type or some other input, and the factory uses that input to decide which instance to return.

### **Design principles** {#設計原則}

- **Single responsibility principle.** The factory handles creation, and the product handles its own behavior. Keeping those jobs separate makes the code easier to change.
- **Loose coupling.** A caller can use the returned object through a common product type. It doesn't need the concrete class name or its internal details, so existing callers can keep working as the set of products evolves.

## **Pattern structure** {#模式結構}

Here's how the pieces fit together in a class diagram.

```mermaid
classDiagram
    class Factory {
        +createProduct(type: string) Product
    }
    class Product {
        <<abstract>>
        +operation() void
    }
    class ConcreteProductA {
        +operation() void
    }
    class ConcreteProductB {
        +operation() void
    }

    Factory --> Product
    Product <|-- ConcreteProductA
    Product <|-- ConcreteProductB
```

### **Roles** {#角色}

- **Factory** creates a concrete product based on the argument it receives.
- **Product** is the abstract class that defines the behavior common to all products.
- **ConcreteProductA and ConcreteProductB** implement that behavior.

<br/>

## **Pseudocode and implementation** {#pseudocode-與實作範例}

Let's build a small factory that can return two kinds of products.

### **Pseudocode**

```
Class Factory:
    Static Method createProduct(type):
        If type == "A":
            Return new ProductA()
        Else if type == "B":
            Return new ProductB()
        Else:
            Throw Error("Invalid type")

Class Product:
    Abstract Method operation()

Class ProductA Extends Product:
    Method operation():
        Print "ProductA operation executed"

Class ProductB Extends Product:
    Method operation():
        Print "ProductB operation executed"

# Example
Factory.createProduct("A").operation()  # Output: ProductA operation executed
```

### **TypeScript implementation** {#typescript-實作}

```tsx
// Abstract product that defines the common behavior
abstract class Product {
  abstract operation(): void;
}

// Concrete product A
class ProductA extends Product {
  operation(): void {
    console.log("ProductA operation executed");
  }
}

// Concrete product B
class ProductB extends Product {
  operation(): void {
    console.log("ProductB operation executed");
  }
}

// Simple factory that chooses a product based on its argument
class Factory {
  static createProduct(type: string): Product {
    if (type === "A") {
      return new ProductA(); // Return an instance of ProductA
    } else if (type === "B") {
      return new ProductB(); // Return an instance of ProductB
    } else {
      throw new Error("Invalid product type"); // Reject an invalid product type
    }
  }
}

// Example
const productA = Factory.createProduct("A"); // Create a ProductA
productA.operation(); // Output: ProductA operation executed

const productB = Factory.createProduct("B"); // Create a ProductB
productB.operation(); // Output: ProductB operation executed
```

<br/>

## **Advantages and drawbacks of Simple Factory** {#簡單工廠模式的優缺點分析}

### **Advantages** {#優點}

1. **Simpler creation and looser coupling.** The caller passes an argument and gets an object back. It can use the product without creating a concrete class itself.
2. **One place to change how products are created.** When setup changes, you can adjust the factory instead of tracking down every caller.

### **Drawbacks** {#缺點}

1. **The factory itself doesn't follow the open–closed principle (OCP).** The principle calls for code that is open to extension and closed to modification. Here, every new product type means editing the existing factory, so that class becomes a place you keep having to revisit.
2. **The factory can grow unwieldy.** As the product list grows, `createProduct` can turn into a long chain of `if`/`else` or `switch` branches. In a large application, that makes it hard to change with confidence.

### **When it fits** {#適用與建議}

Simple Factory works well when an argument selects **one product at a time** and the set of products is small and fairly stable.

- **A drink ordering system** can return bubble tea, black tea, or green tea based on the customer's order. The caller gets a drink object and leaves preparation to the factory.
- **A reporting tool** can create a PDF or Excel report based on the requested format. The caller stays independent of the concrete report classes.

If all you need is a simpler way to create objects and a place to keep the setup logic, this pattern can save you some work.

> **When to consider another pattern**
>
> 1. If you have many product types or the list changes often, the factory can get too large to maintain comfortably.
> 2. If the application needs several matching products at once, consider Abstract Factory, where one factory provides a compatible family.

<br/>

## **Simple Factory compared with other patterns** {#簡單工廠模式與其他設計模式的比較}

### **Simple Factory vs. Factory Method** {#與工廠方法模式的比較}

- **Implementation.** A simple factory often uses a static method with a branch for each product. Factory Method puts creation behind a common creator type and lets concrete creators supply their own products.
- **Extensibility.** With Factory Method, you can add a new product and creator without editing the existing creator classes. That better fits the open–closed principle and lowers the risk of breaking existing behavior as the product list grows.

### **Simple Factory vs. Abstract Factory** {#與抽象工廠模式的比較}

- **Scope.** A simple factory returns one product at a time. An abstract factory creates a **family of related products**. In a UI, each theme can have its own set of matching buttons and input fields.
- **Flexibility.** Abstract Factory accommodates multiple product families, at the cost of a more involved design. Simple Factory is easier to follow when there are only a few products and they rarely change.

## **References** {#reference}

- [**Factory patterns are a family, not a single pattern**](https://www.youtube.com/watch?v=i5hulSvMalc&list=PLaQXtukllyMIgrCDxyr3StMHyUGVepmsv&index=1&ab_channel=EfficLab%E4%B8%AD%E6%96%87)
- [**Graphic Design Patterns: Simple Factory**](https://design-patterns.readthedocs.io/zh-cn/latest/creational_patterns/simple_factory.html#id6)
