---
title: "C++ upper_bound, lower_bound (STL): Usage and Examples"
sidebar_label: "[Algorithms] upper_bound & lower_bound"
description: A guide to the C++ STL upper_bound and lower_bound functions for searching sorted ranges, with complete examples of each.
last_update:
  date: 2024-06-04
keywords:
  - Programming Language
  - C++
  - STL
  - Iterator
  - Algorithms
  - upper_bound
  - lower_bound
tags:
  - Programming Language
  - C++
  - STL
---

When you need the boundaries around a value in a **sorted range**, reach for the C++ STL’s `lower_bound` and `upper_bound`. Both use binary search and take O(log n) comparisons. With random-access iterators, such as those from a vector, deque, or array, the search also takes O(log n) time.

- `lower_bound`: returns an iterator to the first element not less than (≥) the specified value.
- `upper_bound`: returns an iterator to the first element greater than (>) the specified value.

## **upper_bound** {#upper_bound}

**Definition:**

```cpp
template <class ForwardIterator, class T>
ForwardIterator upper_bound (ForwardIterator first, ForwardIterator last, const T& val);
```

**Parameters:**

- `first`: the beginning iterator of the range.
- `last`: the end iterator of the range.
- `val`: the value to search for.

**Return value:**

Returns an iterator to the first element greater than `val`. If the range has no such element, it returns `last`.

```cpp
#include <iostream>
#include <algorithm>
#include <vector>

using namespace std;

int main() {
    vector<int> v = {10, 20, 30, 40, 50};
    auto it = upper_bound(v.begin(), v.end(), 30);
    
    if (it != v.end()) {
        cout << "First element greater than 30 is " << *it << endl;
    } else {
        cout << "No element greater than 30 found." << endl;
    }

    return 0;
}

// First element greater than 30 is 40
```

## **lower_bound** {#lower_bound}

**Definition:**

```cpp
template <class ForwardIterator, class T>
ForwardIterator lower_bound (ForwardIterator first, ForwardIterator last, const T& val);
```

**Parameters:**

- `first`: the beginning iterator of the range.
- `last`: the end iterator of the range.
- `val`: the value to compare against.

**Return value:**

Returns an iterator to the first element in the range that is greater than or equal to `val`. If all elements are smaller, or the range is empty, it returns `last`.

```cpp
#include <iostream>
#include <algorithm>
#include <vector>

using namespace std;

int main() {
    vector<int> v = {10, 20, 30, 40, 50};
    auto it = lower_bound(v.begin(), v.end(), 30);
    
    if (it != v.end()) {
        cout << "First element not less than 30 is " << *it << endl;
    } else {
        cout << "No element not less than 30 found." << endl;
    }

    return 0;
}
// First element not less than 30 is 30
```

## **Reference** {#reference}

- [**@cplusplus.com - std::upper_bound**](https://cplusplus.com/reference/algorithm/upper_bound/)
- [**@cplusplus.com - std::lower_bound**](https://cplusplus.com/reference/algorithm/lower_bound/)
- [**C++ STL Binary Search: lower_bound / upper_bound in Detail**](https://blog.csdn.net/qq_37454669/article/details/124884772)