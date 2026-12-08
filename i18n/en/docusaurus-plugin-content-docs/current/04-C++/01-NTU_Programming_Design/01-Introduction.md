---
title: "Ch1 Introduction"
sidebar_label: "[Ch1] - Introduction"
description: Introduction to C++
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


## **Stages of a C Program (Supplementary Notes)** {#c-program-執行階段-補充}
```mermaid
graph LR;
    id1(Edit) --> id2(Preprocess);
    id2 --> id3(Compile);
    id3 --> id4(Link);
    id4 --> id5(Load);
    id5 --> id6(Execute);
```

<!-- more -->

* *1. Edit*: Write and edit the source code.
* *2. Preprocess*: Before compilation, the C preprocessor handles directives such as including headers and expanding macros.  
  ex: `#include <stdio.h>`
* *3. Compile*: The compiler translates C source code into machine code.
* *4. Link*: Programs often call functions defined elsewhere, such as in standard libraries. The object code produced by the compiler can still contain references to functions defined elsewhere. The linker resolves those references to produce an executable image. On Linux, `gcc` handles compilation and linking.
* *5. Loading*: The `loader` transfers the `executable image` from disk into memory.
* *6. Execution*: Finally, the computer runs the program under the CPU's control.


## **Stages of a C++ Program** {#c-program-執行階段}
```mermaid
graph LR;
    id1(Preprocessor) --> id2(namespace) 
    id2 --> id3(main function) 
    id3 --> id4(statements)
```


```C++
#include <iostream>  
using namespace std;
int main()
{
    //statement
    return 0;
}
```


- *preprocessor*: Starts with `#include`\<header file> (package) and processes directives before compilation
- *header file*: A file containing definitions of commonly used variables and functions
    - `<iostream>`: A header in the C++ standard library; cout and cin are variables defined in iostream
    - `#include "path"`: include functions you wrote yourself
- *namespace*: A space containing the names of variables, functions, and objects. The compiler looks for a name in the program or in the std namespace


## **Compiling and Running** {#編譯與執行}
In the terminal, use `cd` to go to the directory containing the source file. Then pick one of these:

- Run `g++ filename.cpp` and start the program with `./a.out`.
- Run `g++ filename.cpp -o filename` to name the executable, then start it with `./filename`.


## **Reference** {#reference}
- **[IM 1003 Programming Design](http://www.im.ntu.edu.tw/~lckung/courses/public/PD/)**


