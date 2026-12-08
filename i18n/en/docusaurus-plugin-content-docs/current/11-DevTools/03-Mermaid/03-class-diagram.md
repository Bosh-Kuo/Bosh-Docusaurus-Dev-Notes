---
title: Mermaid - Class Diagram
sidebar_label: "Class Diagram"
description: Learn how to draw class diagrams in Mermaid, with practical examples of classes, attributes, methods, and the relationships between them.
last_update:
  date: 2024-06-23
keywords: [Developer Tools, Mermaid, Class Diagram]
tags: [Developer Tools, Mermaid]
---

> The examples in these notes come from [**Mermaid's class diagram documentation**](https://mermaid.js.org/syntax/classDiagram.html).

A **class diagram** is one of the most common diagrams in the **Unified Modeling Language (UML)**. It shows the classes in a system, their **attributes** and **methods**, and how they relate through **inheritance**, **composition**, **aggregation**, or **association**. Class diagrams are a key part of **object-oriented modeling**. You can use them to sketch an application's structure, model its data in detail, or turn a design into code.

These notes walk through Mermaid's class diagram syntax, with examples you can use to define classes, add attributes and methods, and show how the classes fit together. Having that structure in a diagram makes the design easier to see and work with.

## **Syntax** {#語法-syntax}

### **Classes** {#類別-class}

In UML, a class represents a kind of object or entity in the system. In a class diagram, each class has three sections.

1. **Name.** The class name starts with a capital letter and appears centered in bold. This section can also include an optional annotation describing the class.
2. **Attributes.** Attribute names are left-aligned and start with a lowercase letter.
3. **Methods.** Operations the class can perform are also left-aligned and start with a lowercase letter.

Here's what that looks like for a bank account.

```mermaid
classDiagram
    class BankAccount {
        +String owner
        +Bigdecimal balance
        +deposit(amount)
        +withdrawal(amount)
    }

```

```md
classDiagram
    class BankAccount {
        +String owner
        +Bigdecimal balance
        +deposit(amount)
        +withdrawal(amount)
    }
```


<br/>


## **Defining a Class** {#定義類別-define-a-class}

- Use the `class` keyword to define a class by name, as in `class Animal`.
- Define two classes through their relationship. For example, `Vehicle <|-- Car` defines both classes and shows that `Car` inherits from `Vehicle`.

```mermaid
classDiagram
    class Animal
    Vehicle <|-- Car
```

```md
classDiagram
    class Animal
    Vehicle <|-- Car
```



### **Class Labels** {#類別標籤-class-labels}

- **Adding a label.** Use the following syntax to give a class a label.

    ```mermaid
    classDiagram
        class Animal["Animal with a label"]
        class Car["Car with *! symbols"]
        Animal --> Car
    ```

    ```md
    classDiagram
        class Animal["Animal with a label"]
        class Car["Car with *! symbols"]
        Animal --> Car
    ```

- **Escaping special characters.** You can also use backticks to escape special characters in a label.

    ```mermaid
    classDiagram
        class `Animal Class!`
        class `Car Class`
        `Animal Class!` --> `Car Class`
    ```

    ```md
    classDiagram
        class `Animal Class!`
        class `Car Class`
        `Animal Class!` --> `Car Class`
    ```


<br/>


## **Defining Class Members** {#定義類別的成員-defining-members-of-a-class}

UML has notation for class members, such as attributes and methods, and for extra details about those members.

Mermaid looks for **parentheses** to tell attributes and methods apart.

- A member with parentheses is a method.
- A member without parentheses is an attribute.

Mermaid gives you two ways to define class members. Both produce the same diagram.

- **Using a colon (`:`).**
  Put a colon after the class name, followed by the member. This is handy when adding one member at a time.

    ```mermaid
    classDiagram
    class BankAccount
    BankAccount : +String owner
    BankAccount : +BigDecimal balance
    BankAccount : +deposit(amount)
    BankAccount : +withdrawal(amount)    
    ```

    ```md
    classDiagram
    class BankAccount
    BankAccount : +String owner
    BankAccount : +BigDecimal balance
    BankAccount : +deposit(amount)
    BankAccount : +withdrawal(amount)    
    ```

- **Using braces (`{}`).**
  Put the members inside braces to define several at once.

    ```mermaid
    classDiagram
    class BankAccount{
        +String owner
        +BigDecimal balance
        +deposit(amount)
        +withdrawal(amount)
    }

    ```

    ```md
    classDiagram
    class BankAccount{
        +String owner
        +BigDecimal balance
        +deposit(amount)
        +withdrawal(amount)
    }    
    ```


### **Return Types** {#回傳型別-return-type}

Put the return type after the method signature, as in `+withdrawal(amount) int`.

Here's the bank account example with return types on both methods.

    ```mermaid
    classDiagram
    class BankAccount{
        +String owner
        +BigDecimal balance
        +deposit(amount) bool
        +withdrawal(amount) int
    }

    ```

    ```md
    classDiagram
    class BankAccount{
        +String owner
        +BigDecimal balance
        +deposit(amount) bool
        +withdrawal(amount) int
    }
    ```

### **Generic Types** {#泛型-generic-types}

You can use generics in class definitions, class members, and return types. To write a generic type argument in Mermaid, wrap it in **tildes (`~`)**.

Mermaid supports nested types such as `List<List<int>>`, but it **doesn't support commas in generic types** such as `List<List<K, V>>`.

:::caution
A generic argument in a class definition is separate from the class name. When another part of the diagram refers to that class, leave off the part between the tildes. For example, refer to `class Square~Shape~` as `Square`. This also means you can't define two classes with the same name and different generic arguments.

:::

    ```mermaid
    classDiagram
    class Square~Shape~{
        int id
        List~int~ position
        setPoints(List~int~ points)
        getPoints() List~int~
    }

    Square : -List~string~ messages
    Square : +setMessages(List~string~ messages)
    Square : +getMessages() List~string~
    Square : +getDistanceMatrix() List~List~int~~

    ```

    ```md
    classDiagram
    class Square~Shape~{
        int id
        List~int~ position
        setPoints(List~int~ points)
        getPoints() List~int~
    }

    Square : -List~string~ messages
    Square : +setMessages(List~string~ messages)
    Square : +getMessages() List~string~
    Square : +getDistanceMatrix() List~List~int~~
    ```

### **Visibility and Encapsulation** {#可見性-visibility---封裝性}

To show a class member's visibility, add one of these optional symbols before its name.

| Symbol | Visibility |
| ---- | --------------------------- |
| `+`  | Public |
| `-`  | Private |
| `#`  | Protected |
| `~`  | Package or internal |

Mermaid also has modifiers for properties of methods and fields, such as whether a method is **abstract** or **static**.

**Method modifiers**

Put the modifier after the method or, if you specify a return type, after that type.

| **Modifier** | **Meaning** | **Examples** |
| ---------- | ------------------------------ | ------------------------------------------------------ |
| `*`        | **Abstract method** | `someAbstractMethod()*` or `someAbstractMethod() int*` |
| `$`        | **Static method** | `someStaticMethod()$` or `someStaticMethod() String$` |

---

**Field modifiers**

Put `$` at the end of a field name to mark it as **static**.

| **Modifier** | **Meaning** | **Example** |
| ---------- | --------------------------- | ------------------- |
| `$`        | **Static field** | `String someField$` |



<br/>


## **Defining Relationships** {#定義類別關係-defining-relationships}

**Syntax**

```
[ClassA][Arrow][ClassB]
```

Mermaid supports eight types of UML class relationships.

| Notation | Relationship | Appearance |
| --------------------------------- | ---------------- | ---------------- |
| `Superclass <\|-- Subclass` | Inheritance | Solid line with a hollow arrowhead |
| `Whole *-- Part` | Composition | Solid line with a filled diamond |
| `Whole o-- Part` | Aggregation | Solid line with a hollow diamond |
| `Source --> Target` | Association | Solid line with a filled arrowhead |
| `EndpointA -- EndpointB` | Link (solid) | Solid line |
| `Dependent ..> Dependency` | Dependency | Dashed line with a filled arrowhead |
| `ImplementingClass ..\|> Interface` | Realization | Dashed line with a hollow arrowhead |
| `EndpointA .. EndpointB` | Link (dashed) | Dashed line |

### **Inheritance** {#繼承-inheritance}

- **Notation** — `A <|-- B`
- **Direction.** The arrowhead points to the **superclass**, with its open end facing the **subclass**.
- **Meaning.** B **inherits from** A. B is a kind of A.
- **Examples**
  - `Animal <|-- Dog`. A dog is an animal.
  - `Vehicle <|-- Car`. A car is a vehicle.

    ```mermaid
    classDiagram
        Animal <|-- Dog
        Vehicle <|-- Car
    ```

    ```md
    classDiagram
        Animal <|-- Dog
        Vehicle <|-- Car
    ```

### **Composition** {#組合-composition}

- **Notation** — `A *-- B`
- **Direction.** The **filled diamond** sits at the **whole** end of the line connecting it to the **part**.
- **Meaning.** A **owns** B, and B **can't exist independently**. If A goes away, B goes with it. This is a strong relationship.
- **Examples**
  - `House *-- Room`. A house has rooms. If the house is gone, its rooms are gone too.
  - `Car *-- Engine`. This model treats the engine as a part whose lifetime is managed by the car.

    ```mermaid
    classDiagram
        House *-- Room
        Car *-- Engine
    ```

    ```md
    classDiagram
        House *-- Room
        Car *-- Engine
    ```

### **Aggregation** {#聚合-aggregation}

- **Notation** — `A o-- B`
- **Direction.** The **hollow diamond** sits at the **whole** end of the line connecting it to the **part**.
- **Meaning.** A **owns** B, but B **can exist independently**. If A goes away, B can still exist. This is a weak relationship.
- **Examples**
  - `Team o-- Player`. A team has multiple players, but those players can switch teams.
  - `Library o-- Book`. A library owns books, but the books could belong to another library instead.

    ```mermaid
    classDiagram
        Team o-- Player
        Library o-- Book
    ```

    ```md
    classDiagram
        Team o-- Player
        Library o-- Book
    ```

### **Association** {#關聯-association}

- **Notation** — `A --> B`
- **Direction.** The arrow points to the **associated class**.
- **Meaning.** A and B are **related**, but the relationship is weaker than composition or aggregation. Each can exist independently.
- **Examples**
  - `Student --> Course`. A student enrolls in a course. The course still exists if the student drops it.
  - `Doctor --> Patient`. A doctor treats a patient. If the patient switches doctors, both still exist independently.

    ```mermaid
    classDiagram
        Student --> Course
        Doctor --> Patient
    ```

    ```md
    classDiagram
        Student --> Course
        Doctor --> Patient
    ```

### **Solid Link** {#連結-link---solid}

- **Notation** — `A -- B`
- **Direction.** The link has no specific direction.
- **Meaning.** A and B are **connected**, typically without a clear direction. Think of a friendship or two objects that interact both ways.
- **Examples**
  - `Friend -- Friend`. Friends are connected to each other.
  - `City -- Road`. A city and a road are connected without an obvious direction.

    ```mermaid
    classDiagram
        Friend -- Friend
        City -- Road
    ```

    ```md
    classDiagram
        Friend -- Friend
        City -- Road
    ```

### **Dependency** {#依賴-dependency}

- **Notation** — `A ..> B`
- **Direction.** The arrow points to the **class being depended on**.
- **Meaning.** A **depends on** B. A uses B temporarily and has no ownership of it.
- **Examples**
  - `Car ..> Fuel`. A car needs fuel, but the fuel doesn't belong to the car.
  - `Printer ..> Ink`. A printer needs ink, which you can replace when it runs out.

    ```mermaid
    classDiagram
        Car ..> Fuel
        Printer ..> Ink
    ```

    ```md
    classDiagram
        Car ..> Fuel
        Printer ..> Ink
    ```

### **Realization** {#實作-realization}

- **Notation** — `A ..|> B`
- **Direction.** The arrow points to the **interface being implemented**.
- **Meaning.** A **implements** B. This usually describes the relationship between a concrete class and its interface.
- **Examples**
  - `Bird ..|> Flyable`. A bird implements the `Flyable` interface.
  - `Car ..|> Drivable`. A car implements the `Drivable` interface.

    ```mermaid
    classDiagram
        Flyable <|.. Bird
        Drivable <|.. Car
    ```

    ```md
    classDiagram
        Flyable <|.. Bird
        Drivable <|.. Car
    ```

### **Dashed Link** {#虛線連結link---dashed}

- **Notation** — `A .. B`
- **Direction.** The dashed line has no direction and shows a loose connection.
- **Meaning.** Use it for a **loose association**, such as a note about a class or a conceptual relationship between classes. The objects themselves don't necessarily interact.
- **Examples**
  - `Movie .. Director`. A movie is associated with a director, but it doesn't depend on one particular director to exist.
  - `Student .. Scholarship`. A scholarship relates to a student, but the student doesn't have to receive one.

    ```mermaid
    classDiagram
        Movie .. Director
        Student .. Scholarship
    ```

    ```md
    classDiagram
        Movie .. Director
        Student .. Scholarship
    ```


<br/>


## **Labeling Relationships** {#類別關係的標籤-labels-on-relations}

You can add text to a relationship arrow.

**Syntax**

```
[classA][Arrow][ClassB]:LabelText
```

```mermaid
classDiagram
classA --|> classB : A inherits from B
classC --* classD : D owns C (composition)
classE --o classF : F owns E (aggregation)
classG --> classH : G is associated with H
classI -- classJ : I is linked to J (solid)
classK ..> classL : K depends on L
classM ..|> classN : M implements N
classO .. classP : O is linked to P (dashed)
```

```md
classDiagram
classA --|> classB : A inherits from B
classC --* classD : D owns C (composition)
classE --o classF : F owns E (aggregation)
classG --> classH : G is associated with H
classI -- classJ : I is linked to J (solid)
classK ..> classL : K depends on L
classM ..|> classN : M implements N
classO .. classP : O is linked to P (dashed)
```

<br/>


## **Defining a Namespace** {#命名空間-define-namespace}

**Syntax**

- Use the `namespace` keyword to group related classes in a namespace.

```mermaid
classDiagram
namespace BaseShapes {
    class Triangle
    class Rectangle {
      double width
      double height
    }
}
```

```md
classDiagram
namespace BaseShapes {
    class Triangle
    class Rectangle {
      double width
      double height
    }
}
```


<br/>


## **Cardinality and Multiplicity** {#關係的基數與多重性-cardinality--multiplicity-on-relations}

In a class diagram, **cardinality** or **multiplicity** describes how many instances of one class can be linked to an instance of another. For example, each company has at least one employee, and each employee currently works for zero or one company.


| Cardinality | Meaning |
| -------- | ----------------------- |
| 1        | Exactly one |
| 0..1     | Zero or one |
| 1..*     | One or more |
| *        | Many |
| n        | Exactly n, where n > 1 |
| 0..n     | Zero to n, where n > 1 |
| 1..n     | One to n, where n > 1 |

Put the cardinality in double quotes before or after the relationship arrow.

**Syntax**

```
[classA] "cardinality1" [Arrow] "cardinality2" [ClassB]:LabelText
```

**Examples**

- **One to many.** Each customer can have multiple tickets.
- **One to many, with a minimum of one.** Each student can take one or more courses.
- **Many to many.** Each galaxy can contain many stars.

```mermaid
classDiagram
    Customer "1" --> "*" Ticket
    Student "1" --> "1..*" Course
    Galaxy --> "many" Star : Contains
```

```md
classDiagram
    Customer "1" --> "*" Ticket
    Student "1" --> "1..*" Course
    Galaxy --> "many" Star : Contains
```


<br/>


## **Class Annotations** {#類別的標註-annotations-on-classes}

Annotations add **metadata** that makes the role of a class easier to see. Here are a few common ones.

- `<<Interface>>` marks an interface.
- `<<Abstract>>` marks an abstract class.
- `<<Service>>` marks a service class.
- `<<Enumeration>>` marks an enumeration.

Wrap an annotation in `<<` and `>>`. You can add it to a class in either of these two ways, with the same result.

- **On a separate line after the class definition.**

    ```mermaid
    classDiagram
    class Shape
    <<interface>> Shape
    Shape : noOfVertices
    Shape : draw()
    ```

    ```md
    classDiagram
    class Shape
    <<interface>> Shape
    Shape : noOfVertices
    Shape : draw()
    ```

- **Inside the class definition.**

    ```mermaid
    classDiagram
    class Shape{
        <<interface>>
        noOfVertices
        draw()
    }
    class Color{
        <<enumeration>>
        RED
        BLUE
        GREEN
        WHITE
        BLACK
    }
    ```

    ```md
    classDiagram
    class Shape{
        <<interface>>
        noOfVertices
        draw()
    }
    class Color{
        <<enumeration>>
        RED
        BLUE
        GREEN
        WHITE
        BLACK
    }
    ```


<br/>


## **Comments** {#註解-comments}

Start a separate line with `%%` (two percent signs), followed by the comment text. Mermaid treats everything through the end of that line as a comment, including any class diagram syntax.

```md
classDiagram
%% This whole line is a comment
class Shape
<<interface>> Shape
Shape : noOfVertices
Shape : draw()
```


<br/>


## **Setting the Diagram Direction** {#設定類別圖的方向-setting-the-direction-of-the-diagram}

Mermaid can lay out a class diagram in any of four directions.

**Syntax**

- Set the layout direction with the `direction` statement.
- **Direction options**


    | Direction | Meaning |
    | --------- | -------- |
    | TB        | Top to bottom |
    | BT        | Bottom to top |
    | RL        | Right to left |
    | LR        | Left to right |

    ```mermaid
    classDiagram
    direction RL
    class Student {
      -idCard : IdCard
    }
    class IdCard {
      -id : int
      -name : string
    }
    class Bike {
      -id : int
      -name : string
    }
    Student "1" o-- "1" IdCard : carries
    Student "1" -- "1" Bike : rides

    ```

    ```md
    classDiagram
    direction RL
    class Student {
      -idCard : IdCard
    }
    class IdCard {
      -id : int
      -name : string
    }
    class Bike {
      -id : int
      -name : string
    }
    Student "1" o-- "1" IdCard : carries
    Student "1" -- "1" Bike : rides
    ```


<br/>


## **Notes** {#備註-notes}

There are two ways to add a note to a class diagram.

- `note "line1\nline2"`
- `note for <CLASS NAME> "line1\nline2"`

    ```md
    classDiagram
        note "This is a general note"
        note for MyClass "This is a note for a class"
        class MyClass{
        }
    ```


<br/>


## **Reference** {#reference}

- [**Mermaid**](https://mermaid.js.org/)
- [**Class diagrams**](https://mermaid.js.org/syntax/classDiagram.html)
- [**UML Diagrams as a Communication Tool for Software Engineers**](https://medium.com/guy-chien/uml-diagram-%E8%BB%9F%E5%B7%A5%E6%BA%9D%E9%80%9A%E5%A5%BD%E5%B9%AB%E6%89%8B-aede026bf5cf)
