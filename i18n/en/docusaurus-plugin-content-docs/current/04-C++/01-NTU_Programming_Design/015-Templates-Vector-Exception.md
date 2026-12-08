---
title: "CH15 Templates, Vector and Exception"
sidebar_label: "[Ch15] - Templates, Vector and Exception"
description: C++ Templates, Vector and Exception
last_update:
  date: 2022-10-03
keywords:
  - C++
  - Templates
  - Vector
  - Exception
tags:
  - Programming Language
  - C++
---


:::note
These are my notes from auditing **[Programming Design](http://www.im.ntu.edu.tw/~lckung/courses/public/PD/)**, taught by Professor Ling-Chieh Kung in National Taiwan University's Department of Information Management in Fall 2021. Code from the course is available in my GitHub repository: **[C++ Programming-Design-2021-Fall
](https://github.com/Bosh-Kuo/Cplusplus-Programming-Design-2021-Fall)**
:::


## **Templates** {#templates}

### **Recall Warriors and Wizards** {#recall-warriors-and-wizards}

```cpp
class Character 
{ 
protected:
    static const int EXP_LV = 100;
    string name;
    int level;
    int exp;
    int power;
    int knowledge;
    int luck; // ... 
};
```

Last chapter, we used `string name` to look up our characters. What happens if several characters have the same name? Switching to an `int id` would solve that problem, but we might want to use a string again later. Keeping two versions of the same class would make the code harder to read and maintain.

<!-- more -->



### **Templates** {#templates-1}

We want the same `Character` code to work with different key types. C++ templates let us do that with both classes and functions.

In the class template examples below, the type inside the angle brackets tells us what each character uses as a key.
- `Warrior<string> w1("Alice", 10);`
- `Wizzard<int> w2(16, 5);`



### **Template declaration** {#template-declaration}

Templates let us choose the types of members or arguments when we use them. A type parameter stands in for a type, much like a function parameter stands in for a value. Here we declare it using `template` and `typename`.

```cpp
template<typename T> 
class TheClassName 
{
// T can be treated as a type inside the class definition block 
};
```

When a class is declared as a template, the syntax for its members changes too.
```cpp
template<typename T>  
T TheClassName<T>::f(T t) 
{
    // t is a variable whose type is T 
};

template<typename T>
void TheClassName<T>::f(int i) 
{
    //follow the rule even if T is not used 
};
```



### **Template invocation** {#template-invocation}

To instantiate an object, pass a type argument.

```cpp
int main() 
{
    TheClassName<int> a;
    TheClassName<double> b;
    TheClassName<AnotherClassName> c; 
};
```

Example:
```cpp
#include <iostream> 
using namespace std;

template<typename T> 
void f(T t) 
{
    cout << t; 
}

int main() 
{
    f<double>(1.2); // 1.2
    f<int>(1.2); // 1
    return 0; 
}

// When we invoke f with f<double>, the function is
void f(double t) 
{
    cout << t; 
}

// When we invoke f with f<int>, the function is
void f(int t) 
{
    cout << t; 
}
```

We may also have multiple type parameters.

```cpp
#include <iostream> 
using namespace std;
template<typename A, typename B> 
void g(A a, B b) 
{
    cout << a + b << endl; 
}

int main() 
{
    g<double, int>(1.2, 1.7); // 2.2
    return 0; 
}
```

An example with classes

```cpp
#include <iostream> 
using namespace std;

template<typename T> 
class C 
{ 
public:
    T f(T i); 
};

template<typename T> 
T C<T>::f(T i) 
{
return i * 2; 
}

int main() 
{
    C<int> c;
    cout << c.f(10) << endl;
    return 0; 
}

```



### **Revising the classes** {#revising-the-classes}

Let’s revise our definitions of Character, Warrior, Wizard, and Team. 

```cpp
template <typename KeyType> 
class Character 
{ 
protected:
    static const int EXP_LV = 100;
    KeyType name;
    int level;
    int exp;
    int power;
    int knowledge;
    int luck;
    void levelUp(int pInc, int kInc, int lInc); 
public:
    Character(KeyType n, int lv, int po, int kn, int lu);
    virtual void beatMonster(int exp) = 0;
    virtual void print();
    KeyType getName(); 
};
```

See [15_1.cpp](https://github.com/Bosh-Kuo/Cplusplus-Programming-Design-2021-Fall/tree/master/Lecture_Code/15.Templates%2C%20Vectors%2C%20and%20Exceptions/15_1.cpp)

When the base is a class template, specify the specialization in the base-class list. Here, `Warrior<KeyType>` derives from `Character<KeyType>`.

```cpp
template <typename KeyType> 
class Warrior : public Character<KeyType> // no class "Character"
{                                         // there is "Character<int>",
private:                                  // "Character<string>", etc.
    static const int PO_LV = 10;
    static const int KN_LV = 5;
    static const int LU_LV = 5; 
public:
    Warrior(KeyType n, int lv = 0);
    void print();
    void beatMonster(int exp); 
};
```



### **In the main function** {#in-the-main-function}

With templates, Team can use string or int as its key type, making it more flexible.
```cpp
int main() 
{
    Team<string> t;
    t.addWarrior("Alice", 1); 
    t.memberBeatMonster("Alice", 10000); 
    t.addWizard("Bob", 2); 
    t.printMember("Alice");

    Team<int> t2;

    t2.addWarrior(1, 1); 
    t2.memberBeatMonster(1, 10000); 
    t2.addWizard(2, 2); 
    t2.printMember(1);

    return 0; 
}

```



### **Remark** {#remark}

A class can be a key type too. It needs to support the operations that the template uses. For example, `memberBeatMonster()` compares two keys with `==`, so a custom key type needs a suitable equality operator.

```cpp
template <typename KeyType> 
void Team<KeyType>::memberBeatMonster(KeyType name, int exp) {
    for(int i = 0; i < this->memberCount; i++) {
        if(this->member[i]->getName() == name) {
            this->member[i]->beatMonster(exp);
            break; }
        } 
}

```


<br/>


## **The standard library `<vector>`** {#the-standard-library-vector}

### **A good reason to use templates** {#a-good-reason-to-use-templates}

For strings:
- We use a character array to represent a C string.
- We use the class string to represent a C++ string.
- The latter `embeds the former in a class` and `adds useful functions`. 

We may want the same for int, double, and other types: wrap the data in a dynamic array inside a class and add useful functions.

> All we need is a class with an embedded dynamic array `for something`.  
> Perfect for `templates`!



### **The standard library `<vector>`** {#the-standard-library-vector-1}

In C++, there is a `standard template library (STL)`. 
- It provides containers, iterators, algorithms, and functions. 

The class `vector` with templates is defined and implemented in the standard
library `<vector>`. It is just a “dynamic vector” of any type.

- It is a class with an embedded one-dimensional dynamic array. 
- It has many useful member functions (including overloaded operators). 
- It is implemented with templates.

Create a vector:

```cpp
vector<int> v1; // integer vector 
vector<double> v2; // double vector 
vector<Warrior> v3; // Warrior vector
```

- Member functions that modify a vector: push_back(), pop_back(), insert(), erase(), swap(), =, etc. 
- Member functions for accessing a vector element: [], front(), back(), etc. 
- Member functions related to the capacity: size(), max_size(), resize(), etc.




### **Rewriting Team using vector** {#rewriting-team-using-vector}

```cpp
template <typename KeyType>
class Team
{
private:
  vector<Character<KeyType>*> member;  // A vector of Character<KeyType>*
public:
  Team();
  ~Team();
  void addWarrior(KeyType name, int lv);
  void addWizard(KeyType name, int lv);
  void memberBeatMonster(KeyType name, int exp);
  void printMember(KeyType name);
};

template <typename KeyType>
void Team<KeyType>::addWarrior(KeyType name, int lv) 
{
  Warrior<KeyType>* wPtr = new Warrior<KeyType>(name, lv);   // Use dynamic allocation because a local variable is destroyed when the function returns
  this->member.push_back(wPtr);
}

template <typename KeyType>
void Team<KeyType>::addWizard(KeyType name, int lv)
{
  Wizard<KeyType>* wPtr = new Wizard<KeyType>(name, lv); 
  this->member.push_back(wPtr);
}
```

See [15_2.cpp](https://github.com/Bosh-Kuo/Cplusplus-Programming-Design-2021-Fall/tree/master/Lecture_Code/15.Templates%2C%20Vectors%2C%20and%20Exceptions/15_2.cpp)



### **Remarks** {#remarks}

We need a destructor to release the dynamically created Warrior and Wizard objects.

```cpp
template <typename KeyType>
Team<KeyType>::~Team()
{
  while(this->member.size() > 0)
  {
    delete this->member.back();  // Find the last pointer in the vector and release the memory it points to
    this->member.pop_back();  // Then remove the pointer from the vector
  }
}
```

## **Exception Handling** {#exception-handling}

### **Exceptions** {#exceptions}

Exceptions are unexpected events, typically `logic` or `runtime errors`. 

Even explicit checks have limitations:
- A true or false result can have many possible causes, making it difficult to use as the basis for error handling.
- A Boolean result leaves the caller without an explanation. Printing a message in the check pushes that choice into code that may have no idea how the caller wants to handle the error.
- We cannot force callers to respond to the return value of a check.

C++ lets code signal logic or runtime errors by throwing an exception. Code that knows how to respond can handle it in a `catch` block.



### **Try and catch** {#try-and-catch}

```cpp
try 
{
// statements that may throw exceptions 
} 
catch(ExceptionClass identifier) // this kind? 
{
// responses 
} 
catch(AnotherExceptionClass identifier) // that kind? 
{
// other responses 
}
```

When an error throws an exception in a try block, the remaining code in that block is skipped. The program finds and executes the matching catch block. Without a matching catch block, `abnormal program termination` may occur.

As an exception leaves a `try` block, destructors run for local objects with automatic storage duration that were already constructed. If a local variable merely holds a raw pointer, destroying the pointer leaves its allocation in place. Be careful with manual allocation inside a `try` block.



### **Example: string::replace()** {#example-stringreplace}

The C++ library specifies that `replace()` may throw an `out_of_range exception`.

`out_of_range` is a class defined in `<stdexcept>`. If this exception is not handled, the program may terminate abnormally.


```cpp
#include <iostream>
#include <string>
#include <stdexcept>
using namespace std;
void g(string& s, int i)
{
    try {
        s.replace(i, 1, ".");
    }
    catch(out_of_range e) {
        cout << "...\n";
    }
}

int main()
{
    string s = "12345";
    int i = 0;
    cin >> i;
    g(s, i);
    cout << s << endl;
    return 0;
}
```



### **Standard exception classes** {#standard-exception-classes}

The C++ standard library includes these exception classes:

exception
- logic_error
  - domain_error
  - invalid_argument
  - length_error
  - out_of_range
- runtime_error
  - range_error
  - overflow_error
  - underflow_error

Here’s inheritance in action. A handler for a base exception type can also catch an exception of a derived type.

```cpp
try {
    g(s, i); } // this also works 
catch(logic_error e) {
    cout << "...\n"; 
}
```



### **Throwing an exception** {#throwing-an-exception}

We can also throw exceptions ourselves.
- `what()` returns the message generated when throwing an exception

```cpp
#include <iostream>
#include <stdexcept>
using namespace std;
void f(int a[], int n) throw(logic_error)
{
    int i = 0;
    cin >> i;
    if(i < 0 || i > n)
    throw logic_error("...");
    a[i] = 1;
}

int main()
{
    int a[5] = {0};
    try {
        f(a, 5);
    }
    catch(logic_error e) {
        cout << e.what();
    }
    for(int i = 0; i < 5; i++)
        cout << a[i] << " ";
    return 0;
}
```



### **Modifying the function header** {#modifying-the-function-header}

The preceding example uses an older declaration syntax, `throw(type1, type2)`. It specified which exception types could leave the function. C++17 removed typed dynamic exception specifications.

A function declared `noexcept` promises that an exception won’t escape to its caller. If one does, the program terminates.


Example:
```cpp
size_t length() const noexcept;
```

<br/>

### **Defining your own exception classes** {#defining-your-own-exception-classes}

You can define a custom exception class by deriving from a standard exception type.

```cpp
#include <stdexcept>
using namespace std;

class MyException : public exception
{
public:
    MyException(const string& msg = "")
        : exception(msg.c_str()) {}
};
```


<br/>


## **Reference** {#reference}
- **[IM 1003 Programming Design](http://www.im.ntu.edu.tw/~lckung/courses/public/PD/)**
