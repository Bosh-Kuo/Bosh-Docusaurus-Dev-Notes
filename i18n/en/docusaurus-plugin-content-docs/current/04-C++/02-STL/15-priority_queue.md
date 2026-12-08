---
title: "C++ priority_queue (STL): Usage and Examples"
sidebar_label: "[Adaptor] priority_queue"
description: A guide to how std::priority_queue works, with examples of declaration, initialization, insertion, removal, and custom comparators for more advanced uses.
last_update:
  date: 2024-05-12
keywords:
  - Programming Language
  - C++
  - STL
  - Container
  - Iterator
  - Adaptor
  - priority queue
tags:
  - Programming Language
  - C++
  - STL
---

A **`priority_queue`** is a container adaptor in the C++ Standard Template Library (STL). It offers familiar queue operations and chooses which element comes out next by priority. The largest element has the highest priority by default, and you can supply your own comparison rule. A heap keeps the current top element easy to retrieve and supports insertion and removal in O(log n) time.

## **Initialization** {#初始化}

### **Create an empty max heap** {#創建一個空的-max-heap}

- Time Complexity: O(1)
- In C++, `priority_queue` implements a `heap`. By default, it creates a max heap.

```cpp
#include <queue>
using namespace std;

priority_queue<int> maxHeap;
```

### **Create a max heap from an existing vector** {#利用現有-vector-創建-max-heap}

- Time Complexity: O(n)

```cpp
#include <queue>
#include <vector>
using namespace std;

vector<int> nums = {10, 20, 30, 5, 15};
priority_queue<int> maxHeap(nums.begin(), nums.end());
```

### **Create a max heap with a custom comparator** {#使用自定義比較器建立-max-heap}

**1. Define a comparator with a struct:**
Define a struct with an **operator()** that takes two arguments of the same type and returns a bool indicating whether the first should come after the second in priority.
```cpp
#include <queue>
using namespace std;

// Define a comparator for maxHeap
struct MaxHeapComparator {
    bool operator()(int lhs, int rhs) {
        return lhs < rhs; // Larger elements come first, so return true when the left element is smaller
    }
};

priority_queue<int, vector<int>, MaxHeapComparator> maxHeap;
```

**2. Use a lambda:**
A **lambda** is a flexible, concise way to define the comparison, especially when the logic is simple or only needed locally.
```cpp
#include <queue>
#include <vector>
using namespace std;

// Define a comparator for maxHeap
auto comparator = [](int lhs, int rhs) { return lhs < rhs; };  // Larger elements have higher priority
std::priority_queue<int, std::vector<int>, decltype(comparator)> maxHeap(comparator);
```

:::tip
The **decltype** keyword queries an expression's type without evaluating its value. It is useful when declaring a variable based on another expression's type, especially in templates and type deduction. For example:

```cpp
int x = 5;
decltype(x) y = 10; // y's type is deduced as int

```
:::

:::tip
A **lambda** expression is a convenient way to define an anonymous function. It is useful for temporary functions, such as a custom ordering for an algorithm or a small local operation. The basic syntax is:
```cpp
[capture_list](parameter_list) -> return_type {
    function_body
}
```
- Capture list: specifies which external variables the lambda captures, and whether it captures them by value or by reference.
- Parameter list: works like the parameter list of a regular function.
- Return type: can be specified explicitly or deduced by the compiler.
- Function body: the logic to execute.
:::

### **Create a min heap** {#創建-min-heap}

- Time Complexity: O(1)

```cpp
#include <queue>
#include <vector>
using namespace std;

priority_queue<int, vector<int>, greater<int>> minHeap;
```

### **Create a min heap from an existing vector** {#利用現有-vector-創建-min-heap}

- Time Complexity: O(n)

```cpp
#include <queue>
#include <vector>
using namespace std;

vector<int> nums = {10, 20, 30, 5, 15};
priority_queue<int, vector<int>, greater<int>> minHeap(nums.begin(), nums.end());
```

### **Create a min heap with a custom comparator** {#使用自定義比較器建立-min-heap}
**1. Define a comparator with a struct:**
The returned bool indicates whether the first argument should come after the second in priority. A min heap gives smaller values higher priority, so the comparison is the reverse of a max heap's.
```cpp
#include <queue>
#include <vector>
using namespace std;

// Define a comparator for minHeap
struct MinHeapComparator {
    bool operator()(int lhs, int rhs) {
        return lhs > rhs; // The smaller value has higher priority. Return true when lhs is larger than rhs.
    }
};

priority_queue<int, vector<int>, MinHeapComparator> minHeap;
```

**2. Use a lambda:**
```cpp
#include <queue>
#include <vector>
using namespace std;

// Define a comparator for minHeap
auto comparator = [](int lhs, int rhs) { return lhs > rhs; };  // Smaller elements have higher priority
std::priority_queue<int, std::vector<int>, decltype(comparator)> minHeap(comparator);
```


<br/>


## **Element Access** {#取值}

### **Get the maximum or minimum element: v.top()** {#取得最大或最小元素-vtop}

- Time Complexity: O(1)
- Get the largest element of a max heap or the smallest element of a min heap without removing it.

```cpp
#include <queue>using namespace std;

priority_queue<int> maxHeap;
maxHeap.push(10);
maxHeap.push(20);
maxHeap.push(30);
cout << maxHeap.top(); // 30

priority_queue<int, vector<int>, greater<int>> minHeap;
minHeap.push(10);
minHeap.push(20);
minHeap.push(30);
cout << minHeap.top(); // 10
```

### **Get the number of elements: v.size()** {#取得元素個數-vsize}

- Time Complexity: O(1)
- Returns the number of elements in the heap.

```cpp
priority_queue<int> maxHeap;
maxHeap.push(10);
maxHeap.push(20);
maxHeap.push(30);
cout << maxHeap.size(); // 3
```

### **Check whether the heap is empty: v.empty()** {#檢查-heap-是否為空-vempty}

- Time Complexity: O(1)
- Returns a Boolean indicating whether the heap is empty.

```cpp
priority_queue<int> maxHeap;
cout << maxHeap.empty(); // Prints 1: the queue is empty
maxHeap.push(10);
cout << maxHeap.empty(); // false
```

## **Modifiers** {#修改}

### **Add an element to the heap: v.push()** {#將元素加到-heap-尾端-vpush}

- Time Complexity: O(log n)
- Add an element and automatically adjust the heap to preserve its properties.

```cpp
#include <queue>
using namespace std;

priority_queue<int> maxHeap;
maxHeap.push(20);
maxHeap.push(30);
maxHeap.push(10);
cout << maxHeap.top(); // 30
```

### **Remove the maximum or minimum element: v.pop()** {#刪除最大或最小元素-vpop}

- Time Complexity: O(log n)
- Remove the top element, the largest in a max heap or the smallest in a min heap, and readjust to preserve the heap's properties.

```cpp
priority_queue<int> maxHeap;
maxHeap.push(30);
maxHeap.push(20);
maxHeap.push(10);
maxHeap.pop(); // Remove 30
cout << maxHeap.top(); // 20
```

### **Clear the priority queue** {#清空-heap-中的所有元素-vclear}

- Time Complexity: O(n)
- The `priority_queue` interface omits `clear()`. You can pop the elements one at a time or replace the queue with an empty one, as in this example.

```cpp
priority_queue<int> maxHeap;
maxHeap.push(30);
maxHeap.push(20);
// Create a new empty priority_queue instance
priority_queue<int> emptyHeap;
maxHeap = emptyHeap;
cout << maxHeap.empty(); // Prints 1: the queue is empty
```


<br/>


## **Reference** {#reference}

- **[Common C++ STL Notes: priority_queue](https://yuihuang.com/cpp-stl-priority-queue/)**
- **[Priority Queue in C++ Standard Template Library (STL)](https://www.geeksforgeeks.org/priority-queue-in-cpp-stl/)**