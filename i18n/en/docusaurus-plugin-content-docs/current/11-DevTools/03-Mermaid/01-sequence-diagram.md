---
title: Mermaid - Sequence Diagram
sidebar_label: "Sequence Diagram"
description: Learn to draw sequence diagrams in Mermaid, from participants and messages to conditional branches, loops, and parallel actions.
last_update:
  date: 2024-04-11
keywords: [Developer Tools, Mermaid, Sequence Diagram]
tags: [Developer Tools, Mermaid]
---


> The examples in these notes come from [**Mermaid's sequence diagram documentation**](https://mermaid.js.org/syntax/sequenceDiagram.html#activations).

A **sequence diagram** shows how entities interact and in what order they exchange messages. It comes in handy when designing software architecture, mapping a business process, or trying to understand how a system works. Tracing the messages between components, objects, or actors makes it easier to see how the parts fit together and explain the logic behind their behavior.

## **Syntax** {#語法-syntax}

- **Participants** are entities that interact in the diagram. They appear as labeled rectangles.
- **Actors** are entities outside the system, such as users or other systems that interact with it. They appear as stick figures.
- **Aliases** give a participant or actor an alternate name, making it easier to refer to in the diagram.
- **Grouping** puts related participants or actors together in a vertical `box`.

```
sequenceDiagram
    actor A as Alice
    box White Group 
    participant B as Ben
    participant J as John
    end
    A->>J: Hello John, how are you?
    J->>A: Great!
```

```mermaid
sequenceDiagram
    actor A as Alice
    box White Group 
    participant B as Ben
    participant J as John
    end
    A->>J: Hello John, how are you?
    J->>A: Great!
```

## **Message Types** {#消息類型-message-types}

| **Type** | **Appearance** | **When to use it** |
| -------- | -------------------------- | ----------------------------------- |
| `->`     | **Solid line**, no arrowhead    | A simple flow or transfer of data |
| `-->`    | **Dotted line**, no arrowhead   | Like `->`, but useful for secondary messages |
| `->>`    | **Solid line**, with arrowhead  | **Synchronous request** where the sender waits for a response |
| `-->>`   | **Dotted line**, with arrowhead | **Asynchronous request** where the sender can continue without waiting for a response |
| `<<->>`  | **Solid line**, two arrowheads  | Two-way communication, such as a WebSocket connection or a bidirectional API |
| `<<-->>` | **Dotted line**, two arrowheads | Two-way asynchronous communication, such as state synchronization |
| `-x`     | **Solid line** ending in `x`    | A request or connection ending |
| `--x`    | **Dotted line** ending in `x`   | An asynchronous request ending |
| `-)`     | **Solid line**, open arrowhead  | An **asynchronous response** that leaves the sender free to continue |
| `--)`    | **Dotted line**, open arrowhead | An **asynchronous response** for a secondary event |

## **Activations** {#啟用與停用-activations}

**Syntax**

- `activate` / `deactivate`
- Add `+` or `-` after a message arrow.

```
sequenceDiagram
    Alice->>+John: Hello John, how are you?
    John-->>-Alice: Great!
```

```mermaid
sequenceDiagram
    Alice->>+John: Hello John, how are you?
    John-->>-Alice: Great!
```

## **Destroying a Participant** {#刪除參與者的生命週期-destroy-participant}

Use `destroy` to mark the end of a participant's lifeline, for example when an API shuts down or an object is destroyed.
```
sequenceDiagram
    Alice->>Bob: Hello Bob, how are you ?
    Bob->>Alice: Fine, thank you. And you?
    create participant Carl
    Alice->>Carl: Hi Carl!
    create actor D as Donald
    Carl->>D: Hi!
    destroy Carl
    Alice-xCarl: We are too many
    destroy Bob
    Bob->>Alice: I agree
```

```mermaid
sequenceDiagram
    Alice->>Bob: Hello Bob, how are you ?
    Bob->>Alice: Fine, thank you. And you?
    create participant Carl
    Alice->>Carl: Hi Carl!
    create actor D as Donald
    Carl->>D: Hi!
    destroy Carl
    Alice-xCarl: We are too many
    destroy Bob
    Bob->>Alice: I agree
```


## **Notes** {#備註-notes}

**Syntax**

- `Note [right of | left of | over] [Actor]: text`

```
sequenceDiagram
    Alice->John: Hello John, how are you?
    Note over Alice,John: A typical interaction
```

```mermaid
sequenceDiagram
    Alice->John: Hello John, how are you?
    Note over Alice,John: A typical interaction
```

## **Loops** {#迴圈-loops}

- Use a loop for actions that repeat, such as scheduled jobs or continuous polling.

**Syntax**

```
sequenceDiagram
    Alice->John: Hello John, how are you?
    loop Every minute
        John-->Alice: Great!
    end
```

```mermaid
sequenceDiagram
    Alice->John: Hello John, how are you?
    loop Every minute
        John-->Alice: Great!
    end
```

## **Alternatives (If-Else)** {#條件判斷-alt---if-else}

- Use `alt` for conditional flows or decision points. It works like an `if/else` in code.

**Syntax**

```
alt Describing text
... statements ...
else
... statements ...
end
```

```
sequenceDiagram
    Alice->>Bob: Hello Bob, how are you?
    alt is sick
        Bob->>Alice: Not so good :(
    else is well
        Bob->>Alice: Feeling fresh like a daisy
    end
    opt Extra response
        Bob->>Alice: Thanks for asking
    end

```

```mermaid
sequenceDiagram
    Alice->>Bob: Hello Bob, how are you?
    alt is sick
        Bob->>Alice: Not so good :(
    else is well
        Bob->>Alice: Feeling fresh like a daisy
    end
    opt Extra response
        Bob->>Alice: Thanks for asking
    end
```

## **Parallel Actions** {#並行-parallel---並行處理}

- Use a parallel block when several actions happen at the same time, such as handling requests in parallel or running operations on multiple threads.


**Syntax**

```
par [Action 1]
... statements ...
and [Action 2]
... statements ...
and [Action N]
... statements ...
end
```

```
sequenceDiagram
    par Alice to Bob
        Alice->>Bob: Hello guys!
    and Alice to John
        Alice->>John: Hello guys!
    end
    Bob-->>Alice: Hi Alice!
    John-->>Alice: Hi Alice!
```

```mermaid
sequenceDiagram
    par Alice to Bob
        Alice->>Bob: Hello guys!
    and Alice to John
        Alice->>John: Hello guys!
    end
    Bob-->>Alice: Hi Alice!
    John-->>Alice: Hi Alice!
```

## **Critical Region** {#關鍵區塊-critical-region}

- Use a critical region to call out an operation that needs special handling, such as synchronization, a transaction, or an important piece of business logic.

**Syntax**

```
critical [Action that must be performed]
... statements ...
option [Circumstance A]
... statements ...
option [Circumstance B]
... statements ...
end
```

```
sequenceDiagram
    critical Establish a connection to the DB
        Service-->DB: connect
    option Network timeout
        Service-->Service: Log error
    option Credentials rejected
        Service-->Service: Log different error
    end
```

```mermaid
sequenceDiagram
    critical Establish a connection to the DB
        Service-->DB: connect
    option Network timeout
        Service-->Service: Log error
    option Credentials rejected
        Service-->Service: Log different error
    end
```

## **Breaking Out of a Flow** {#中斷流程-break---終止流程}

- Use `break` to show where a flow stops.

**Syntax**

```
break [something happened]
... statements ...
end
```

```
sequenceDiagram
    Consumer-->API: Book something
    API-->BookingService: Start booking process
    break when the booking process fails
        API-->Consumer: show failure
    end
    API-->BillingService: Start billing process
```

```mermaid
sequenceDiagram
    Consumer-->API: Book something
    API-->BookingService: Start booking process
    break when the booking process fails
        API-->Consumer: show failure
    end
    API-->BillingService: Start billing process
```

## **Background Highlighting** {#背景高亮-background-highlighting}

- Sequence diagrams can use colored background boxes to highlight part of the flow.

**Syntax**

```
rect rgb(0, 255, 0)
... content ...
end
```

```
sequenceDiagram
    participant Alice
    participant John

    rect rgb(191, 223, 255)
    note right of Alice: Alice calls John.
    Alice->>+John: Hello John, how are you?
    rect rgb(200, 150, 255)
    Alice->>+John: John, can you hear me?
    John-->>-Alice: Hi Alice, I can hear you!
    end
    John-->>-Alice: I feel great!
    end
    Alice ->>+ John: Did you want to go to the game tonight?
    John -->>- Alice: Yeah! See you there.
```

```mermaid
sequenceDiagram
    participant Alice
    participant John

    rect rgb(191, 223, 255)
    note right of Alice: Alice calls John.
    Alice->>+John: Hello John, how are you?
    rect rgb(200, 150, 255)
    Alice->>+John: John, can you hear me?
    John-->>-Alice: Hi Alice, I can hear you!
    end
    John-->>-Alice: I feel great!
    end
    Alice ->>+ John: Did you want to go to the game tonight?
    John -->>- Alice: Yeah! See you there.
```

## **Reference** {#reference}

- **[Mermaid](https://mermaid.js.org/)**
- **[Sequence diagrams](https://mermaid.js.org/syntax/sequenceDiagram.html#sequence-diagrams)**
