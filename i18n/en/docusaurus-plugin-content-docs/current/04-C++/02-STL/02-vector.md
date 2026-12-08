---
title: "C++ vector (STL): Usage and Examples"
sidebar_label: "[Container] vector"
description: A guide to std::vector, with simple examples of declaration, initialization, element access, insertion, deletion, and other common operations.
last_update:
  date: 2024-04-21
keywords:
  - Programming Language
  - C++
  - STL
  - Container
  - Iterator
  - Adaptor
  - vector
tags:
  - Programming Language
  - C++
  - STL
---

A **`vector`** is a dynamic array from the C++ Standard Template Library (STL). You can start with an empty vector, then add or remove elements as the program runs.

## **Initialization** {#初始化}

### **Initialize with \{value1, value2,…}** {#以-value1-value2-初始化}

- Time Complexity: O(n)

```cpp
#include <vector>
using namespace std;

vector<int> v = {1, 2, 3};
```

### **Initialize with a specified number of elements** {#以特定元素個數初始化}

- Time Complexity: O(n)

```cpp
#include <vector>
using namespace std;

vector<int> v(5); // Create a vector of 5 integers, all initialized to 0
```

### **Initialize with a specified size and initial value** {#以特定元素個數帶有特定初始值初始化}

- Time Complexity: O(n)

```cpp
#include <vector>
using namespace std;

vector<int> v(5, 10); // Initialize a vector with 5 elements, each with an initial value of 10

```

### **Initialize from another vector** {#從其他-vector-初始化}

- Time Complexity: O(n)

```cpp
#include <vector>
using namespace std;

vector<int> original = {1, 2, 3, 4, 5};
vector<int> v(original.begin(), original.end()); // Initialize by copying the original vector

```

### **Initialize an (m, n) 2D vector** {#初始化-size-為-m-n-的-2d-vector}

- Time Complexity: O(m * n)

```cpp
#include <vector>
using namespace std;

vector<vector<int>> v(3, vector<int>(4, 0)); // Initialize a 3-row, 4-column vector with every element set to 0

```

<br/>


## **Element Access** {#取值}

### **Get the ith element: v[i]** {#取得第-ｉ個元素-vi}

- Time Complexity: O(1)

```cpp
vector<int> v = {1, 2, 3};
cout << v[0] << "\n"; // 1
```

### **Access an element safely with .at(): v.at(i)** {#使用-at-方法安全取值-vati}

- Time Complexity: O(1)
- Checks the index and throws an out_of_range exception if it is out of bounds.

```cpp
vector<int> v = {1, 2, 3};
cout << v.at(2); // 3
```

### **Get the first element: v.front()** {#取得第一個元素-vfront}

- Time Complexity: O(1)

```cpp
vector<int> v = {1, 2, 3};
cout << v.front(); // 1
```

### **Get the last element: v.back()** {#取得最後一個元素-vback}

- Time Complexity: O(1)

```cpp
vector<int> v = {1, 2, 3};
cout << v.back(); // 3
```

### **Get a pointer to the data: v.data()** {#取得數據指針-vdata}

- Time Complexity: O(1)
- Provides a pointer for direct access to the vector's elements.

```cpp
vector<int> v = {1, 2, 3};
int* ptr = v.data();
cout << *ptr; // 1
```


<br/>


## **Capacity** {#容量}

### **Get the number of elements: v.size()** {#取得元素個數-vsize}

- Time Complexity: O(1)

```cpp
vector<int> v = {1, 2, 3};
cout << v.size(); // 3
```

### **Check whether the vector is empty: v.empty()** {#檢查-vector-是否為空-vempty}

- Time Complexity: O(1)

```cpp
vector<int> v = {1, 2, 3};
cout << v.empty(); // 0 (false)
```

### **Get the vector's capacity: v.capacity()** {#取得-vector-的容量-vcapacity}

- Time Complexity: O(1)
- Capacity is how many elements the vector can hold before it needs to reallocate. It can be larger than `size()`.

```cpp
vector<int> v = {1, 2, 3};
cout << v.capacity(); // May be 3 or a larger number
```

### **Resize the vector: v.resize(n)** {#改變-vector-的大小-vresizen}

- Time Complexity: O(n) if the new size is greater than the old size
- Change the number of elements. The new `int` elements in this example are initialized to 0.

```cpp
vector<int> v = {1, 2, 3};
v.resize(5);
cout << v.size(); // 5
```

### **Ensure a minimum capacity: v.reserve(n)** {#保證最小容量-vreserven}

- Time Complexity: O(n) if the new capacity is greater than the current capacity
- Ensure that the vector can hold at least n elements, without changing size().

```cpp
vector<int> v = {1, 2, 3};
v.reserve(10);
cout << v.capacity(); // At least 10
```


<br/>


## **Modifiers** {#修改}

### **Append an element: v.push_back()** {#將元素加到-vector-尾端-vpush_back}

- Time Complexity: O(1)

```cpp
vector<int> v = {1, 2, 3};
v.push_back(4); // {1, 2, 3, 4}
```

### **Remove the last element: v.pop_back()** {#刪除-vector-尾端的元素-vpop_back}

- Time Complexity: O(1)

```cpp
vector<int> v = {1, 2, 3, 4};
v.pop_back(); // {1, 2, 3}
```

### **Insert an element: v.insert(pos, val)** {#在-vector-中插入元素-vinsertpos-val}

- Time Complexity: O(n)
- `pos` is an iterator pointing to the insertion position.

```cpp
vector<int> v = {1, 2, 4};
v.insert(v.begin() + 2, 3); // {1, 2, 3, 4}
```

### **Modify an element at a specified position: v[index] = value** {#修改指定位置的元素-vindex--value}

- Time Complexity: O(1)

```cpp
vector<int> v = {1, 2, 3};
v[1] = 5; // {1, 5, 3}
```

### **Remove all elements: v.clear()** {#清空-vector-內的所有元素-vclear}

- Time Complexity: O(n)
- Remove all elements, resetting size to 0 without changing capacity.

```cpp
vector<int> v = {1, 2, 3};
v.clear(); // {}
```

### **Remove an element with `erase()`: v.erase(pos)** {#使用-erase-移除元素-verasepos}

- Time Complexity: O(n)
- `pos` is an iterator pointing to the element to erase.

```cpp
vector<int> v = {1, 2, 3, 4};
v.erase(v.begin() + 1); // {1, 3, 4}
```

### **Remove a range with `erase()`: v.erase(start, end)** {#使用-erase-範圍移除元素-verasestart-end}

- Time Complexity: O(n)
- Erase from the element at `start` up to, and excluding, `end`.

```cpp
vector<int> v = {1, 2, 3, 4, 5};
v.erase(v.begin() + 1, v.begin() + 3); // {1, 4, 5}
```

### **Sort with `sort()`** {#使用-sort-排序}

- Use `sort()` from `<algorithm>` to sort a vector. The default order is ascending.
- Time Complexity: O(n log n)

```cpp
#include <algorithm>
#include <vector>
using namespace std;

vector<int> v = {30, 10, 20};
sort(v.begin(), v.end()); // Sort in ascending order
```

### **Sort with a custom comparator** {#使用自定義比較器排序}

- Provide a custom comparison function to change the order, for example to descending.

```cpp
#include <algorithm>
#include <vector>
using namespace std;

vector<int> v = {30, 10, 20};
sort(v.begin(), v.end(), greater<int>()); // Sort in descending order
```

### **Reverse with `reverse()`** {#使用-reverse-反轉}

- Use `reverse()` from `<algorithm>` to reverse the vector's elements.
- Time Complexity: O(n)

```cpp
#include <algorithm>
#include <vector>
using namespace std;

vector<int> v = {1, 2, 3};
reverse(v.begin(), v.end()); // {3, 2, 1}
```

### **Use iterators to take a `Slice`** {#使用迭代器取得特定範圍的-slice}

- To take a slice, give the vector constructor a pair of iterators that mark the range.
- Copy a range of elements into a new vector.

```cpp
#include <vector>
using namespace std;

vector<int> v = {1, 2, 3, 4, 5};
vector<int> slice(v.begin() + 1, v.begin() + 4); // Slice from index 1 through 3: {2, 3, 4}

```


<br/>


## **Iterators** {#迭代器}

### **Get the beginning iterator: v.begin()** {#取得開始迭代器-vbegin}

- Returns an iterator pointing to the first element.

```cpp
vector<int> v = {1, 2, 3};
auto it = v.begin(); // Points to 1
```

### **Get the end iterator: v.end()** {#取得結束迭代器-vend}

- Returns an iterator pointing one past the last element, usually to mark the end of a range.

```cpp
vector<int> v = {1, 2, 3};
auto it = v.end(); // Points one past 3
```

### **Traverse the vector with iterators** {#使用迭代器遍歷-vector}

- Use iterators to traverse the vector.

```cpp
vector<int> v = {1, 2, 3};
for (auto it = v.begin(); it != v.end(); ++it) {
    cout << *it << " "; // Output: 1 2 3
}
```

### **Get reverse iterators with `rbegin()` and `rend()`** {#使用-rbegin-和-rend-獲得反向迭代器}

- `rbegin()` returns a reverse iterator pointing to the last element.
- `rend()` marks the end of reverse traversal, just before the first element in traversal terms.

```cpp
vector<int> v = {1, 2, 3};
for (auto rit = v.rbegin(); rit != v.rend(); ++rit) {
    cout << *rit << " "; // Output: 3 2 1
}
```

### **Modify elements through iterators** {#使用迭代器修改元素}

- Iterators can modify elements as well as access them.

```cpp
vector<int> v = {1, 2, 3};
auto it = v.begin();
*it = 4; // Change the first element to 4
cout << v[0]; // Output: 4

```


<br/>


## **Reference** {#reference}

- **[Common C++ STL Notes: vector](https://yuihuang.com/cpp-stl-vector/)**
- [**C++ std::vector Usage and Examples**](https://shengyu7697.github.io/std-vector/)
- **[EECS 311: STL Containers](https://courses.cs.northwestern.edu/311/html/stl-summary.html)**