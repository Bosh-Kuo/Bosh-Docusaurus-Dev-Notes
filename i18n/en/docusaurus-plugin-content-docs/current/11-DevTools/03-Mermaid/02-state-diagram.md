---
title: Mermaid - State Diagram
sidebar_label: "State Diagram"
description: Draw state diagrams in Mermaid to show the states a system can be in and the events or conditions that trigger transitions between them.
last_update:
  date: 2024-04-15
keywords: [Developer Tools, Mermaid, State Diagram]
tags: [Developer Tools, Mermaid]
---


> The examples in these notes come from [**Mermaid's state diagram documentation**](https://mermaid.js.org/syntax/stateDiagram.html).

A **state diagram** shows how a system, object, or component moves from one state to another over its lifetime. When you're analyzing or designing software, it helps to draw out the rules for each transition and see how the system reacts to different events and conditions.

## **States** {#狀態-states}

Use a **state diagram** to describe transitions between states in a **system, object, or component**. Here are a few places where it helps.

- **Describe a system's lifecycle**, such as signing in and out or switching a light on and off.
- **Model a state machine**, such as one that responds to key presses or tracks a music player's state.
- **Analyze system behavior and workflows**, such as API state changes or the steps in a transaction.

**Syntax**

```
stateDiagram-v2
    stateId
    state "This is a state description1" as s2
    s2 : This is a state description2
```

```mermaid
stateDiagram-v2
    stateId
    state "This is a state description1" as s2
    s2 : This is a state description2
```

## **Transitions** {#狀態轉換-transitions}

A transition is the path from one state to another.

```
stateDiagram-v2
    s1 --> s2
```

```mermaid
stateDiagram-v2
    s1 --> s2
```

## **Start and End** {#開始與結束-start-and-end}

**Syntax**

- Use `[*]` to mark the start or end of a flow.

```
stateDiagram-v2
    [*] --> s1
    s1 --> [*]
```

```mermaid
stateDiagram-v2
    [*] --> s1
    s1 --> [*]
```

## **Composite States** {#複合狀態-composite-states}

A single state can contain several substates. This comes up often when modeling real systems.

**Syntax**

```
stateDiagram-v2
    [*] --> First

    state First {
        [*] --> Second

        state Second {
            [*] --> second
            second --> Third

            state Third {
                [*] --> third
                third --> [*]
            }
        }
    }
```

```mermaid
stateDiagram-v2
    [*] --> First

    state First {
        [*] --> Second

        state Second {
            [*] --> second
            second --> Third

            state Third {
                [*] --> third
                third --> [*]
            }
        }
    }
```

## **Choice** {#條件選擇-choice}

When a condition determines which state comes next, use `<<choice>>`. Think of it as an `if/else` for state transitions.

```
stateDiagram-v2
    state if_state <<choice>>
    [*] --> IsPositive
    IsPositive --> if_state
    if_state --> False: if n < 0
    if_state --> True : if n >= 0
```

```mermaid
stateDiagram-v2
    state if_state <<choice>>
    [*] --> IsPositive
    IsPositive --> if_state
    if_state --> False: if n < 0
    if_state --> True : if n >= 0
```

## **Forks and Joins** {#分叉與合併-forks-and-joins}

**Syntax**

- `<<fork>>`
- `<<join>>`

```
   stateDiagram-v2
    state fork_state <<fork>>
      [*] --> fork_state
      fork_state --> State2
      fork_state --> State3

      state join_state <<join>>
      State2 --> join_state
      State3 --> join_state
      join_state --> State4
      State4 --> [*]
```

```mermaid
   stateDiagram-v2
    state fork_state <<fork>>
      [*] --> fork_state
      fork_state --> State2
      fork_state --> State3

      state join_state <<join>>
      State2 --> join_state
      State3 --> join_state
      join_state --> State4
      State4 --> [*]
```

## **Notes** {#備註-notes}

**Syntax**

- `note [right of | left of] [State id]: text`

```
    stateDiagram-v2
        State1: The state with a note
        note right of State1
            Important information! You can write
            notes.
        end note
        State1 --> State2
        note left of State2 : This is the note to the left.
```

```mermaid
    stateDiagram-v2
        State1: The state with a note
        note right of State1
            Important information! You can write
            notes.
        end note
        State1 --> State2
        note left of State2 : This is the note to the left.
```

## **Concurrency** {#並行狀態-concurrency}

Use `--` to separate the parts of a state that run concurrently.

```
stateDiagram-v2
    [*] --> Active

    state Active {
        [*] --> NumLockOff
        NumLockOff --> NumLockOn : EvNumLockPressed
        NumLockOn --> NumLockOff : EvNumLockPressed
        --
        [*] --> CapsLockOff
        CapsLockOff --> CapsLockOn : EvCapsLockPressed
        CapsLockOn --> CapsLockOff : EvCapsLockPressed
        --
        [*] --> ScrollLockOff
        ScrollLockOff --> ScrollLockOn : EvScrollLockPressed
        ScrollLockOn --> ScrollLockOff : EvScrollLockPressed
    }
```

```mermaid
stateDiagram-v2
    [*] --> Active

    state Active {
        [*] --> NumLockOff
        NumLockOff --> NumLockOn : EvNumLockPressed
        NumLockOn --> NumLockOff : EvNumLockPressed
        --
        [*] --> CapsLockOff
        CapsLockOff --> CapsLockOn : EvCapsLockPressed
        CapsLockOn --> CapsLockOff : EvCapsLockPressed
        --
        [*] --> ScrollLockOff
        ScrollLockOff --> ScrollLockOn : EvScrollLockPressed
        ScrollLockOn --> ScrollLockOff : EvScrollLockPressed
    }
```

## **Reference** {#reference}

- **[Mermaid](https://mermaid.js.org/)**
- **[State diagrams](https://mermaid.js.org/syntax/stateDiagram.html)**
