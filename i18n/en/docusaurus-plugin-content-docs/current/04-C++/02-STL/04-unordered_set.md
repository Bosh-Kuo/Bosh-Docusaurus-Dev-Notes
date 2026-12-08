---
title: "C++ unordered_set (STL): Usage and Examples"
sidebar_label: "[Container] unordered_set"
description: A guide to std::unordered_set, with simple examples of initialization, element access, insertion, deletion, and other common operations.
last_update:
  date: 2024-04-28
keywords:
  - Programming Language
  - C++
  - STL
  - Container
  - Iterator
  - Adaptor
  - unordered_set
  - hash table
  - hash set
tags:
  - Programming Language
  - C++
  - STL
---


## **Initialization** {#初始化}

### **Create an empty unordered_set** {#創建一個空的-unordered_set}

```cpp
#include <unordered_set>
using namespace std;

unordered_set<int> uset;
```

### **Create an unordered_set from an existing array** {#利用現有數組創建-unordered_set}

```cpp
#include <unordered_set>
#include <vector>
using namespace std;

vector<int> vec = {10, 20, 30, 20};
unordered_set<int> uset(vec.begin(), vec.end());  // {10, 20, 30}
```

<br/>


## **Operations** {#操作}

### **Insert an element: uset.insert()** {#插入元素usetinsert}

- Time Complexity: average O(1), worst case O(n)
- Returns a `pair<iterator, bool>`. The iterator refers to the element, and the Boolean tells you whether this call inserted it.

```cpp
auto result = uset.insert(40);
if (result.second) {
    cout << "Insert successful" << endl;
} else {
    cout << "Element already exists" << endl;
}
```

### **Erase an element: uset.erase()** {#刪除元素useterase}

- Time Complexity: average O(1), worst case O(n)
- This key-based overload returns `1` if it erased an element and `0` if the key was absent.

```cpp
size_t numErased = uset.erase(30);
cout << numErased << " elements erased." << endl;
```

### **Clear the set: uset.clear()** {#清空集合usetclear}

- Remove every element from the container.
- Time Complexity: O(n)

```cpp
uset.clear();
cout << "All elements cleared." << endl;
```

### **Find an element: uset.find()** {#查找元素usetfind}

- Time Complexity: average O(1), worst case O(n)
- Returns an iterator to the element if found, or **uset.end()** otherwise.

```cpp
auto it = uset.find(20);
if (it != uset.end()) {
    cout << "Found: " << *it << endl;
} else {
    cout << "Element not found." << endl;
}
```

### **Count occurrences of an element: uset.count()** {#查詢元素出現次數usetcount}

- An **unordered_set** does not allow duplicates, so this function returns only 0 or 1.
- Time Complexity: average O(1), worst case O(n)

```cpp
unordered_set<int> uset = {10, 20, 30, 40, 50};

cout << "Count for 20: " << uset.count(20) << endl;  // Output: 1
cout << "Count for 60: " << uset.count(60) << endl;  // Output: 0
```

### **Construct an element in place: uset.emplace()** {#在容器內直接構造元素usetemplace}

- Try to construct an element directly in the set. This can avoid the temporary object you might otherwise pass to `insert()`.
- Time Complexity: average O(1), worst case O(n)
- Like `insert()`, this overload returns an iterator and a Boolean reporting whether it inserted an element.

```cpp
auto emplaceResult = uset.emplace(50);
if (emplaceResult.second) {
    cout << "Emplace successful" << endl;
} else {
    cout << "Element already exists" << endl;
}
```


<br/>


## **Element Access** {#取值}

### **Get the number of elements: uset.size()** {#取得元素個數usetsize}

- Time Complexity: O(1)

```cpp
cout << "Number of elements in uset: " << uset.size() << endl;
```

### **Check whether the unordered_set is empty: uset.empty()** {#檢查-unordered_set-是否為空usetempty}

- Time Complexity: O(1)

```cpp
if (uset.empty()) {
    cout << "uset is empty." << endl;
} else {
    cout << "uset is not empty." << endl;
}
```

### **Get the maximum possible element count: uset.max_size()** {#獲取最大可能元素數usetmax_size}

- Returns the maximum number of elements the **unordered_set** can hold.
- Time Complexity: O(1)

```cpp
cout << "Maximum size of uset: " << uset.max_size() << endl;
```


<br/>


## **Iterators** {#迭代器}

### **Traverse the unordered_set with iterators** {#使用迭代器遍歷-unordered_set}

```cpp
for (auto it = uset.begin(); it != uset.end(); ++it) {
    cout << *it << " ";
}
cout << endl;
```


<br/>


## **Hash Policy** {#hash-policy}

### **Get the current load factor: uset.load_factor()** {#獲取當前負載因子usetload_factor}

- Returns the current load factor: **size / bucket_count**
- Time Complexity: O(1)

```cpp
cout << "Current load factor: " << uset.load_factor() << endl;
```

### **Get or set the maximum load factor: uset.max_load_factor()** {#獲取最大負載因子usetmax_load_factor}

- Get or set the maximum load factor. Insertions that would exceed this threshold can trigger a rehash.
- Time Complexity: O(1)

```cpp
cout << "Max load factor: " << uset.max_load_factor() << endl;
uset.max_load_factor(0.75);  // Set the maximum load factor
```

### **Adjust the bucket count: uset.rehash()** {#調整桶的數量usetrehash}

- Specify a minimum **bucket** count. This may trigger a **rehash** to meet the requirement.
- Time Complexity: average O(n), worst case O(n^2)

```cpp
uset.rehash(100);  // Allow for at least 100 buckets
```

### **Reserve space to minimize rehashing: uset.reserve()** {#預留空間以最小化重哈希usetreserve}

- Set up enough buckets now so the container can grow to the requested number of elements without another rehash.
- Time Complexity: average O(n), worst case O(n^2)

```cpp
uset.reserve(100);  // Reserve enough space for at least 100 elements
```


<br/>


## **Reference** {#reference}

- **[@cpluspluse.com - std::unordered_set](https://cplusplus.com/reference/unordered_set/unordered_set/)**
- **[C++ std::unordered_set Usage and Examples](https://shengyu7697.github.io/std-unordered_set/)**