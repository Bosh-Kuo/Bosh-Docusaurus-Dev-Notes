---
title: "CH2 Selection and Repetition"
sidebar_label: "[Ch2] - Selection and Repetition"
description: C++ Selection and Repetition
last_update:
  date: 2022-02-20
keywords:
  - C++
  - g++
tags:
  - Programming Language
  - C++
---


:::note
These are my notes from auditing **[Programming Design](http://www.im.ntu.edu.tw/~lckung/courses/public/PD/)**, taught by Professor Ling-Chieh Kung in National Taiwan University's Department of Information Management in Fall 2021. Code from the course is available in my GitHub repository: **[C++ Programming-Design-2021-Fall
](https://github.com/Bosh-Kuo/Cplusplus-Programming-Design-2021-Fall)**
:::



## **Stages of a C++ Program** {#c-program-執行階段}
```mermaid
graph LR
    id1(Preprocessor) --> id2(namespace) 
    id2 --> id3(main function) 
    id3 --> id4(statements)
```

<!-- more -->

```cpp
#include <iostream>  
using namespace std;
int main()
{
    //statement
    return 0;
}
```

```cpp
#include <iostream>  
int main()
{
    //scope resolution operator(::)
    std::cout << " Hello world!";
    return 0;
}
```


- *preprocessor*: Handles directives such as `#include <header>` before compilation.
- *header file*: A file containing definitions of commonly used variables and functions
    - `<iostream>`: A header in the C++ standard library; cout and cin are variables defined in iostream
    - `#include "path"`: include functions you wrote yourself
    - `# include <***>`: The compiler searches the C++ standard library for "***" (the package name) and includes it
- *namespace*: A space containing the names of variables, functions, and objects. The compiler looks for a name in the program or in the std namespace
- *scope resolution operator(::)*: In the example above, `std::cout` tells the compiler to use `cout` from the `std` namespace.



## **Ternary if operator** {#ternary-if-operator}

```C++
condition ? operation A : operation B
```
If `condition` is true, evaluate `operation A`. Otherwise, evaluate `operation B`.



## **switch-case Statement** {#swich-case-statement}

```cpp
swich (operator)
{
    case value1:
        statements
        break;
    case value2:
        statements
        break;
    ...
    default:
        statements
        break;
}
```
- `value` must evaluate to an integer
- Each branch starts with a `case value:` label. Braces around individual branches are optional.



## **Reference** {#reference}
- **[IM 1003 Programming Design](http://www.im.ntu.edu.tw/~lckung/courses/public/PD/)**




