---
title: "CH4 Variables and Arrays"
sidebar_label: "[Ch4] - Variables and Arrays"
description: C++ Variables and Arrays
last_update:
  date: 2022-02-20
keywords:
  - C++
  - variable
  - array
tags:
  - Programming Language
  - C++
---


:::note
These are my notes from auditing **[Programming Design](http://www.im.ntu.edu.tw/~lckung/courses/public/PD/)**, taught by Professor Ling-Chieh Kung in National Taiwan University's Department of Information Management in Fall 2021. Code from the course is available in my GitHub repository: **[C++ Programming-Design-2021-Fall
](https://github.com/Bosh-Kuo/Cplusplus-Programming-Design-2021-Fall)**
:::


## **Basic Data Types** {#basic-data-type}
### **Limits of C++ Types** {#limit-of-c}
The `<climits>` header defines the limits of integer types. See https://www.cplusplus.com/reference/climits/ for the constants. To use them, include the header:  

<!-- more -->

```cpp
#include <climits>
// C++ headers adapted from C headers start with c
```
See [4_1.cpp](https://github.com/Bosh-Kuo/Cplusplus-Programming-Design-2021-Fall/blob/master/Lecture_Code/4.Variables%20and%20Arrays/4_1.cpp)



### **sizeof** {#sizeof}
Returns the space occupied by a data type, in bytes.
```C++
int a;
sizeof(a);
```
See [4_2.cpp](https://github.com/Bosh-Kuo/Cplusplus-Programming-Design-2021-Fall/blob/master/Lecture_Code/4.Variables%20and%20Arrays/4_2.cpp)



### **overflow** {#overflow}
Storing a value outside the range of its data type.
See [4_3.cpp](https://github.com/Bosh-Kuo/Cplusplus-Programming-Design-2021-Fall/blob/master/Lecture_Code/4.Variables%20and%20Arrays/4_3.cpp)



### **char** {#char}
Encodes a character in one byte (-128 to 127). `It's also an integer!`  
- char c = 'c';  
- char c = 99;
See [4_4.cpp](https://github.com/Bosh-Kuo/Cplusplus-Programming-Design-2021-Fall/blob/master/Lecture_Code/4.Variables%20and%20Arrays/4_4.cpp), [4_5.cpp](https://github.com/Bosh-Kuo/Cplusplus-Programming-Design-2021-Fall/blob/master/Lecture_Code/4.Variables%20and%20Arrays/4_5.cpp)



### **bool** {#bool}
In C++, nonzero numbers are treated as `true`. Keep this in mind when writing control flow.



### **precision** {#precision}
Floating-point numbers often cannot be represented exactly in binary. For example:  
$3.5 = 011.1, 3.25=011.01, 3.375=011.011$. But what about this one?  
$3.4?$  
Only some numbers can be represented exactly as a sum of powers of 2, so precision issues are common with floating-point values.  
See [4_6.cpp](https://github.com/Bosh-Kuo/Cplusplus-Programming-Design-2021-Fall/blob/master/Lecture_Code/4.Variables%20and%20Arrays/4_6.cpp), [4_7.cpp](https://github.com/Bosh-Kuo/Cplusplus-Programming-Design-2021-Fall/blob/master/Lecture_Code/4.Variables%20and%20Arrays/4_7.cpp)


<br/>


## **Constants and casting** {#constants-and-casting}
Variables are like containers. Different types have different capacities and shapes. For example:
- long >= int >= short
-  “Shapes” of int and float are different

### **Casting** {#casting}
- Implicit casting: from a small type to a large type.
- Explicit casting: from a large type to a small type. (The developer must specify the cast explicitly.)



### **Explicit casting** {#explicit-casting}
- int a = 5.6; is best avoided.  
- int a = `static_cast<int>(5.6)`; is clearer. 
  
To cast basic data types, we use static_cast:
> `static_cast<type>(expression)`

<br/>

## **Array** {#array}
### **1D Array** {#1d-array}
Declaration: `data_type array_name [number of elements]  `  
Occupies number of elements * sizeof(data_type) bytes  
See [4_8.cpp](https://github.com/Bosh-Kuo/Cplusplus-Programming-Design-2021-Fall/blob/master/Lecture_Code/4.Variables%20and%20Arrays/4_8.cpp)

C++ arrays are not initialized automatically. Declaring an array only reserves a block of memory, which may contain arbitrary values. Accessing an index outside the declared range may not cause a compilation error, so be careful with array boundaries. If an out-of-bounds access reaches memory belonging to another application, a runtime error occurs.  
See [4_9.cpp](https://github.com/Bosh-Kuo/Cplusplus-Programming-Design-2021-Fall/blob/master/Lecture_Code/4.Variables%20and%20Arrays/4_9.cpp), [4_10.cpp](https://github.com/Bosh-Kuo/Cplusplus-Programming-Design-2021-Fall/blob/master/Lecture_Code/4.Variables%20and%20Arrays/4_10.cpp), [4_11.cpp](https://github.com/Bosh-Kuo/Cplusplus-Programming-Design-2021-Fall/blob/master/Lecture_Code/4.Variables%20and%20Arrays/4_11.cpp), [4_12.cpp](https://github.com/Bosh-Kuo/Cplusplus-Programming-Design-2021-Fall/blob/master/Lecture_Code/4.Variables%20and%20Arrays/4_12.cpp)



### **Things you cannot (should not) do** {#things-you-cannot-should-not-do}
```cpp
// DO NOT do this 
int x = 0; 
cin >> x; 
// very bad! 
int array[x]; 
array[2] = 3; // etc
```

```cpp
// Do this 
int x = 0; 
cin >> x; // good! 
int* array = new int[x]; 
array[2] = 3; // etc.
```



### **2D Array** {#2d-array}
In memory, a 2D array is a contiguous sequence of 1D arrays. For `a[2][3]`, the second row `a[1]` starts at the same address as its first element. The expressions `a[1]`, `&a[1]`, and `&a[1][0]` all refer to that address in this example. Adjacent elements are next to each other in memory.
See [4_13.cpp](https://github.com/Bosh-Kuo/Cplusplus-Programming-Design-2021-Fall/blob/master/Lecture_Code/4.Variables%20and%20Arrays/4_13.cpp), [4_14.cpp](https://github.com/Bosh-Kuo/Cplusplus-Programming-Design-2021-Fall/blob/master/Lecture_Code/4.Variables%20and%20Arrays/4_14.cpp), [4_15.cpp](https://github.com/Bosh-Kuo/Cplusplus-Programming-Design-2021-Fall/blob/master/Lecture_Code/4.Variables%20and%20Arrays/4_15.cpp), [4_16.cpp](https://github.com/Bosh-Kuo/Cplusplus-Programming-Design-2021-Fall/blob/master/Lecture_Code/4.Variables%20and%20Arrays/4_16.cpp)


<br/>


## **Reference** {#reference}
- **[IM 1003 Programming Design](http://www.im.ntu.edu.tw/~lckung/courses/public/PD/)**