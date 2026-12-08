---
title: "CH5 Functions"
sidebar_label: "[Ch5] - Functions"
description: C++ Functions
last_update:
  date: 2022-02-20
keywords:
  - C++
  - function
tags:
  - Programming Language
  - C++
---


:::note
These are my notes from auditing **[Programming Design](http://www.im.ntu.edu.tw/~lckung/courses/public/PD/)**, taught by Professor Ling-Chieh Kung in National Taiwan University's Department of Information Management in Fall 2021. Code from the course is available in my GitHub repository: **[C++ Programming-Design-2021-Fall
](https://github.com/Bosh-Kuo/Cplusplus-Programming-Design-2021-Fall)**
:::


## **Function** {#function}
A C++ function definition has a header and a body. You can call functions provided by the system or write your own. Here is the form of a function prototype:   
> `return_type function_name(parameter_type parameter_name);`  

A C++ function returns one value. To return several pieces of data together, you can put them in an object.
See [5_1.cpp](https://github.com/Bosh-Kuo/Cplusplus-Programming-Design-2021-Fall/tree/master/Lecture_Code/5.Functions/5_1.cpp)

<!-- more -->

<br/>

## **Function prototype** {#function-prototype}
In C++, you can declare a function before main() and define its body after main(). Alternatively, put the full definition before main(); a separate declaration is then unnecessary. When functions call one another, make sure the function being called has already been defined. If two functions call each other, you need function prototypes.  
See [5_2.cpp](https://github.com/Bosh-Kuo/Cplusplus-Programming-Design-2021-Fall/tree/master/Lecture_Code/5.Functions/5_2.cpp), [5_3.cpp](https://github.com/Bosh-Kuo/Cplusplus-Programming-Design-2021-Fall/tree/master/Lecture_Code/5.Functions/5_3.cpp)

<br/>

## **Function Parameters vs. Arguments** {#function-parameters-vs-arguments}
**Parameters** are the variables named in the function declaration. The function uses them inside its body.   
**Arguments** are the values or expressions supplied at the call site.  
See [5_4.cpp](https://github.com/Bosh-Kuo/Cplusplus-Programming-Design-2021-Fall/tree/master/Lecture_Code/5.Functions/5_4.cpp)

<br/>

## **Function return value** {#function-return-value}
If an if-else branch does not return a value, the function still returns an arbitrary number, much like a variable declared without an initial value.  
See [5_5.cpp](https://github.com/Bosh-Kuo/Cplusplus-Programming-Design-2021-Fall/tree/master/Lecture_Code/5.Functions/5_5.cpp) 

<br/>

## **Operators Also Return Values** {#operator-also-return-value}
`cin >>, cout <<` return an `istream& object`. When cin >> is used in a while condition, keyboard input keeps the loop running. When reading from a file through a command, however, `cin>>` returns a false value once it can no longer read data from the file.  
See [5_6.cpp](https://github.com/Bosh-Kuo/Cplusplus-Programming-Design-2021-Fall/tree/master/Lecture_Code/5.Functions/5_6.cpp) 

<br/>

## **Variable Lifetimes** {#變數生命週期}
`1. local variable:` Disappears when execution leaves the block.   
See [5_7.cpp](https://github.com/Bosh-Kuo/Cplusplus-Programming-Design-2021-Fall/tree/master/Lecture_Code/5.Functions/5_7.cpp)   
`2. global variable:` Defined outside all blocks, so it can be used in any block. (Not recommended.)
Use the scope resolution operator `::` to refer to the global variable explicitly.  
See [5_8.cpp](https://github.com/Bosh-Kuo/Cplusplus-Programming-Design-2021-Fall/tree/master/Lecture_Code/5.Functions/5_8.cpp)    
`3. external variable:` Keyword: `external`. When multiple programs in a large system access the same variable, `extermal int a`, changing a in one program also changes it in the others. (Not recommended.)  
`4. static variable:` Declared inside a block, but, like a global variable, persists until the program ends.  
See [5_9.cpp](https://github.com/Bosh-Kuo/Cplusplus-Programming-Design-2021-Fall/tree/master/Lecture_Code/5.Functions/5_9.cpp), [5_10.cpp](https://github.com/Bosh-Kuo/Cplusplus-Programming-Design-2021-Fall/tree/master/Lecture_Code/5.Functions/5_10.cpp), [5_11.cpp](https://github.com/Bosh-Kuo/Cplusplus-Programming-Design-2021-Fall/tree/master/Lecture_Code/5.Functions/5_11.cpp)          

<br/>

## **Call by value** {#call-by-value}
With call by value, the function allocates memory for a local parameter variable and copies the argument's value into it. When the block finishes, the local variable is destroyed and its memory is released.  
This lets functions be written as independent entities: you do not need to worry about external variables, and the function neither changes them nor is affected by them.   
See [5_12.cpp](https://github.com/Bosh-Kuo/Cplusplus-Programming-Design-2021-Fall/tree/master/Lecture_Code/5.Functions/5_12.cpp)

Sometimes, though, a function needs to change the original arguments. In that case, we can:
- Use call by reference
- Pass an array (pass its address)

<br/>

## **Passing a 1D Array as an Argument** {#passing-an-1d-array-as-an-argument}
Example:
```C++
void printArray(int arr[]);
```
When you pass a 1D array like this, the function receives a pointer to the first element.  
See [5_13.cpp](https://github.com/Bosh-Kuo/Cplusplus-Programming-Design-2021-Fall/tree/master/Lecture_Code/5.Functions/5_13.cpp), [5_14.cpp](https://github.com/Bosh-Kuo/Cplusplus-Programming-Design-2021-Fall/tree/master/Lecture_Code/5.Functions/5_14.cpp)    

<br/>

## **Passing a 2D Array as an Argument** {#passing-an-1d-array-as-an-argument-1}
Example:
```C++
int num[5][2];
void printArray(int arr[][2]);
```
C++ treats a 2D array as a sequence of 1D arrays, so the compiler must be told that each row being passed is a 1D array of length 2. 

<br/>

## **Reference** {#reference}
- **[IM 1003 Programming Design](http://www.im.ntu.edu.tw/~lckung/courses/public/PD/)**

