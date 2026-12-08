---
title: "Getting to Know STL: A Quick Tour of the C++ Standard Template Library"
sidebar_label: "STL introduction"
description: A beginner's tour of STL, covering containers, iterators, algorithms, functors, and adaptors, with links for learning more about the C++ Standard Template Library.
last_update:
  date: 2024-04-10
keywords:
  - Programming Language
  - C++
  - STL
  - Container
  - Algorithms
  - Iterator
  - Functor
  - Adaptor
tags:
  - Programming Language
  - C++
  - STL
---

## **What Is STL?** {#stl-是什麼}

The **Standard Template Library** (STL) gives C++ programmers containers such as vectors, linked lists, and hash tables, along with algorithms for everyday tasks like searching and sorting. The design follows **generic programming**. Its data structures and algorithms use **templates**, so the same code can work with any type that meets its requirements.

STL has five main components:

- **Containers**
- **Algorithms**
- **Iterators**
- **Functors**
- **Adaptors**


<br/>


## **Containers** {#容器-container}

A **container** is a class template that stores data. Each STL container provides the operations of a particular data structure.

### **Container Types** {#容器類型}

STL provides the following container categories:

- **Sequence containers**
    - **[vector](https://cplusplus.com/reference/vector/vector/)**: A dynamically resizable array. It supports fast random access, but insertion and removal in the middle can be slower.
    - **[deque](https://cplusplus.com/reference/deque/deque/)**: Similar to `vector`, but designed for efficient insertion and removal at both ends.
    - **[list](https://cplusplus.com/reference/list/list/)**: A doubly linked list. Given an iterator to the position, insertion and removal are fast. Finding a position by index requires traversal.
    - **[forward_list](https://cplusplus.com/reference/forward_list/forward_list/)**: A linked list that supports forward traversal only, using less space than `list`.
- **Associative containers**
    - **[set](https://cplusplus.com/reference/set/set/)**: A set of unique elements kept in sorted order, commonly implemented with a red-black tree.
    - **[multiset](https://cplusplus.com/reference/set/multiset/)**: Similar to `set`, but allows duplicate elements.
    - **[map](https://cplusplus.com/reference/map/map/)**: An ordered collection of key-value pairs with unique keys, commonly implemented with a red-black tree.
    - **[multimap](https://cplusplus.com/reference/map/multimap/)**: Similar to `map`, but allows multiple values for a key.
- **Unordered associative containers**
    - **[unordered_set](https://cplusplus.com/reference/unordered_set/unordered_set/)**: A set implemented with a hash table, with unique elements and fast lookup but no automatic ordering.
    - **[unordered_multiset](https://cplusplus.com/reference/unordered_set/unordered_multiset/)**: Similar to `unordered_set`, but allows duplicate elements.
    - **[unordered_map](https://cplusplus.com/reference/unordered_map/unordered_map/)**: A collection of key-value pairs implemented with a hash table for fast lookup.
    - **[unordered_multimap](https://cplusplus.com/reference/unordered_map/unordered_multimap/)**: Similar to `unordered_map`, but allows multiple values for a key.

### **Container Operations** {#容器操作方法}

Look for operations like these when you work with an STL container. The exact set depends on the container.

- **size()**: Returns the number of elements.
- **empty()**: Checks whether the container is empty.
- **insert()**: Inserts elements.
- **erase()**: Removes elements.
- **clear()**: Removes all elements.

### **Using Containers** {#如何使用容器}

Start by including the appropriate STL header. For a vector, for example:

```cpp
#include <vector>
```

With the headers included, we can use STL data structures, algorithms, and functions. This example stores a sequence of integers in a vector:

```cpp
#include <vector>

int main() {
  std::vector<int> numbers = {1, 5, 3, 4, 3};

  // Iterators
  for (auto it = numbers.begin(); it != numbers.end(); ++it) {
    std::cout << *it << " ";
  }

  // Algorithms
  std::sort(numbers.begin(), numbers.end());

  // Functions
  std::cout << std::count(numbers.begin(), numbers.end(), 3) << std::endl;

  return 0;
}

// 1 5 3 4 3
// 1 3 3 4 5
// 2
```


<br/>


## **Iterators** {#迭代器-iterator}

An **iterator** lets you access, traverse, and sometimes modify a container’s elements. Think of it as a generalized pointer. Many iterators let us refer to an element and advance to the next one, and the operations available depend on the iterator’s category.

Some key properties of iterators:

- They can point to elements in a container.
- Incrementing moves to the next element. Bidirectional iterators can also move backward.
- Two iterators can be compared to determine the positions of the elements they point to.
- They let STL algorithms such as `std::sort` and `std::find` operate on containers.

### **Standard Container Iterator Operators** {#標準容器迭代器的運算符}

Common iterator operators include:

- `*iter` : Dereferences the iterator to access the value it points to.
- `iter->member`: Accesses a member when the iterator points to a struct or class object.
- `iter++ or ++iter`: Increments the iterator to the next element.
- `iter--` or `--iter`: Decrements the iterator to the previous element (bidirectional and random-access iterators only).
- `iter1 - iter2` finds the distance between two random-access iterators in the same range. Adding an integer offset moves a random-access iterator by that many positions.
- `iter1 == iter2`: Checks whether two iterators point to the same element.
- `iter1 != iter2`: Checks whether two iterators point to different elements.

### **Iterator Categories** {#迭代器類型}

STL provides five basic iterator categories:

| Iterator type                        | Capabilities                               | Example                               |
| --------------------------------- | ---------------------------------------- | ---------------------------------- |
| Input iterator         | Reads elements in a sequence and moves in one direction only.     | istream                            |
| Output iterator        | Writes elements in a sequence and moves in one direction only.   | ostream, inserter                  |
| Forward iterator       | Supports access and modification in one direction.                       | forward_list                       |
| Bidirectional iterator | Adds backward movement to the capabilities of a forward iterator. | list, set, multiset, map, multimap |
| Random-access iterator | Supports direct access to any element; the most capable category.   | vector, deque, array, string       |

### **Other Iterators** {#其他迭代器}

STL also provides iterators for specific purposes:

| Iterator type                  | Capabilities                                   | Example                                    |
| --------------------------- | -------------------------------------------- | --------------------------------------- |
| Reverse iterator | Traverses a container in reverse order.                   | vector, list, deque                     |
| Insert iterator  | Inserts elements rather than accessing existing ones. | inserter, back_inserter, front_inserter |
| Stream iterator    | Reads data from or writes data to streams.                         | istream_iterator, ostream_iterator      |
| Move iterator    | Moves elements rather than copying them, to improve performance.       | make_move_iterator                      |

### **Usage Example** {#使用範例}

This example uses iterators to traverse and modify container elements:

```cpp
#include <vector>
#include <list>
#include <iostream>
#include <iterator> // For inserter and fill_n

using namespace std;

int main() {
    // Traverse the vector
    vector<int> v = {1, 2, 3, 4, 5};
    for(auto it = v.begin(); it != v.end(); ++it) {
        cout << *it << " "; // Output: 1 2 3 4 5
    }
    cout << endl;

    // Traverse in reverse
    for(auto rit = v.rbegin(); rit != v.rend(); ++rit) {
        cout << *rit << " "; // Output: 5 4 3 2 1
    }
    cout << endl;

    // Modify an element in the list
    list<string> lst = {"apple", "banana", "orange"};
    auto it = lst.begin();
    *it = "pear"; // lst becomes {"pear", "banana", "orange"}

    // Insert elements with inserter
    vector<int> v2;
    fill_n(inserter(v2, v2.begin()), 5, 100); // v2 becomes {100, 100, 100, 100, 100}

    return 0;
}
```


<br/>


## **Algorithms** {#演算法-algorithms}

STL offers many algorithms for working with containers. They are defined in the `<algorithm>` and `<numeric>` headers.

They can be grouped by purpose:

### **Non-modifying Sequence Operations** {#非變動序列操作}

These algorithms leave the input unchanged and are typically used for queries or predicate checks.



| Algorithm                                                          | Purpose                                     | Example                                                 | Time Complexity |
| --------------------------------------------------------------- | ---------------------------------------- | ---------------------------------------------------- | ---------- |
| [all_of](https://cplusplus.com/reference/algorithm/all_of/)     | Checks whether every element in a range satisfies a predicate   | all_of(v.begin(), v.end(), pred)                     | O(n)       |
| [any_of](https://cplusplus.com/reference/algorithm/any_of/)     | Checks whether any element in a range satisfies a predicate | any_of(v.begin(), v.end(), pred)                     | O(n)       |
| [none_of](https://cplusplus.com/reference/algorithm/none_of/)   | Checks whether no elements in a range satisfy a predicate       | none_of(v.begin(), v.end(), pred)                    | O(n)       |
| [find](https://cplusplus.com/reference/algorithm/find/)         | Finds the first element equal to a specified value       | find(v.begin(), v.end(), value)                      | O(n)       |
| [find_if](https://cplusplus.com/reference/algorithm/find_if/)   | Finds the first element satisfying a predicate         | find_if(v.begin(), v.end(), pred)                    | O(n)       |
| [count](https://cplusplus.com/reference/algorithm/count/)       | Counts elements equal to a specified value           | count(v.begin(), v.end(), value)                     | O(n)       |
| [count_if](https://cplusplus.com/reference/algorithm/count_if/) | Counts elements satisfying a predicate         | count_if(v.begin(), v.end(), pred)                   | O(n)       |
| [equal](https://cplusplus.com/reference/algorithm/equal/)       | Checks whether all elements in two ranges are equal         | equal(v1.begin(), v1.end(), v2.begin())              | O(n)       |
| [search](https://cplusplus.com/reference/algorithm/search/)     | Finds the first occurrence of a sequence within a range | search(v.begin(), v.end(), subv.begin(), subv.end()) | O(n*m)     |

### **Modifying Sequence Operations** {#變動序列操作}

These algorithms modify the elements they operate on.

| Algorithm                                                                      | Purpose                               | Example                                            | Time Complexity |
| --------------------------------------------------------------------------- | ---------------------------------- | ----------------------------------------------- | ---------- |
| [copy](https://cplusplus.com/reference/algorithm/copy/)                     | Copies elements into another range         | copy(v.begin(), v.end(), dest.begin())          | O(n)       |
| [copy_n](https://cplusplus.com/reference/algorithm/copy_n/)                 | Copies a specified number of elements into another range       | copy_n(v.begin(), n, dest.begin())              | O(n)       |
| [copy_if](https://cplusplus.com/reference/algorithm/copy_if/)               | Copies elements satisfying a predicate into another range         | copy_if(v.begin(), v.end(), dest.begin(), pred) | O(n)       |
| [copy_backward](https://cplusplus.com/reference/algorithm/copy_backward/)   | Copies elements backward into another range             | copy_backward(v.begin(), v.end(), dest.end())   | O(n)       |
| [move](https://cplusplus.com/reference/algorithm/move/)                     | Moves elements into another range         | move(v.begin(), v.end(), dest.begin())          | O(n)       |
| [move_backward](https://cplusplus.com/reference/algorithm/move_backward/)   | Moves elements backward into another range             | move_backward(v.begin(), v.end(), dest.end())   | O(n)       |
| [swap](https://cplusplus.com/reference/algorithm/swap/)                     | Swaps two values                   | swap(a, b)                                      | O(1)       |
| [transform](https://cplusplus.com/reference/algorithm/transform/)           | Transforms elements and stores the results in another range | transform(v.begin(), v.end(), dest.begin(), op) | O(n)       |
| [remove](https://cplusplus.com/reference/algorithm/remove/)                 | Removes all elements equal to a specified value           | remove(v.begin(), v.end(), value)               | O(n)       |
| [remove_if](https://cplusplus.com/reference/algorithm/remove_if/)           | Removes all elements satisfying a predicate             | remove_if(v.begin(), v.end(), pred)             | O(n)       |
| [fill](https://cplusplus.com/reference/algorithm/fill/)                     | Assigns a specified value to every element in a range     | fill(v.begin(), v.end(), value)                 | O(n)       |
| [fill_n](https://cplusplus.com/reference/algorithm/fill_n/)                 | Assigns a specified value to a given number of elements       | fill_n(v.begin(), n, value)                     | O(n)       |
| [replace](https://cplusplus.com/reference/algorithm/replace/)               | Replaces all elements equal to a specified value           | replace(v.begin(), v.end(), old_val, new_val)   | O(n)       |
| [replace_if](https://cplusplus.com/reference/algorithm/replace_if/)         | Replaces elements satisfying a predicate                   | replace_if(v.begin(), v.end(), pred, new_val)   | O(n)       |
| [unique](https://cplusplus.com/reference/algorithm/unique/)                 | Moves consecutive duplicates out of the kept range and returns its new logical end | unique(v.begin(), v.end())                      | O(n)       |
| [reverse](https://cplusplus.com/reference/algorithm/reverse/)               | Reverses the order of elements               | reverse(v.begin(), v.end())                     | O(n)       |
| [rotate](https://cplusplus.com/reference/algorithm/rotate/)                 | Rotates the elements to the left             | rotate(v.begin(), v.middle(), v.end())          | O(n)       |
| [random_shuffle](https://cplusplus.com/reference/algorithm/random_shuffle/) | Randomly reorders the elements               | random_shuffle(v.begin(), v.end())              | O(n)       |

### **Partitioning Operations** {#分割操作}

These algorithms rearrange elements in a sequence.

| Algorithm                                                                          | Purpose                                                   | Example                                                                   | Time Complexity |
| ------------------------------------------------------------------------------- | ------------------------------------------------------ | ---------------------------------------------------------------------- | ---------- |
| [is_partitioned](https://cplusplus.com/reference/algorithm/is_partitioned/)     | Checks whether a range is partitioned into two groups by a predicate       | is_partitioned(v.begin(), v.end(), pred)                               | O(n)       |
| [partition](https://cplusplus.com/reference/algorithm/partition/)               | Reorders a range so elements satisfying a predicate come first | partition(v.begin(), v.end(), pred)                                    | O(n)       |
| [stable_partition](https://cplusplus.com/reference/algorithm/stable_partition/) | Partitions by a predicate while preserving relative order                     | stable_partition(v.begin(), v.end(), pred)                             | O(n log n) |
| [partition_copy](https://cplusplus.com/reference/algorithm/partition_copy/)     | Copies elements into two containers according to a predicate                       | partition_copy(v.begin(), v.end(), dest1.begin(), dest2.begin(), pred) | O(n)       |
| [partition_point](https://cplusplus.com/reference/algorithm/partition_point/)   | Returns an iterator to the beginning of the second partition           | partition_point(v.begin(), v.end(), pred)                              | O(log n)   |

### **Sorting Operations** {#排序操作}

These algorithms sort container elements.

| Algorithm                                                                  | Purpose                                                      | Example                                         | Time Complexity |
| ----------------------------------------------------------------------- | --------------------------------------------------------- | -------------------------------------------- | ---------- |
| [sort](https://cplusplus.com/reference/algorithm/sort/)                 | Sorts the elements in a range                                    | sort(v.begin(), v.end())                     | O(n log n) |
| [stable_sort](https://cplusplus.com/reference/algorithm/stable_sort/)   | Sorts stably, preserving the order of equal elements            | stable_sort(v.begin(), v.end())              | O(n log n) |
| [partial_sort](https://cplusplus.com/reference/algorithm/partial_sort/) | Partially sorts a range so the specified portion is sorted      | partial_sort(v.begin(), v.middle(), v.end()) | O(n log k) |
| [nth_element](https://cplusplus.com/reference/algorithm/nth_element/)   | Rearranges a range so the nth element occupies its final sorted position | nth_element(v.begin(), v.nth(), v.end())     | O(n)       |

### **Binary Search Operations** {#二分搜尋操作}

Binary search algorithms require a sorted sequence and are often used together with `sort`.

| Algorithm                                                                    | Purpose                                             | Example                                     | Time Complexity |
| ------------------------------------------------------------------------- | ------------------------------------------------ | ---------------------------------------- | ---------- |
| [lower_bound](https://cplusplus.com/reference/algorithm/lower_bound/)     | Finds the first element greater than or equal to a value       | lower_bound(v.begin(), v.end(), value)   | O(log n)   |
| [upper_bound](https://cplusplus.com/reference/algorithm/upper_bound/)     | Finds the first element greater than a value             | upper_bound(v.begin(), v.end(), value)   | O(log n)   |
| [equal_range](https://cplusplus.com/reference/algorithm/equal_range/)     | Returns lower_bound and upper_bound as a pair of iterators | equal_range(v.begin(), v.end(), value)   | O(log n)   |
| [binary_search](https://cplusplus.com/reference/algorithm/binary_search/) | Checks whether a sorted range contains a value               | binary_search(v.begin(), v.end(), value) | O(log n)   |

### **Merge Operations** {#合併操作}

Merge algorithms require sorted sequences and are often used together with `sort`.

| Algorithm                                                                          | Purpose                                                               | Example                                                                         | Time Complexity |
| ------------------------------------------------------------------------------- | ------------------------------------------------------------------ | ---------------------------------------------------------------------------- | ---------- |
| [merge](https://cplusplus.com/reference/algorithm/merge/)                       | Merges two sorted sequences into a sorted result                               | merge(v1.begin(), v1.end(), v2.begin(), v2.end(), result.begin())            | O(n + m)   |
| [inplace_merge](https://cplusplus.com/reference/algorithm/inplace_merge/)       | Merges two consecutive sorted ranges in place                                   | inplace_merge(v.begin(), v.middle(), v.end())                                | O(n log n) |
| [includes](https://cplusplus.com/reference/algorithm/includes/)                 | Checks whether a sorted range includes all elements of another sorted range               | includes(v1.begin(), v1.end(), v2.begin(), v2.end())                         | O(n + m)   |
| [set_union](https://cplusplus.com/reference/algorithm/set_union/)               | Combines two sorted ranges into a union without duplicates         | set_union(v1.begin(), v1.end(), v2.begin(), v2.end(), result.begin())        | O(n + m)   |
| [set_intersection](https://cplusplus.com/reference/algorithm/set_intersection/) | Produces the intersection of two sorted ranges                                           | set_intersection(v1.begin(), v1.end(), v2.begin(), v2.end(), result.begin()) | O(n + m)   |
| [set_difference](https://cplusplus.com/reference/algorithm/set_difference/)     | Produces elements in the first sorted range but not the second | set_difference(v1.begin(), v1.end(), v2.begin(), v2.end(), result.begin())   | O(n + m)   |

### **Heap Operations** {#堆操作}

These algorithms perform heap operations on vectors.

| Algorithm                                                            | Purpose                                                     | Example                                              | Time Complexity |
| ----------------------------------------------------------------- | -------------------------------------------------------- | ------------------------------------------------- | ---------- |
| [make_heap](https://cplusplus.com/reference/algorithm/make_heap/) | Rearranges a range into a heap      | make_heap(v.begin(), v.end())                     | O(n)       |
| [sort_heap](https://cplusplus.com/reference/algorithm/sort_heap/) | Sorts a heap into an ordered sequence       | sort_heap(v.begin(), v.end())                     | O(n log n) |
| [push_heap](https://cplusplus.com/reference/algorithm/push_heap/) | Adds an element while preserving the heap properties                 | v.push_back(value); push_heap(v.begin(), v.end()) | O(log n)   |
| [pop_heap](https://cplusplus.com/reference/algorithm/pop_heap/)   | Removes the largest (or smallest) element while preserving the heap properties | pop_heap(v.begin(), v.end()); v.pop_back()        | O(log n)   |

### **Numeric Operations** {#遍歷統計操作}

These algorithms are defined in `<numeric>`.

| Algorithm                                                                              | Purpose                                                         | Example                                                           | Time Complexity |
| ----------------------------------------------------------------------------------- | ------------------------------------------------------------ | -------------------------------------------------------------- | ---------- |
| [accumulate](https://cplusplus.com/reference/numeric/accumulate/)                   | Computes a sum or accumulated result over a range                       | accumulate(v.begin(), v.end(), initial_value)                  | O(n)       |
| [inner_product](https://cplusplus.com/reference/numeric/inner_product/)             | Computes an inner product by multiplying corresponding elements and accumulating the results     | inner_product(v1.begin(), v1.end(), v2.begin(), initial_value) | O(n)       |
| [partial_sum](https://cplusplus.com/reference/numeric/partial_sum/)                 | Computes each prefix sum and stores the results in another range | partial_sum(v.begin(), v.end(), result.begin())                | O(n)       |
| [adjacent_difference](https://cplusplus.com/reference/numeric/adjacent_difference/) | Computes differences between adjacent elements and stores them in another range             | adjacent_difference(v.begin(), v.end(), result.begin())        | O(n)       |
| [iota](https://cplusplus.com/reference/numeric/iota/)                               | Fills a range by repeatedly incrementing the starting value                               | iota(v.begin(), v.end(), start_value)                          | O(n)       |


<br/>


## **Functors** {#仿函數-functor}

A **functor**, also called a **function object**, is an instance of a class or struct that defines `operator()`. You call it like a function, and it can remember state or expose other member functions. That comes in handy when an operation needs to carry some data with it.

Here is a simple functor:

```cpp
struct Sum {
    int operator()(int a, int b) {
        return a + b;
    }
};
```

Call it like an ordinary function:

```cpp
Sum add;
int result = add(3, 4); // result = 7
```

A functor can also hold its own state:

```cpp
struct Multiplier {
    int factor;
    Multiplier(int f) : factor(f) {}
    int operator()(int a) {
        return a * factor;
    }
};
```

### **Why Use Functors?** {#為什麼要使用仿函數呢}

1. **Remembering state**:
- Functors can store state. For example, they are useful for an adder that remembers the running total.
- Example: a counter that increments and remembers its total each time it is called.
    
    ```cpp
    class Counter {
    public:
        Counter(): count(0) {}
        int operator()() { return ++count; }
    
    private:
        int count;
    };
    
    Counter counter;
    cout << counter(); // Output: 1
    cout << counter(); // Output: 2
    
    ```
    

1. **Customizing behavior**:
   - Create different functor objects for different situations, each with its own behavior and state.
   - For example, create an adder that adds a fixed amount you choose when you construct it.
    
    ```cpp
    class Adder {
    public:
        Adder(int number): number(number) {}
        int operator()(int x) const { return x + number; }
    
    private:
        int number;
    };
    
    Adder addFive(5);
    cout << addFive(3); // Output: 8
    ```
    

2. **Working naturally with STL algorithms**:
   - STL algorithms such as **`sort`** and **`find_if`** often accept functions or functors as arguments, making functors a natural fit.
   - Example: a functor that defines a custom sort order.
    
    ```cpp
    std::vector<int> v = {1, 5, 3, 4, 2};
    std::sort(v.begin(), v.end(), [](int a, int b) { return a > b; }); // A lambda expression is also a kind of functor
    ```


<br/>


## **Adaptors** {#適配器-adaptor}

An **adaptor** is a structural design pattern that converts a class's interface into one its client expects, allowing otherwise incompatible classes to work together. In STL, adaptors change the behavior of containers, iterators, or functions.

### **Types of Adaptors** {#適配器的類型}

C++ has three main kinds of adaptors:

1. **Container adaptors**:
    - These adapt an underlying container to provide a specific interface, as with [**stack**](https://cplusplus.com/reference/stack/stack/), [**queue**](https://cplusplus.com/reference/queue/queue/), and [**priority_queue**](https://cplusplus.com/reference/queue/priority_queue/).
    - Examples:
        - A `stack` can use `vector`, `deque`, or `list` as its underlying container.
        - Using the `stack` adaptor:
            
            ```cpp
            std::stack<int> s;
            s.push(1);
            s.push(2);
            s.push(3);
            while (!s.empty()) {
                std::cout << s.top() << std::endl;
                s.pop();
            }
            ```
            
2. **Iterator adaptors**:
    - These change iterator behavior, as with `reverse_iterator`, `insert_iterator`, and `stream_iterator`.
    - Examples:
        - Using `reverse_iterator` to traverse a container backward:
            
            ```cpp
            std::vector<int> v = {1, 2, 3, 4, 5};
            for (auto it = v.rbegin(); it != v.rend(); ++it) {
                std::cout << *it << " ";
            }
            ```
            
3. **Function adaptors**:
    - These change how a function or function object is called, as with `bind`, `function`, and `not1/not2`.
    - Examples:
        - Using `bind` to create a new function object:
            
            ```cpp
            auto adder = std::bind(std::plus<int>(), std::placeholders::_1, 100);
            std::cout << adder(5); // Output: 105
            ```


<br/>


## **Reference** {#reference}
- **[cplusplus - Standard C++ Library reference](https://cplusplus.com/reference/)**
- **[C++ STL Tutorial](https://cui-jiacai.gitbook.io/c++-stl-tutorial)**
- **[EECS 311: STL Containers](https://courses.cs.northwestern.edu/311/html/stl-summary.html)**
- **[Getting Started with C++ STL.md](https://github.com/fupengfei058/blog/blob/master/C%2B%2B%20STL%E5%85%A5%E9%97%A8.md)**
- **[C++ STL Tutorial](https://www.runoob.com/cplusplus/cpp-stl-tutorial.html)**
- **[YUI HUANG's Algorithm Study Notes](https://yuihuang.com/)**
- **[The C++ Standard Template Library (STL)](https://www.geeksforgeeks.org/the-c-standard-template-library-stl/)**
- **[STL Containers (1): An Introduction](https://jasonblog.github.io/note/c++/stl_rong_qi_4e0029_-_ji_ben_jie_shao.html#vector)**