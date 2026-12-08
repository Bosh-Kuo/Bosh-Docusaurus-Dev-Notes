---
title: "C++ deque (STL): Usage and Examples"
sidebar_label: "[Container] deque"
description: A guide to std::deque, with simple examples of initialization, element access, insertion, deletion, and other common operations.
last_update:
  date: 2024-04-28
keywords:
  - Programming Language
  - C++
  - STL
  - Container
  - Iterator
  - Adaptor
  - deque
  - dequeue
tags:
  - Programming Language
  - C++
  - STL
---

A **`deque`** is a resizable sequence container in the C++ Standard Template Library (STL). It lets you add or remove elements efficiently at both ends and access any element with a random-access iterator. A `queue` exposes a narrower interface: add at the back and remove from the front.

A **deque** shares much of its interface with a **vector**. Its elements may occupy separate blocks of memory, so use indexing or iterator arithmetic to move between them. Stepping from one element to another through a raw pointer may cause undefined behavior.


## **Initialization** {#初始化}

### **Create an empty `deque`** {#創建一個空的-deque}

```cpp
#include <deque>
using namespace std;

deque<int> dq;
```

### **Create a `deque` from an existing array** {#利用現有數組創建-deque}

```cpp
#include <deque>
#include <vector>
using namespace std;

vector<int> vec = {10, 20, 30};
deque<int> dq(vec.begin(), vec.end());  // {10, 20, 30}
```


<br/>


## **Element Access** {#取值}

### **Get the front element: dq.front()** {#獲取前端元素dqfront}

- Time Complexity: O(1)

```cpp
deque<int> dq = {10, 20, 30};
cout << dq.front(); // Output: 10
```

### **Get the back element: dq.back()** {#獲取後端元素dqback}

- Time Complexity: O(1)

```cpp
deque<int> dq = {10, 20, 30};
cout << dq.back(); // Output: 30
```


<br/>


## **Capacity** {#容量}

### **Check whether it is empty: dq.empty()** {#檢查是否為空dqempty}

- Time Complexity: O(1)

```cpp
deque<int> dq;
cout << dq.empty(); // true
dq.push_back(10);
cout << dq.empty(); // false
```

### **Get the number of elements: dq.size()** {#取得元素個數dqsize}

- Returns the number of elements in the **deque**.
- Time Complexity: O(1)

```cpp
deque<int> dq = {10, 20, 30};
cout << dq.size(); // Output: 3
```

### **Resize: dq.resize()** {#調整容量dqresize}

- Change the number of elements, removing items from the back or appending new ones as needed.
- Time Complexity: O(n)

```cpp
deque<int> dq = {10, 20, 30};
dq.resize(5);  // Resize to 5; new elements are 0
dq.resize(2);  // Resize to 2, removing excess elements
```

### **Get the maximum possible size: dq.max_size()** {#獲取最大可能容量dqmax_size}

- Returns the implementation’s upper limit on the number of elements.
- Time Complexity: O(1)

```cpp
deque<int> dq;
cout << dq.max_size();  // Display the maximum size; this is implementation-dependent
```


<br/>


## **Operations** {#操作}

### **Add an element at the front: dq.push_front()** {#在前端添加元素dqpush_front}

- Time Complexity: O(1)

```cpp
deque<int> dq;
dq.push_front(10); // {10}
dq.push_front(20); // {20, 10}
```

### **Add an element at the back: dq.push_back()** {#在後端添加元素dqpush_back}

- Time Complexity: O(1)

```cpp
deque<int> dq;
dq.push_back(30); // {30}
dq.push_back(40); // {30, 40}
```

### **Remove an element from the front: dq.pop_front()** {#在前端移除元素dqpop_front}

- Time Complexity: O(1)

```cpp
deque<int> dq = {10, 20, 30};
dq.pop_front(); // Remove 10, leaving {20, 30}
```

### **Remove an element from the back: dq.pop_back()** {#在後端移除元素dqpop_back}

- Time Complexity: O(1)

```cpp
deque<int> dq = {10, 20, 30};
dq.pop_back(); // Remove 30, leaving {10, 20}
```

### **Insert an element at any position: dq.insert()** {#在任意位置插入元素-dqinsert}

- Time Complexity: O(n)

```cpp
deque<int> dq = {10, 20, 30};
dq.insert(dq.begin() + 1, 15); // Insert 15 at position 1: {10, 15, 20, 30}
```

### **Remove an element at any position: dq.erase()** {#在任意位置移除元素-dqerase}

- Time Complexity: O(n)

```cpp
deque<int> dq = {10, 20, 30};
dq.erase(dq.begin() + 2); // Remove the element at position 2: {10, 20}
```

### **Remove all elements: dq.clear()** {#清空所有元素dqclear}

```cpp
deque<int> dq = {10, 20, 30, 40};
dq.clear(); // Clear the deque; dq is now empty
cout << "Size after clear: " << dq.size(); // Output: Size after clear: 0
```


<br/>


## **Iterators** {#迭代器}

### **Traverse all elements with iterators** {#使用迭代器遍歷所有元素}

```cpp
deque<int> dq = {10, 20, 30, 40};
for (auto it = dq.begin(); it != dq.end(); ++it) {
    cout << *it << " "; // Output: 10 20 30 40
}
```

### **Traverse all elements with reverse iterators** {#使用反向迭代器遍歷所有元素}

```cpp
deque<int> dq = {10, 20, 30, 40};
for (auto rit = dq.rbegin(); rit != dq.rend(); ++rit) {
    cout << *rit << " "; // Output: 40 30 20 10
}
```


<br/>


## **Reference** {#reference}

- **[@cplusplus.com - std::deque](https://cplusplus.com/reference/deque/deque/)**
- **[C++ std::deque Usage and Examples](https://shengyu7697.github.io/std-deque/)**