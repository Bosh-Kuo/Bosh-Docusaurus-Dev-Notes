---  
title: "CH8 Pointers"
sidebar_label: "[Ch8] - Pointers"
description: C++ Pointers
last_update:
  date: 2022-03-05
keywords:
  - C++
  - Pointers
tags:
  - Programming Language
  - C++
---


:::note
These are my notes from auditing **[Programming Design](http://www.im.ntu.edu.tw/~lckung/courses/public/PD/)**, taught by Professor Ling-Chieh Kung in National Taiwan University's Department of Information Management in Fall 2021. Code from the course is available in my GitHub repository: **[C++ Programming-Design-2021-Fall
](https://github.com/Bosh-Kuo/Cplusplus-Programming-Design-2021-Fall)**
:::


## **Basics of pointers** {#basics-of-pointers}

A **pointer** is a variable that stores a memory address. In many expressions, an array name becomes a pointer to **the first element of the array**.

- To declare a pointer, use `*`
 
  > type pointed* pointer name;

- Example:
  
  > int *ptrInt;
  A pointer storing the address of an int variable.

<!-- more -->


### **Pointer assignment** {#pointer-assignment}

We use the `address-of operator &` to obtain a variable’s address

 > pointer name = &variable name

Example:
```C++
int a = 5;   
int* ptr = &a;
```



### **Address operators** {#address-operators}

- `&`: **The address-of operator.** It returns a variable’s address. (variable → its address)
- `*`: **The dereference operator.** It gives you access to the object the pointer points to.

Example:

```cpp
int a = 10; 
int* p1 = &a; 
cout << "value of a = " << a << "\n"; // 10 
cout << "value of p1 = " << p1 << "\n"; // 0x123450 
cout << "address of a = " << &a << "\n"; // 0x123450 
cout << "address of p1 = " << &p1 << "\n"; // 0x543210 
cout << "value of the variable pointed by p1 = " << *p1 << "\n"; // 10
```

- `&` returns a `variable’s address`.
  - We cannot use `&100`, `&(a++)`
  - We can only perform `&` on a variable.
  - We cannot assign a value to `&x` (`&x` is a value!).

- `*` gives you access to the pointed-to object.
  - We can perform `*` on a pointer variable.
  - Applying `*` requires a pointer in these examples.

- `&` and `*` cancel each other. 
  ```C++
  // if x is a variable
  *&x == x

  // if x is a pointer
  &*x == x
  ```



### **Null pointers** {#null-pointers}

Dereferencing a pointer with an unknown value has unpredictable results.
```C++
int* ptr; 
cout << *ptr; // ?
```

Use a null pointer value, such as `nullptr`, `NULL`, or `0`, to indicate that the pointer has no target. Dereferencing it is an error.  
By using nullptr (instead of 0), everyone knows the variable must be a
pointer, and you are not talking about a number or character.

```cpp
int* p2 = nullptr; 
cout << "value of p2 = " << p2 << "\n"; // 0 
cout << "address of p2 = " << &p2 << "\n"; // 0x123450 
cout << "the variable pointed by p2 = " << *p2 << "\n"; // run-time error!
```

- When we use `*` in `declaring` a pointer, that `*` is not a dereference operator.
- When we use `&` in `declaring` a reference, that `&` is not an address-of operator.

```cpp
int* p, q;   // p is int*, q is int 
int *p, *q;  // two pointers 
int* p, *q;  // two pointers 
int* p, * q; // two pointers
```


<br/>


## **Using pointers in functions** {#using-pointers-in-functions}

### **References and pointers** {#references-and-pointers}
When invoking a function, the default is `call by value` (or `pass by value`).
- The function declares its own local variables and copies the argument values into them as initial values.

To change the original variables, use `call by reference` or `call by pointer`.



### **References** {#references}

- A `reference` is a variable’s `alias` (another name for it).  

- `int& d = c` declares d as a reference to c.
  - This differs from the `&` used as the address-of operator. 



### **Call by reference** {#call-by-reference}
Declare the parameters as references so the function can modify the original arguments. In the example below, `x` and `y` are references to the caller’s variables.  
References are usually used for call by reference.

```cpp
void swap(int& x, int& y) 
{
    cout << &x << "\n";
    int temp = x;
    x = y;
    y = temp; 
}
```



### **Call by pointers** {#call-by-pointers}

- Declare a pointer variable as a parameter.
- Pass a pointer variable or an address (e.g., returned by &) at invocation.

You can think of call by reference as a special facility built using pointers. 
```C++
void swap(int* ptrA, int* ptrB) 
{
    int temp = *ptrA;
    *ptrA = *ptrB;
    *ptrB = temp; 
}
```



### **Returning a pointer** {#returning-a-pointer}
May a function return a pointer? Yes!

Why return an address?
- With the address, we also know the value.  
- If we only have the value, we do not know its address (and index).
- To obtain the index, we need `pointer arithmetic.`


<br/>


## **Dynamic memory allocation (DMA)**  {#dynamic-memory-allocation-dma}

The operator `new` allocates memory and **returns a pointer** to it.
- In C, a common way to allocate memory is the `malloc` function. 

```C++
int* a = new int  //makes a store the address of the 4-byte space. 
int* a = new int(5)  //makes the space contain 5 as the value. 
int* a = new int[5]  //allocates 20 bytes (for 5 integers).
```
- A dynamically declared array cannot be initialized with `{}`.
- Dynamically allocated memory has no variable name, only storage and an address, so it must be accessed through a pointer.



### **Memory leak** {#memory-leak}
For memory allocated at compile time, the system releases it automatically when the corresponding variables cease to exist.

For memory allocated at runtime, the system does not release it unless explicitly asked. `Because the space has no name!`

```cpp
void func() 
{
    int* bPtr = new int[3]; 
} 
// 8 bytes for bPtr are released 
// 12 bytes for integers are not 
int main() 
{
    func( );
    return 0; 
}
```

```cpp
double* b = new double; 
*b = 5.2; 
double c = 10.6; 
b = &c; 
// No pointer now refers to the memory holding 5.2.

```
When we lose the last pointer to an allocation and can no longer free it, we’ve **leaked memory**.



### **Releasing space manually** {#releasing-space-manually}

Release memory with `delete` or `delete[]`, then set the pointer you used to `nullptr`.
```cpp
int* a = new int; 
delete a; // release 4 bytes 
a = nullptr; // now a points to nothing 
int* b = new int[5]; a
delete b; // release only 4 bytes!
          // Unpredictable results may happen
delete [] b; // release all 20 bytes
b = nullptr; // now b points to nothing
```



### **Two-dimensional dynamic arrays** {#two-dimensional-dynamic-arrays}

Dynamic arrays let us create matrices with different row lengths.



### **Example: lower triangular arrays** {#example-lower-triangular-arrays}
```cpp
// Allocate space for 10 integers and store the address of the first one
int* array = new int[10]  // Then use it like an ordinary array

// Allocate space for 10 integer pointers and store the address of the first one (a pointer to an integer pointer)
int** array = new int*[10]  
for (int i = 0; i < 10; i++)
{
    array[i] = new int[rowLength]  // Then use it like an ordinary array
}
```
  - The type of array[0] is **int*** (pointer)
  - The type of array[1] is **int*** (pointer)
  - (Then have each pointer point to a dynamic array.)

Release the memory of a 2D dynamic array:
```cpp
for (int i = 0; i < 10; i++)
{
    delete[] array[i];
}
```


<br/>


## **Arrays and pointer arithmetic** {#arrays-and-pointer-arithmetic}

### **Pointer arithmetic: ++ and --** {#pointer-arithmetic--and---}
- ++: point to the next variable
- --: point to the previous variable

```cpp
double a[3] = {10.5, 11.5, 12.5}; 
double* b = &a[0]; 
cout << *b << " " << b << "\n";  // 10.5 
b = b + 2; // b++ and then b++ 
cout << *b << " " << b << "\n";  // 12.5 
b--; 
cout << *b << " " << b << "\n";  // 11.5
```



### **Pointers and arrays** {#pointers-and-arrays}
> x[ i ] and *(x + i) are identical, but using the former is safer and easier
```C++
int y[3] = {1, 2, 3};
int* x = y;
for(int i = 0; i < 3; i++)
    cout << *(x + i) << " "; // 1 2 3 
for(int i = 0; i < 3; i++)
    cout << *(x++) << " "; // 1 2 3 (the address stored in a pointer variable can change)
for(int i = 0; i < 3; i++)
    cout << *(x + i) << " "; // unpredictable
// Changing the value stored in a pointer is risky
```

```cpp
int x[3] = {1, 2, 3}; 
for(int i = 0; i < 3; i++)
    cout << x[i] << " "; // x[i] == *(x + i) 
for(int i = 0; i < 3; i++)
    cout << *(x + i) << " "; // 1 2 3
```

```cpp
int x[3] = {1, 2, 3}; for(int i = 0; i < 3; i++)
cout << *(x++) << " "; // error! (x is an array and cannot be incremented)
```


<br/>


## **Reference** {#reference}
- **[IM 1003 Programming Design](http://www.im.ntu.edu.tw/~lckung/courses/public/PD/)**

