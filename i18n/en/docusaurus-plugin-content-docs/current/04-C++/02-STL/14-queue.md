---
title: "C++ queue (STL): Usage and Examples"
sidebar_label: "[Adaptor] queue"
description: A guide to std::queue and its FIFO behavior, with examples of adding and removing elements, accessing the front and back, checking size, and clearing a queue with swap.
last_update:
  date: 2024-04-28
keywords:
  - Programming Language
  - C++
  - STL
  - Container
  - Iterator
  - Adaptor
  - queue
tags:
  - Programming Language
  - C++
  - STL
---

A **`queue`** is a container adaptor in the C++ Standard Template Library (STL). It follows **FIFO** (first in, first out). Add elements at the back and remove them from the front.

## **Operations** {#操作}

### **Add an element at the back: q.push()** {#在末尾加入元素qpush}

- Time Complexity: O(1)

```cpp
#include <queue>
using namespace std;

queue<int> q;
q.push(1); // The queue is now {1}
q.push(2); // The queue is now {1, 2}
q.push(3); // The queue is now {1, 2, 3}
```

### **Remove the first element: q.pop()** {#移除第一個元素qpop}

- Time Complexity: O(1)

```cpp
queue<int> q;
q.push(1);
q.push(2);
q.pop(); // Remove 1; the queue is now {2}
```

### **Remove all elements from the queue: q.swap()** {#清空-queue-中的所有元素qswap}

- The queue interface omits `clear()`. To empty a queue, swap it with a fresh one. The fresh queue takes the old elements.
- Time Complexity: O(1)

```cpp
queue<int> q;
q.push(1);
q.push(2);
q.push(3);
queue<int> emptyQueue; // Create an empty queue
q.swap(emptyQueue); // q is now empty; all elements are in emptyQueue
```


<br/>


## **Element Access** {#取值}

### **Get the first element: q.front()** {#取得第一個元素qfront}
- Time Complexity: O(1)

```cpp
queue<int> q;
q.push(1);
q.push(2);
cout << q.front(); // Output: 1
```

### **Get the last element: q.back()** {#取得最後一個元素qback}
- Time Complexity: O(1)

```cpp
queue<int> q;
q.push(1);
q.push(2);
cout << q.back(); // Output: 2
```

### **Get the number of elements: q.size()** {#取得元素個數qsize}
- Time Complexity: O(1)

```cpp
queue<int> q;
q.push(1);
q.push(2);
q.push(3);
cout << q.size(); // Output: 3
```

### **Check whether the queue is empty: q.empty()** {#檢查-queue-是否為空qempty}
- Time Complexity: O(1)

```cpp
queue<int> q;
cout << q.empty(); // Prints 1: the queue is empty
q.push(1);
cout << q.empty(); // Prints 0: the queue now contains an element
```


<br/>


## **Reference** {#reference}

- **[@cplusplus.com - std::queue](https://cplusplus.com/reference/queue/queue/)**
- **[C++ std::queue Usage and Examples](https://shengyu7697.github.io/std-queue/)**
- **[Common C++ STL Notes: Accessing a Vector Element](/en/docs/C++/STL/vector#%E5%8F%96%E5%BE%97%E7%AC%AC-%EF%BD%89%E5%80%8B%E5%85%83%E7%B4%A0-vi)**

