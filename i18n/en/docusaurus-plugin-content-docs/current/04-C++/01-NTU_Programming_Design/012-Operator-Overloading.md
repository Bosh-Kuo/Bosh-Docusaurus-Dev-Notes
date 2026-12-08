---
title: "CH12 Operator Overloading"
sidebar_label: "[Ch12] - Operator Overloading"
description: C++ Operator Overloading
last_update:
  date: 2022-10-02
keywords:
  - C++
  - Operator Overloading
tags:
  - Programming Language
  - C++
---


:::note
These are my notes from auditing **[Programming Design](http://www.im.ntu.edu.tw/~lckung/courses/public/PD/)**, taught by Professor Ling-Chieh Kung in National Taiwan University's Department of Information Management in Fall 2021. Code from the course is available in my GitHub repository: **[C++ Programming-Design-2021-Fall
](https://github.com/Bosh-Kuo/Cplusplus-Programming-Design-2021-Fall)**
:::


## **Motivations and prerequisites** {#motivations-and-prerequisites}

### **Comparing MyVector objects** {#comparing-myvector-objects}

We defined `MyVector` ourselves. To check whether two vectors are equal, we can add a member function such as `bool isEqual(const MyVector& v)`.

Calling `isEqual` works, but I’d rather write `v1 == v2`. To make that expression work for two `MyVector` objects, we can define what `==` does for the class. That’s **operator overloading**.



<!-- more -->

### **Operator overloading** {#operator-overloading}

 Most operators (if not all) have been overloaded in the C++ standard. Overloading operators for user-defined classes is optional. However, it may make programs clearer and the class easier to use. 

Some restrictions:
- Not all operators can be overloaded (see your textbook).
- The number of operands for an operator cannot be modified. (**+** can take only 2 operands)
- One cannot create new operators. (You cannot invent new operator symbols.)



### **this** {#this}

Inside an instance function, `this` is a pointer storing the address of that object.
- `this` is a C++ keyword.
- `this->variable` accesses a member of the current object. It is equivalent to `(*this).variable`.

```cpp
class A
{
private:
    int a; 
public:
    void f() { cout << this << "\n"; }
    A* g() { return this; } 
};

int main() 
{
    A obj;
    cout << &obj << "\n"; // 0x9ffe40
    obj.f(); // 0x9ffe40
    cout << (&obj == obj.g()) << "\n"; // 1
    return 0; 
}
```



### **Why Use this?** {#why-using-this}

When a data member and a parameter have the same name, use `this->` to pick the member explicitly. Here, `this->n` is the data member and `n` is the parameter.

This lets other programmers (or your future self) recognize them as
members without looking at the class definition. 

```cpp
MyVector::MyVector(int n, int m[]) 
{
    this->n = n;
    for(int i = 0; i < n; i++)
        this->m[i] = m[i]; 
}
```

<br/>

### **Constant objects** {#constant-objects}

A constant object cannot call functions that change its instance variables. In C++, declaring an `instance function` as a `constant instance function` allows constant objects to call it.

For a const member function, put `const` after the parameter list.

```cpp
class MyVector 
{ 
private:
    int n;
    int* m; 
public:
    MyVector();
    MyVector(int dim, int v[]);
    MyVector(const MyVector& v);
    ~MyVector();
    void print() const; 
};
```

A constant instance function:
- Can be called by non-constant objects.
- Cannot modify any instance variable.

A non-constant instance function:
- Cannot be called by constant objects, even if it does not change any instance variables.



### **Constant instance variables** {#constant-instance-variables}
We may have constant instance variables. 

A const data member needs an initial value. Use a member initializer to set it before the constructor body runs.

A `member initializer` follows the constructor in the form `:constant_instance_variable_name(value)`.

```cpp
MyVector::MyVector() : n(0) initializer.
{
    m = nullptr; 
} 
MyVector:: MyVector(int dim, int v[]) : n(dim) 
{
    for(int i = 0; i < n; i++)
        m[i] = v[i]; 
} 
MyVector:: MyVector(const MyVector& v) : n(v.n) 
{
    m = new double[n]; 
    for(int i = 0; i < n; i++)
        m[i] = v.m[i];
}
```


<br/>


## **Overloading comparison and indexing operators** {#overloading-comparison-and-indexing-operators}

### **Overloading an operator** {#overloading-an-operator}

Overloading an operator means `implementing a special instance function`. It looks like a member function and cannot be declared static: the overloaded operator acts on an object rather than on the class.

Use the operator keyword to overload an operator:
> `operator` followed by the operator symbol



### **Overloading ==** {#overloading-}
```cpp
class MyVector 
{ 
private:
    int n;
    double* m; 
public:
    // others
    bool operator==(const MyVector& v) const; 
};

bool MyVector::operator==(const MyVector& v) const 
{
    if(this->n != v.n)
        return false; 
    else 
    {
        for(int i = 0; i < n; i++) 
        {
            if(this->m[i] != v.m[i])
                return false;
        } 
    } return true;
}

int main() // with overloading 
{
    double d1[5] = {1, 2, 3, 4, 5};
    const MyVector a1(5, d1);
    double d2[4] = {1, 2, 3, 4}; 
    const MyVector a2(4, d2); 
    const MyVector a3(a1);
    cout << (a1 == a2 ? "Y" : "N"); 
    cout << "\n"; 
    cout << (a1 == a3 ? "Y" : "N"); 
    cout << "\n";
    return 0; 
}
```



### **Overloading \<** {#overloading--1}

```cpp
class MyVector 
{ 
private:
    int n;
    double* m; 
public:
    bool operator==(const MyVector& v) 
    const; bool operator<(const MyVector& v) const;
};

bool MyVector::operator<(const MyVector& v) const 
{
    if(this->n != v.n)
        return false; 
    else
    {
        for(int i = 0; i < n; i++) 
        {
            if(this->m[i] >= v.m[i])
                return false;
        } 
    } 
    return true;
}
```



### **Overloading !=** {#overloading--2}

```cpp
class MyVector 
{
    // ...
    bool operator==(const MyVector& v) const;
    bool operator!=(const MyVector& v) const;
};

bool MyVector::operator!=(const MyVector& v) const
{
  return !(*this == v);
}
```

<br/>

### **Parameters for overloaded operators** {#parameters-for-overloaded-operators}

There is a limit on the number of parameters an overloaded operator can take; otherwise, there are no restrictions.
```C++
class MyVector
{
    // ...
    bool operator==(const MyVector& v) const;
    bool operator==(int i, int j); // error
}
```

<br/>

### **Overloading the indexing operator** {#overloading-the-indexing-operator}

Our MyVector class does not yet provide a way to access an individual element. We can add one by overloading `[]`.

```cpp
class MyVector
{
    //...
    double operator[](int i) const;
    double& operator[](int i);
}

double MyVector::operator[](int i) const
{
  if(i < 0 || i >= n)
    exit(1);
  return m[i];
}
double& MyVector::operator[](int i) 
{
  if(i < 0 || i >= n)
    exit(1);
  return m[i];
}

int main() 
{
    double d1[5] = {1, 2, 3, 4, 5};
    MyVector a1(5, d1); // non-const
    cout << a1[1] << endl; // 2
    a1[1] = 4; // good
    cout << a1[1] << endl; // 4
    return 0; 
}
```

The two overloads give callers different access. The const overload returns the element **by value**. The non-const overload returns a reference, so an expression like `a1[1] = 4` can change the stored element.
- A const `MyVector` uses the const overload.
- A non-const `MyVector` selects the non-const overload when both are available.


<br/>


## **Overloading assignment and self-assignment operators** {#overloading-assignment-and-self-assignment-operators}

### **Default assignment operator** {#default-assignment-operator}

The assignment operator differs from other operators because it is already overloaded: the compiler supplies a default assignment operator for each class. It performs a shallow copy, which causes problems with pointers or arrays, and it also fails when a class has constant members. We can therefore overload `=` ourselves.



### **Overloading the assignment operator** {#overloading-the-assignment-operator}
Just like the copy constructor, the assignment operator should be explicitly overloaded when there are pointers in a class. 

```cpp
class MyVector
{
    MyVector& operator=(const MyVector& v)
};

const MyVector& MyVector::operator=(const MyVector& v)
{
  if(this != &v)
  {
    if(this->n != v.n)
    {
      delete [] this->m;
      this->n = v.n;
      this->m = new double[this->n];
    }
    for(int i = 0; i < n; i++)
      this->m[i] = v.m[i];
  }  
  return *this;
}
```



### **Preventing assignments and copying** {#preventing-assignments-and-copying}

Sometimes, we `disallow` `assignments` between objects of a particular class.
- To do so, overload the assignment operator as a `private` member. 

Sometimes, we `disallow` creating an object by `copying` another object.
- To do so, implement the copy constructor as a `private` member. 

The copy constructor, assignment operator, and destructor form a group.
- If there is no pointer, none of them is needed.
- If there is a pointer, all of them are needed.


<br/>


## **Overloading addition operators** {#overloading-addition-operators}

```C++
class MyVector 
{
    // ...
    const MyVector operator+(const MyVector& v); 
}; 
const MyVector MyVector::operator+(const MyVector& v) 
{
    MyVector sum(*this); // creating a local variable
    sum += v; // using the overloaded +=
    return sum; 
}
```

Why Not Return `const MyVector&`?

`sum` is local to the function. It is destroyed when the function ends, so a reference to it would dangle. Returning by value gives the caller its own object.


### **Instance function vs. global function** {#instance-function-vs-global-function}
One last issue: addition is commutative, but the program below does not run!
```cpp
int main() 
{
    double d1[5] = {1, 2, 3, 4, 5};
    MyVector a1(5, d1);
    a1 = 4.2 + a1; // bad!
    a1.print();
    return 0; 
}
```

A `double` on the left of `+` can’t invoke a `MyVector` member function. To support that expression, define a non-member overload of `operator+`.



### **A global-function version** {#a-global-function-version}

```cpp
const MyVector operator+(const MyVector& v, double d)
{
  MyVector sum(v);
  for(int i = 0; i < v.n; i++)
    sum[i] += d;
  return sum;
}
const MyVector operator+(double d, const MyVector& v)
{
  return v + d;
}
const MyVector operator+(const MyVector& v1, const MyVector& v2)
{
  MyVector sum(v1); 
  sum += v2;
  return sum;
}
```


<br/>


## **Reference** {#reference}
- **[IM 1003 Programming Design](http://www.im.ntu.edu.tw/~lckung/courses/public/PD/)**
