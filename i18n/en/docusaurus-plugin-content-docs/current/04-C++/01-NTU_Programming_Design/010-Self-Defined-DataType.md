---
title: "CH10 User-Defined Data Types"
sidebar_label: "[Ch10] - User-Defined Data Types"
description: C++ User-Defined Data Types
last_update:
  date: 2022-10-01
keywords:
  - C++
  - struct
tags:
  - Programming Language
  - C++
---


:::note
These are my notes from auditing **[Programming Design](http://www.im.ntu.edu.tw/~lckung/courses/public/PD/)**, taught by Professor Ling-Chieh Kung in National Taiwan University's Department of Information Management in Fall 2021. Code from the course is available in my GitHub repository: **[C++ Programming-Design-2021-Fall
](https://github.com/Bosh-Kuo/Cplusplus-Programming-Design-2021-Fall)**
:::


## **struct** {#struct}

### **struct definition** {#struct-definition}

We want to group different data types into a single type. In C, we do so by using `struct` (abbreviation of structure).
- We do so when an item naturally consists of multiple attributes. 
- We do so to make the program easier to read and maintain.
Example:

<!-- more -->

```cpp
struct Point 
{
    int x;
    int y; 
};

Point vector(Point A, Point B)
// Point as parameters 
{
    Point vecXY;
    vecXY.x = B.x - A.x;
    vecXY.y = B.y - A.y;
    return vecXY; // return a Point 
} 

int main() {
    Point a = {0, 0}, b = {10, 20};
    Point vecAB = vector(a, b);
    cout << vecAB.x << " ";
    cout << vecAB.y << "\n";
    return 0; 
}
```

- `Declare` variables using the user-defined type name. 
- Give both members values with a brace-enclosed list. 
- `Access` attributes through the dot operator.
  
```cpp
// Definition
struct struct_name 
{
    type1 field 1;
    type2 field 2;
    type3 field 3;
    // more fields 
};

// Declaration
struct_name variable_name;

// Access
struct_variable.attribute_name
```

Partial assignments are allowed (with unassigned attributes set to 0).
```C++
Point A = {0, 0, -8}; 
Point B; 
B = {10, 20, 5}; 
C = {5, 0}; 
D = {2}
```



### **struct and functions** {#struct-and-functions}

You may pass a struct variable as an argument into a function.  
You may return a struct variable from a function, too.   
See [10_1.cpp](https://github.com/Bosh-Kuo/Cplusplus-Programming-Design-2021-Fall/blob/master/Lecture_Code/10.Self-defined%20data%20types%20(in%20C)/10_1.cpp)



### **Memory allocation for struct** {#memory-allocation-for-struct}
See [10_2.cpp](https://github.com/Bosh-Kuo/Cplusplus-Programming-Design-2021-Fall/blob/master/Lecture_Code/10.Self-defined%20data%20types%20(in%20C)/10_2.cpp)


<br/>


## **typedef** {#typedef}
The keyword `typedef` stands for “type definition.” It gives an existing type another name. 

> `typedef` \<old type> \<new type>;

The new name is an alias for the same type.


### **Example with typedef** {#example-with-typedef}

```cpp
typedef double Dollar; // define Dollar as double D
ollar nt; // declare a variable as Dollar 
Dollar us; 
cin >> us; nt = us * 29; 
cout << nt << "\n";
```
- A user-defined type declared inside a block can be used only within that block. The same rule applies to struct.



### **typedef from struct** {#typedef-from-struct}

We may combine typedef and struct.
```C++
// define Vector from Point 
typedef Point Vector;

Point a = {0, 0}; 
Point b = {10, 20}; 
Vector vecAB = vector(a, b);
```



### `Example: <ctime>` {#example-ctime}

Type aliases show up in standard library interfaces. For example, `clock()` from `<ctime>` returns the program’s elapsed processor time in clock ticks.
See [10_3.cpp](https://github.com/Bosh-Kuo/Cplusplus-Programming-Design-2021-Fall/blob/master/Lecture_Code/10.Self-defined%20data%20types%20(in%20C)/10_3.cpp)

`clock()` returns a type `clock_t` variable (for the number of ticks).
- `clock_t` is actually a long int. In `<ctime>`, there is a statement:
> `typedef` long int clock_t;

Why clock_t?
> Imagine every caller used `long int` directly for the result of `clock()`. If the underlying type changed, that could mean revisiting all those callers.

To print out the number of seconds instead of ticks:

```cpp
cout << static_cast<double>(eTime - sTime) / CLOCKS_PER_SEC << "\n";
```
Using the `clock_t` alias lets callers use the result without depending on which integer type the implementation chose.


<br/>


## **struct with member functions** {#struct-with-member-functions}

### **A member-function implementation** {#a-member-function-implementation}

We may redefine Point to include a member function:
- distOri() is a `member function` of Point.
- `No argument` is needed.


```cpp
struct Point 
{
int x;
int y;
double distOri()
    {
        return sqrt(pow(x, 2) + pow(y, 2)); 
    }
};

int main() 
{
Point a = {3, 4};
cout << a.distOri();
return 0; 
}
```

One may define a member function outside the struct statement.  
Use the scope resolution operator `::`, preceded by the struct name, to distinguish a member function from a global function.

```cpp
struct Point 
{
    int x;
    int y;
    double distOri(); 
};

double Point::distOri() // scope resolution 
{                       // is required
    return sqrt(pow(x, 2) + pow(y, 2)); 
}
```



### **Two different perspectives** {#two-different-perspectives}
- As a global function, I keep the operation separate and pass in the point it works on.
- As a member function, I attach the operation to the point itself.  
The second approach also improves modularity. Each module has a clear role and is easier to use and maintain on its own.

See [10_4.cpp](https://github.com/Bosh-Kuo/Cplusplus-Programming-Design-2021-Fall/blob/master/Lecture_Code/10.Self-defined%20data%20types%20(in%20C)/10_4.cpp)


<br/>


## **Randomization** {#randomization}

### **rand()** {#rand}

It “randomly” returns an integer between 0 and RAND_MAX (in `<cstdlib>`, typically 32767). Actually rand() returns a “pseudo-random” integer.
- They just look like random numbers. But they are not really random.
- There is a formula to produce each number.

See [10_5.cpp](https://github.com/Bosh-Kuo/Cplusplus-Programming-Design-2021-Fall/blob/master/Lecture_Code/10.Self-defined%20data%20types%20(in%20C)/10_5.cpp)



### **srand()** {#srand}

We use srand to determine the seed.
> void srand(unsigned int);

- A seed can be generated based on the input number. 
- The sequence changes.

See [10_6.cpp](https://github.com/Bosh-Kuo/Cplusplus-Programming-Design-2021-Fall/blob/master/Lecture_Code/10.Self-defined%20data%20types%20(in%20C)/10_6.cpp)

We often seed the generator with `srand(time(nullptr))`.
- On systems that use Unix time, `time(0)` from `<ctime>` returns the number of seconds since midnight UTC on January 1, 1970.

> time_t time(time_t* timer);

See [10_7.cpp](https://github.com/Bosh-Kuo/Cplusplus-Programming-Design-2021-Fall/blob/master/Lecture_Code/10.Self-defined%20data%20types%20(in%20C)/10_7.cpp)



### **Random numbers in a range** {#random-numbers-in-a-range}

If you want to produce random numbers in a specific range, use `%`.

See [10_8.cpp](https://github.com/Bosh-Kuo/Cplusplus-Programming-Design-2021-Fall/blob/master/Lecture_Code/10.Self-defined%20data%20types%20(in%20C)/10_8.cpp)

<br/>

## **Reference** {#reference}
- **[IM 1003 Programming Design](http://www.im.ntu.edu.tw/~lckung/courses/public/PD/)**
