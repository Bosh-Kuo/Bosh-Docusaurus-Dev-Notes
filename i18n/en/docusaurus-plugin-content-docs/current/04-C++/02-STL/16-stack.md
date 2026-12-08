---
title: "C++ stack (STL): Usage and Examples"
sidebar_label: "[Adaptor] stack"
description: An introduction to the C++ STL stack and its last-in, first-out (LIFO) behavior, with examples of pushing, popping, and other common operations.
last_update:
  date: 2024-04-21
keywords:
  - Programming Language
  - C++
  - STL
  - Container
  - Iterator
  - Adaptor
  - stack
tags:
  - Programming Language
  - C++
  - STL
---

A **`stack`** is a container adaptor in the C++ Standard Template Library (STL). You push and pop at the top, so the last element you add is the first to come out. That’s **LIFO** (last in, first out).

## **Operations** {#操作}

### **Push an element onto the top: s.push()** {#在頂部加入元素spush}

- Time Complexity: O(1)

```cpp
#include <stack>
using namespace std;

stack<int> s;
s.push(10); // The stack now contains {10}
s.push(20); // The stack now contains {10, 20}
s.push(30); // The stack now contains {10, 20, 30}
```

### **Pop the top element: s.pop()** {#移除頂部元素spop}

- Time Complexity: O(1)

```cpp
stack<int> s;
s.push(10);
s.push(20);
s.push(30);
s.pop(); // Remove 30; the stack now contains {10, 20}
```

### **Remove all elements from the stack: s.swap()** {#清空堆疊中的所有元素sswap}

- The stack interface omits `clear()`. To empty the stack, swap it with a fresh one. The fresh stack takes the old elements.
- Time Complexity: O(1)

```cpp
#include <stack>
using namespace std;

stack<int> s;
s.push(10);
s.push(20);
s.push(30);
stack<int> emptyStack; // Create an empty stack
s.swap(emptyStack); // s is now empty; all elements are in emptyStack
```


<br/>


## **Element Access** {#取值}

### **Get the top element: s.top()** {#獲取頂部元素stop}
- Time Complexity: O(1)

```cpp
stack<int> s;
s.push(10);
s.push(20);
cout << s.top(); // Output: 20
```

### **Get the number of elements: s.size()** {#取得元素個數ssize}
- Time Complexity: O(1)

```cpp
stack<int> s;
s.push(10);
s.push(20);
s.push(30);
cout << s.size(); // Output: 3
```

### **Check whether the stack is empty: s.empty()** {#檢查堆疊是否為空sempty}
- Time Complexity: O(1)

```cpp
stack<int> s;
cout << s.empty(); // Prints 1: the stack is empty
s.push(10);
cout << s.empty(); // Prints 0: the stack now contains an element
```


<br/>


## **Reference** {#reference}

- **[@cplusplus.com - std::stack](https://cplusplus.com/reference/stack/stack/)**
- **[C++ std::stack Usage and Examples](https://shengyu7697.github.io/std-stack/)**
- **[Common C++ STL Notes: stack](https://yuihuang.com/cpp-stl-stack/)**