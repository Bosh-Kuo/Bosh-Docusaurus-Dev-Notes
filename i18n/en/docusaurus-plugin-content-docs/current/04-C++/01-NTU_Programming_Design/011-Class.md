---
title: "CH11 Class"
sidebar_label: "[Ch11] - Class"
description: C++ Class
last_update:
  date: 2022-10-01
keywords:
  - C++
  - Class
tags:
  - Programming Language
  - C++
---


:::note
These are my notes from auditing **[Programming Design](http://www.im.ntu.edu.tw/~lckung/courses/public/PD/)**, taught by Professor Ling-Chieh Kung in National Taiwan University's Department of Information Management in Fall 2021. Code from the course is available in my GitHub repository: **[C++ Programming-Design-2021-Fall
](https://github.com/Bosh-Kuo/Cplusplus-Programming-Design-2021-Fall)**
:::


## **Basic concepts** {#basic-concepts}

### **Some drawbacks of struct** {#some-drawbacks-of-struct}

1. We may forget to initialize the variables in a struct.
2. We may allocate memory with new inside a struct but forget to release it in main.  
3. Other people may use a struct's contents incorrectly.
4. When a struct's variables are related, changing one may require changing others. Someone unfamiliar with those relationships may not know to update them together.
...

**In C++, a class can:**  

1. Use constructors and destructors to run setup and cleanup automatically.
2. Choose which members to expose and control how callers change the object’s state.



<!-- more -->

### **Instance vs. static variables/functions** {#instance-vs-static-variablesfunctions}

In a class, we can define member variables and member functions:
- Instance variables (default).
- Static variables.
- Instance functions (default).
- Static functions. 



### **Class Visibility** {#class-visibility}

- `Public` members can be accessed anywhere.
- `Private` members can be accessed only in the class.
- `Protected` members will be discussed later in this semester. 
By default, all members’ visibility level is `private`.  
Visibility controls which instance members are hidden or exposed.

```cpp
class MyVector 
{ 
private:
    int n;
    int* m; 
public:
    void init(int dim);
    void print(); 
}; 

int main() 
{
    MyVector v;
    v.init(5); // OK!
    delete [] v.m;  // compilation error, cannot access m!
    return 0; 
}

void MyVector::init(int dim) 
{
    n = dim;
    m = new int[n];
    for(int i = 0; i < n; i++)
        m[i] = 0; 
} 
void MyVector::print() 
{
    cout << "("; 
    for(int i = 0; i < n - 1; i++)
        cout << m[i] << ", "; 
    cout << m[n-1] << ")\n";
}
```



### **Data hiding** {#data-hiding}
Making a member private lets the class control how callers use it.  
Public member functions are often called interfaces. All others should communicate with the class through interfaces.
- Many classes make all <u>instance variables private and all instance functions public.</u>



### **Encapsulation** {#encapsulation封裝}
`Encapsulation` groups members together and allows some to be hidden so we can control how they are used. Put simply, the data goes into a black box, and main accesses it only through a `controlled interface`.

OOP has three main features:
- Encapsulation
- Inheritance
- Polymorphism



### **Instance function overloading** {#instance-function-overloading}

We can overload an instance function with different parameters.
```cpp
class MyVector { 
private:
    int n;
    int* m; 
public:
    void init();
    void init(int dim);
    void init(int dim, int value);
    void print(); 
};
```


<br/>


## **Constructors and the destructor** {#constructors-and-the-destructor}

### **constructor** {#constructor}

A `constructor` is an `instance function` called automatically when an object is created. It is usually used to initialize the object.

- A constructor has the same name as its class. Write the name and parameter list without a return type.
- Constructors can be overloaded.
- A constructor with no parameters is the default constructor. 
- A constructor cannot be called a second time.
- A programmer cannot call a constructor manually.
- If no constructor is defined, the compiler calls one that does nothing.



### **Constructors for MyVector** {#constructors-for-myvector}
- If any member variable needs an initial value when an object is created, you should write a constructor to initialize it. 
- Use constructor overloading to provide flexibility.

`Here, :: denotes class scope. In class::name, name is a member of class.`

```cpp
class MyVector
{
private:
  int n; 
  int* m; 
public:
  MyVector();
  MyVector(int dim, int value = 0); 
  void print(); 
};

MyVector::MyVector()
{
  n = 0;
  m = nullptr;
}
MyVector::MyVector(int dim, int value)
{
  n = dim;
  m = new int[n]; 
  for(int i = 0; i < n; i++)
    m[i] = value;
}

int main() 
{
    MyVector v1(1);
    MyVector v2(3, 8);
    v1.print(); // (0)
    v2.print(); // (8, 8, 8)
    return 0; 
}
```


### **Destructors** {#destructors}

A destructor is invoked right before an object is destroyed.
- It must be public and take no parameters. 
- To define your own destructor, use `~`.
- Typically we release dynamically allocated space in a destructor.

```cpp
class MyVector 
{
private:
    int n;
    int* m; public:
    // ...
    ~MyVector(); 
};

MyVector:: ~MyVector() 
{
    delete [] m; 
}
```

If a class has instance variables whose types are other classes, when do their constructors and destructors run?  
 [11_1.cpp](https://github.com/Bosh-Kuo/Cplusplus-Programming-Design-2021-Fall/tree/master/Lecture_Code/11.Classes/11_1.cpp)


<br/>


## **Friends and static members** {#friends-and-static-members}

### **Getters and setters** {#getters-and-setters}
Instance variables are usually private. Getters and setters can provide access to them.  
Adding getters and setters for every private member defeats the purpose of making them private.
```cpp
class MyVector 
{
private:
    int n;
    int* m; 
public:
    // ...
    int getN() { return n; }
    void setN(int v) { n = v; } 
};
```



### **friend for functions and classes** {#friend-for-functions-and-classes}
Another way to expose private members is to declare `friends`. The friends can be global functions or other classes, and they can access private members.


```cpp
class MyVector 
{
// ... 
friend void test();  // test can access the private members of MyVector
friend class Test;  // Test member functions can access the private members of MyVector
};

void test() {
    MyVector v;
    v.n = 100; // syntax error if not a friend
    cout << v.n; // syntax error if not a friend 
}

class Test { 
public:
    void test(MyVector v) {
        v.n = 200; // syntax error if not a friend 
        cout << v.n; // syntax error if not a friend
    }
};
```

It makes no difference whether friend appears under private or public.



### **friend for functions and classes** {#friend-for-functions-and-classes-1}

friend can help with data hiding. If every member were public, we could simply use a struct. When a private member should be available to a specific class or function rather than to everyone, use friend instead of adding getters and setters.



### **Static members** {#static-members}
A member variable/function may be an attribute/operation of a `class`.
- When the attribute/operation is `class-specific` rather than object-specific (shared by all objects).
- A class-specific attribute/operation should be identical for all objects. 
- These variables and functions are called **static members**.



### **Static members: an example** {#static-members-an-example}

We have to initialize a `static` variable globally. To access static members, use 
> class name::member name.

```cpp
int Window::barColor = 0; // default 
int Window::getBarColor() 
{
return barColor; 
}

void Window::setBarColor(int color) 
{
barColor = color; 
}

int main() 
{
    Window w; // not used
    cout << Window::getBarColor();
    cout << "\n";
    Window::setBarColor(1);
    return 0; 
}
```

```cpp
class A 
{ 
private:
    static int count; 
public:
    A() { A::count++; }
    static int getCount()
    { return A::count; } 
};

int A::count = 0; 
int main() 
{
    A a1, a2, a3;
    cout << A::getCount() << "\n"; // 3
    return 0; 
}
```


<br/>


## **Object pointers and the copy constructor** {#object-pointers-and-the-copy-constructor}

### **Object pointers** {#object-pointers}

A pointer may point to an object, i.e., store the address of an object.

**a.print()** where a is an object and **print()** is an instance function.  
If we have a pointer **ptrA** pointing to the object a, we may write **(*ptrA).print()** to invoke the instance function **print()**. 
(***ptrA** returns the object **a**.)

C++ offers the member access operator `->`. It accesses the member through the object pointer.

`(*ptrA).print()` is equivalent to `ptrA->print()`.



### **Why object pointers?** {#why-object-pointers}

- Creating an array of objects automatically calls the default constructor for each object. But we may want to initialize the objects with a different constructor, which declaring an object array does not allow.  
  - Declaring an array of pointers creates no objects of the pointed-to type. You can construct each object later and store its address in the corresponding slot.
- Passing a pointer into a function can be more efficient than passing the object.
  - A pointer can be much smaller than an object. 
  - Copying a pointer is easier than copying an object.



### **Dynamic object arrays** {#dynamic-object-arrays}

- Object pointers allow us to do dynamic memory allocation.

```cpp
int main() 
{
    MyVector* ptrV = new MyVector(5);
    ptrV->print();
    delete ptrV;
    return 0; 
}
```

- To delay the invocation of constructors, we create an object pointer array.

```cpp
int main() 
{
    MyVector* ptrArray[5]; // no constructor invocation
    for(int i = 0; i < 5; i++)
    ptrArray[i] = new MyVector(i + 1); // constructor 
    ptrArray[0]->print(); // (0) 
    // some delete statements 
    return 0;
}
```



### **Passing object pointers into a function** {#passing-object-pointers-into-a-function}

We may pass pointers rather than objects into this function:

```cpp
MyVector sum(MyVector* v1, MyVector* v2, MyVector* v3)
{
  // assume that their dimensions are identical
  int n = v1->getN(); 
  int* sov = new int[n];
  for(int i = 0; i < n; i++) 
    sov[i] = v1->getM(i) + v2->getM(i) + v3->getM(i);
  MyVector sumOfVec(n, sov); 
  return sumOfVec; 
}
```



### **Passing object references** {#passing-object-references}
We may also pass references:
```cpp
MyVector cenGrav(MyVector& v1, MyVector& v2, MyVector& v3)
{
  // assume that their dimensions are identical
  int n = v1.getN(); 
  int* sov = new int[n];
  for(int i = 0; i < n; i++) 
    sov[i] = v1.getM(i) + v2.getM(i) + v3.getM(i);
  MyVector sumOfVec(n, sov); 
  return sumOfVec; 
}
```



### **Copying an object** {#copying-an-object}

Creating an object by `“copying”` an object is a special operation.

- call-by-value mechanism. 
- initialize a new object from an existing object. 
- create an object with another object as the argument of the constructor.

When this happens, the copy constructor is invoked.
- The compiler supplies a default copy constructor that copies the member variables one by one.



### **Copy constructors** {#copy-constructors}

We can define our own copy constructor.
The examples here take a `const` reference so the constructor can copy a const object and leave the source untouched.

```cpp
class A 
{ 
private:
    int i; 
public:
    A() { cout << "A"; }
    A(const A& a) { cout << "a"; }  //copy constructor
};

void f(A a1, A a2, A a3)
{
  A a4;
}
int main()
{
  A a1, a2, a3; // AAA
  cout << "\n===\n";
  f(a1, a2, a3); // aaaA
  return 0;
}
```

### **Copy constructors for MyVector** {#copy-constructors-for-myvector}

The compiler-generated copy constructor copies members. In `MyVector`, copying `m` copies the pointer value. Both objects then refer to the same dynamically allocated array, and a change to an element through either object is visible through the other.

```cpp
MyVector::MyVector(const MyVector& v) 
{
n = v.n;
m = v.m; 
}
```



### **Deep copy** {#deep-copy}

To give the copy its own storage, we write a copy constructor. It allocates another array, copies the elements from the original, and stores the new array’s address in `m`.

```cpp
MyVector::MyVector(const MyVector& v) 
{
    n = v.n;
    m = new int[n]; // deep copy
    for(int i = 0; i < n; i++)
        m[i] = v.m[i]; 
}
```


<br/>

## **Reference** {#reference}
- **[IM 1003 Programming Design](http://www.im.ntu.edu.tw/~lckung/courses/public/PD/)**

