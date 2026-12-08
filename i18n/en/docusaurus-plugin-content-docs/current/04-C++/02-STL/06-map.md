---
title: "C++ map (STL): Usage and Examples"
sidebar_label: "[Container] map"
description: A guide to std::map, with simple examples of initialization, element access, insertion, deletion, and other common operations.
last_update:
  date: 2024-06-01
keywords:
  - Programming Language
  - C++
  - STL
  - Container
  - Iterator
  - Adaptor
  - map
  - hash table
  - hash map
tags:
  - Programming Language
  - C++
  - STL
---

A **`map`** is an associative container in the C++ Standard Template Library (STL) that keeps key-value pairs sorted by key. A common implementation uses a **red-black tree**, a self-balancing binary search tree. Lookup, insertion, and erasure by key take **O(log n)** time. Let’s look at how to create a map, work with entries, and iterate through them.

## **Initialization** {#初始化}

### **Create an empty map** {#創建一個空的-map}

```cpp
#include <map>
using namespace std;

map<string, int> omap;
```

### **Create a map from an existing array** {#利用現有數組創建-map}

```cpp
#include <map>
#include <string>
using namespace std;

map<string, int> omap {
    {"apple", 2},
    {"banana", 3},
    {"orange", 4}
};
```

## **Operations** {#操作}

### **Insert an element: omap.insert()** {#插入元素omapinsert}

- Insert a new key-value pair. If the key already exists, the operation has no effect.
- Time Complexity: O(log n)
- Returns a `pair<iterator, bool>`. The iterator refers to the entry, and the Boolean says whether it was newly inserted.

```cpp
auto result = omap.insert(make_pair("cherry", 5));
if (result.second) {
    cout << "Insert successful" << endl;
} else {
    cout << "Element already exists" << endl;
}
```

### **Erase an element: omap.erase()** {#刪除元素omaperase}

- Time Complexity: O(log n)
- This key-based overload returns `1` if it erased an element and `0` if the key was absent.

```cpp
size_t numErased = omap.erase("banana");
cout << numErased << " elements erased." << endl;
```

### **Find an element: omap.find()** {#查找元素omapfind}

- Time Complexity: O(log n)
- Returns an iterator to the element if found, or **omap.end()** otherwise.

```cpp
auto it = omap.find("apple");
if (it != omap.end()) {
    cout << "Found: " << it->first << " -> " << it->second << endl;
} else {
    cout << "Key not found." << endl;
}
```

### **Count occurrences of a key: omap.count()** {#查詢元素出現次數omapcount}

- A **map** does not allow duplicate keys, so this function returns only 0 or 1.
- Time Complexity: O(log n)

```cpp
cout << "Count for 'apple': " << omap.count("apple") << endl;  // Output: 1
cout << "Count for 'orange': " << omap.count("orange") << endl;  // Output: 0
```

### **Access an element: omap.operator[]** {#訪問元素omapoperator}

- Get a reference to the value for a key. If the key is missing, `operator[]` inserts a new entry with a value-initialized mapped value and returns a reference to that value.
- Time Complexity: O(log n)

```cpp
omap["orange"] = 10;
cout << "Value for 'orange': " << omap["orange"] << endl;
```

### **Remove all elements from the map: omap.clear()** {#清空-map-中的所有元素omapclear}

- Remove every element from the container.
- Time Complexity: O(n)

```cpp
omap.clear();
cout << "All elements cleared." << endl;
```

### **Construct an element in place: omap.emplace()** {#在容器內直接構造元素omapemplace}

- Pass the constructor arguments directly to `emplace()`. It can construct the element in place and avoid copying or moving a temporary.
- Time Complexity: O(log n)
- Like `insert()`, this overload returns an iterator and a Boolean reporting whether it inserted an entry.

```cpp
auto emplaceResult = omap.emplace("grape", 6);
if (emplaceResult.second) {
    cout << "Emplace successful" << endl;
} else {
    cout << "Element already exists" << endl;
}
```

## **Element Access** {#取值}

### **Get the number of elements: omap.size()** {#取得元素個數omapsize}

- Time Complexity: O(1)

```cpp
cout << "Number of elements in omap: " << omap.size() << endl;
```

### **Check whether the map is empty: omap.empty()** {#檢查-map-是否為空omapempty}

- Time Complexity: O(1)

```cpp
if (omap.empty()) {
    cout << "omap is empty." << endl;
} else {
    cout << "omap is not empty." << endl;
}
```

## **Iterators** {#迭代器}

### **Iterate through the map in key order** {#使用順向迭代器遍歷-map}

- A **map** provides bidirectional iterators for traversing all its key-value pairs.

```cpp
for (auto it = omap.begin(); it != omap.end(); ++it) {
    cout << "Key: " << it->first << ", Value: " << it->second << endl;
}
```

### **Traverse the map with reverse iterators** {#使用反向迭代器遍歷-map}

- A **map** provides reverse iterators for traversing all its key-value pairs in reverse order.

```cpp
for (auto rit = omap.rbegin(); rit != omap.rend(); ++rit) {
    cout << "Key: " << rit->first << ", Value: " << rit->second << endl;
}

```

## **Reference** {#reference}

- [**@cplusplus.com - std::map**](https://cplusplus.com/reference/map/map/)
- [**C++ std::map Usage and Examples**](https://cplusplus.com/reference/map/map/)