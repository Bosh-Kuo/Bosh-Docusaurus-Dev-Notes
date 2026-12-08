---
title: "C++ unordered_map (STL): Usage and Examples"
sidebar_label: "[Container] unordered_map"
description: A guide to std::unordered_map, with simple examples of initialization, element access, insertion, deletion, and other common operations.
last_update:
  date: 2024-04-28
keywords:
  - Programming Language
  - C++
  - STL
  - Container
  - Iterator
  - Adaptor
  - unordered_map
  - hash table
  - hash map
tags:
  - Programming Language
  - C++
  - STL
---


Both `unordered_map` and `map` store key-value pairs. The data structure behind each one determines how you’ll iterate through it and what lookups cost.

An **unordered_map** uses a **hash table**. A hash function maps keys to **buckets**. Each bucket can be empty or hold multiple entries, and iteration has no sorted order. Insertion, deletion, and lookup take O(1) time on average, but can degrade to **O(n)** in the worst case, such as when many hash collisions occur.

A **map** keeps entries ordered by key. It’s usually implemented with a **red-black tree**, a self-balancing binary search tree. Looking up a key, inserting an entry, or erasing by key takes **O(log n)** time.

## **Initialization** {#初始化}

### **Create an empty unordered_map** {#創建一個空的-unordered_map}

```cpp
#include <unordered_map>
using namespace std;

unordered_map<string, int> umap;
```

### **Create an unordered_map from an existing array** {#利用現有數組創建-unordered_map}

```cpp
#include <unordered_map>
#include <string>
using namespace std;

unordered_map<string, int> umap {
    {"apple", 2},
    {"banana", 3},
    {"orange", 4}
};
```


<br/>


## **Operations** {#操作}

### **Insert an element: umap.insert()** {#插入元素umapinsert}

- Insert a new key-value pair. If the key already exists, the operation has no effect.
- Time Complexity: average O(1), worst case O(n)
- Returns a `pair<iterator, bool>`. The iterator refers to the entry, and the Boolean says whether it was newly inserted.

```cpp
auto result = umap.insert(make_pair("cherry", 5));
if (result.second) {
    cout << "Insert successful" << endl;
} else {
    cout << "Element already exists" << endl;
}
```

### **Erase an element: umap.erase()** {#刪除元素umaperase}

- Time Complexity: average O(1), worst case O(n)
- This key-based overload returns `1` if it erased an element and `0` if the key was absent.

```cpp
size_t numErased = umap.erase("banana");
cout << numErased << " elements erased." << endl;
```

### **Find an element: umap.find()** {#查找元素umapfind}

- Time Complexity: average O(1), worst case O(n)
- Returns an iterator to the element if found, or **umap.end()** otherwise.

```cpp
auto it = umap.find("apple");
if (it != umap.end()) {
    cout << "Found: " << it->first << " -> " << it->second << endl;
} else {
    cout << "Key not found." << endl;
}
```

### **Count a key's occurrences to check whether it exists: umap.count()** {#查詢元素出現次數可用於判斷元素是否存在umapcount}

- An **unordered_map** does not allow duplicate keys, so this function returns only 0 or 1.
- Time Complexity: average O(1), worst case O(n)

```cpp
unordered_map<string, int> umap = {
    {"apple", 1},
    {"banana", 2},
    {"cherry", 3}
};

cout << "Count for 'apple': " << umap.count("apple") << endl;  // Output: 1
cout << "Count for 'orange': " << umap.count("orange") << endl;  // Output: 0
```

### **Access an element: umap.operator[]** {#訪問元素umapoperator}

- Get a reference to the value for a key. If the key is missing, `operator[]` inserts a new entry with a value-initialized mapped value and returns a reference to that value.
- Time Complexity: average O(1), worst case O(n)

```cpp
umap["orange"] = 10;
cout << "Value for 'orange': " << umap["orange"] << endl;
```

### **Remove all elements from the unordered_map: umap.clear()** {#清空-unordered_map-中的所有元素umapclear}

- Remove every element from the container.
- Time Complexity: O(n)

```cpp
umap.clear();
cout << "All elements cleared." << endl;
```

### **Construct an element in place: umap.emplace()** {#在容器內直接構造元素umapemplace}

- Pass the constructor arguments directly to `emplace()`. It can construct the element in place and avoid copying or moving a temporary.
- Time Complexity: average O(1), worst case O(n)
- Like `insert()`, this overload returns an iterator and a Boolean reporting whether it inserted an entry.

```cpp
auto emplaceResult = umap.emplace("grape", 6);
if (emplaceResult.second) {
    cout << "Emplace successful" << endl;
} else {
    cout << "Element already exists" << endl;
}
```


<br/>


## **Element Access** {#取值}

### **Get the number of elements: umap.size()** {#取得元素個數umapsize}

- Time Complexity: O(1)

```cpp
cout << "Number of elements in umap: " << umap.size() << endl;
```

### **Check whether the unordered_map is empty: umap.empty()** {#檢查-unordered_map-是否為空umapempty}

- Time Complexity: O(1)

```cpp
if (umap.empty()) {
    cout << "umap is empty." << endl;
} else {
    cout << "umap is not empty." << endl;
}
```


<br/>


## **Iterators** {#迭代器}

### **Traverse the unordered_map with iterators** {#使用迭代器遍歷-unordered_map}

- An **unordered_map** provides forward iterators for traversing all its key-value pairs.

```cpp
for (auto it = umap.begin(); it != umap.end(); ++it) {
    cout << "Key: " << it->first << ", Value: " << it->second << endl;
}
```


<br/>


## **Hash Policy** {#hash-policy}

### **Get the current load factor: umap.load_factor()** {#獲取當前負載因子umapload_factor}

- Returns the current load factor: **size / bucket_count**. A **bucket** is a basic storage unit within the **hash table**. Each bucket can hold zero, one, or multiple key-value pairs, depending on the hash function and collision-handling method.
- Time Complexity: O(1)

```cpp
cout << "Current load factor: " << umap.load_factor() << endl;
```

### **Get or set the maximum load factor: umap.max_load_factor()** {#獲取最大負載因子umapmax_load_factor}

- Get or set the maximum load factor. Insertions that would exceed this threshold can trigger a rehash.
- Time Complexity: O(1)

```cpp
cout << "Max load factor: " << umap.max_load_factor() << endl;
umap.max_load_factor(0.75);  // Set the maximum load factor
```

### **Adjust the bucket count: umap.rehash()** {#調整-bucket-的數量umaprehash}

- Specify a minimum **bucket** count. This may trigger a **rehash** to meet the requirement.
- Time Complexity: average O(n), worst case O(n^2)

```cpp
umap.rehash(100);  // Allow for at least 100 buckets
```

### **Reserve space to minimize rehashing: umap.reserve()** {#預留空間以最小化-rehashumapreserve}

- Set up enough buckets now so the container can grow to the requested number of elements without another rehash.
- Time Complexity: average O(n), worst case O(n^2)

```cpp
umap.reserve(100);  // Reserve enough space for at least 100 elements
```


<br/>


## **Reference** {#reference}

- **[@cplusplus.com - std::unordered_map](https://cplusplus.com/reference/unordered_map/unordered_map/)**
- **[C++ std::unordered_map Usage and Examples](https://shengyu7697.github.io/std-unordered_map/)**
- **[Common C++ STL Notes: map & unordered_map](https://yuihuang.com/cpp-stl-map/)**