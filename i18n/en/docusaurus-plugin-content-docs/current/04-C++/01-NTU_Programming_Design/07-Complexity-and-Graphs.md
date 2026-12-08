---
title: "CH7 Complexity and Graphs"
sidebar_label: "[Ch7] - Complexity and Graphs"
description: C++ Complexity and Graphs
last_update:
  date: 2022-03-05
keywords:
  - C++
  - Complexity
  - Graphs
tags:
  - Programming Language
  - C++
---


:::note
These are my notes from auditing **[Programming Design](http://www.im.ntu.edu.tw/~lckung/courses/public/PD/)**, taught by Professor Ling-Chieh Kung in National Taiwan University's Department of Information Management in Fall 2021. Code from the course is available in my GitHub repository: **[C++ Programming-Design-2021-Fall
](https://github.com/Bosh-Kuo/Cplusplus-Programming-Design-2021-Fall)**
:::


## **Complexity**  {#complexity}

Think of an algorithm as a sequence of steps for completing a task. One way to compare two algorithms is by their **complexity**.

Time complexity and space complexity:
- Time: Less time is better.
- Space: Less space is better.

<!-- more -->

### **Time complexity** {#time-complexity}
Counting basic operations gives us a way to compare algorithms across machines with different hardware.
> Suppose an algorithm performs 5𝑚𝑛+10𝑚+2 basic operations.
- When n or m is large enough, **5mn** is a sufficient estimate.
- The **constant factor 5** matters less than how the work grows with the input.
- We usually focus on how the number of operations at the **bottleneck** grows.


<br/>


## **The “big O” notation** {#the-big-o-notation}
for $n ∈ ℕ$ :

> $f(n) ∈ O(g(n))$  

if and only if there exists a positive number $c$ and a number $𝑁$ such that $𝑛 ≥ 𝑁$:
> $f(n) ≤ cg(n)$

That means when 𝒏 is large enough, $g(n)$ will dominate $f(n)$
- We say the algorithm’s time complexity is $g(n)$
- We write $f(n) ∈ O(g(n))$, but some people write $f(n) = O(g(n))$

We use the “big O” notation:
- We ignore tedious details, non-bottlenecks, and constants.
- We focus on the worst case. 

Example:   
Let $𝑓(n) = nlog(n) + n^2$, we have $g(n) = n^2$



### **Example 1** {#example1}
```C++
bool isPrime(int x) {
    for(int i = 2; i < x; i++)
        if(x % i == 0)
            return false;
    return true; }
```

$O(1+2+3+..+n) = O(n^2)$
The most naïve algorithm’s complexity is $O(n^2)$



### **Example 2** {#example2}
```C++
bool isPrime(int x) {
    for(int i = 2; i*i < x; i++)
        if(x % i == 0)
            return false;
    return true; }
```

The complexity is $O(\sqrt(x))$


<br/>


## **Reference** {#reference}
- **[IM 1003 Programming Design](http://www.im.ntu.edu.tw/~lckung/courses/public/PD/)**

