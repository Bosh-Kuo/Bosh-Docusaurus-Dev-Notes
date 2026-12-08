---
title: "CH14 Inheritance and Polymorphism"
sidebar_label: "[Ch14] - Inheritance and Polymorphism"
description: C++ Inheritance and Polymorphism
last_update:
  date: 2022-10-03
keywords:
  - C++
  - Inheritance 
  - Polymorphism
tags:
  - Programming Language
  - C++
---


:::note
These are my notes from auditing **[Programming Design](http://www.im.ntu.edu.tw/~lckung/courses/public/PD/)**, taught by Professor Ling-Chieh Kung in National Taiwan University's Department of Information Management in Fall 2021. Code from the course is available in my GitHub repository: **[C++ Programming-Design-2021-Fall
](https://github.com/Bosh-Kuo/Cplusplus-Programming-Design-2021-Fall)**
:::


## **Inheritance** {#inheritance}

Three key features of object-oriented programming
1. Encapsulation: packaging + data hiding
2. Inheritance
3. Polymorphism

With **inheritance**, we derive a new class from an existing class and reuse the members that the base class already provides.

Look for an “is-a” relationship. If you can say “a two-dimensional vector is a vector,” the 2D vector can be the derived class.  
ex: Apple is a fruit

<!-- more -->


### **The first example** {#the-first-example}

A two-dimensional (2D) vector is a vector.

In the class declaration, specify the base class with `: modifier parent_Class`.
```cpp
class MyVector 
{
protected: // to be explained
    int n;
    double* m; 
public:
    MyVector();
    MyVector(int n, double m[]);
    MyVector(const MyVector& v);
    ~MyVector()
    void print() const;
    // ==, !=, <, [], =, += 
};
```

```cpp
class MyVector2D : public MyVector  // Inheritance
{ 
public:
    MyVector2D();
    MyVector2D(double m[]); 
}; 
MyVector2D::MyVector2D() 
{
    this->n = 2; 
} 
MyVector2D::MyVector2D(double m[]) : MyVector(2, m) 
{ 
}

```



### **Inheriting parent class’ members** {#inheriting-parent-class-members}

The derived object contains a base-class subobject and can use accessible members from the base. Private members still belong to the base subobject, but derived-class code cannot access them directly.

A base class’s protected members are available to the class itself and to derived classes. Think of them as implementation details shared within the class family.



### **Invoking parent class’ constructors** {#invoking-parent-class-constructors}
A parent's constructor is not inherited by the child, but runs before the child's constructor to initialize member variables. Unless specified otherwise, the parent's default constructor is used.

To call a specific parent constructor, use the member initializer syntax `:` and pass suitable arguments to initialize the member variables.



### **Invoking copy constructors** {#invoking-copy-constructors}

If the child has no explicit copy constructor, the system supplies a default one. The parent's `copy constructor` is called before the child's copy constructor.

If we define the child's copy constructor ourselves, we must specify the parent constructor to call or implement the behavior ourselves. Otherwise, the system calls the parent's `default constructor`.



### **Invoking parent class’ destructor** {#invoking-parent-class-destructor}

When a child object is destroyed, its destructor runs first, followed automatically by the parent's destructor. The child's destructor must not release dynamically allocated memory that the parent's destructor is responsible for releasing.



### **Function overriding** {#function-overriding}

A child can redefine a member function from its parent, which is called `overriding`. The function signature must match the parent's exactly; otherwise, it is a new member function belonging to the child. Inside the child class, use `::` to call the parent's member function.

```cpp
class MyVector2D : public MyVector 
{
public:
    // ...
    void print() const;
};

void MyVector2D::print() const
{
    cout << "2D: ";
    MyVector::print(); 
}
```



### **Cascade inheritance** {#cascade-inheritance}

A child class can have children of its own.

```cpp
class NNVector2D : public MyVector2D 
{ 
public:
    NNVector2D(); // MyVector2D's
    // constructor?
    NNVector2D(double m[]); 
    void setValue(double i1, double i2);
};
NNVector2D::NNVector2D()
{
    // Calls its parent's default constructor: MyVector2D
    // The default constructor of MyVector2D then calls its own parent's default constructor
}
```

```cpp
NNVector2D::NNVector2D(double m[])  // Without an explicit parent constructor, the parent's default constructor is called
{
    this->m = new double[2];
    this->m[0] = m[0] >= 0 ? m[0] : 0;
    this->m[1] = m[1] >= 0 ? m[1] : 0; 
} 
NNVector2D::NNVector2D(double m[]) : MyVector2D(m) 
{
    if(m[0] < 0)
        this->m[0] = 0; 
    if(m[1] < 0)
        this->m[1] = 0;
}

void NNVector2D::setValue(double i1, double i2) 
{
    if(this->m == nullptr)
        this->m = new double[2]; 
    this->m[0] = i1 >= 0 ? i1 : 0; 
    this->m[1] = i2 >= 0 ? i2 : 0;
}
```

- When an object is created, constructors run from the oldest ancestor down to the youngest child. Each constructor can use `::` to specify the constructor to call in its immediate parent; it cannot skip a generation.

- Destruction runs in the reverse order. The most derived destructor runs first, followed by the base-class destructors.



### **Inheritance visibility** {#inheritance-visibility}

When a child inherits from a parent, a `modifier` such as `public` precedes the parent's class name. It controls the `inheritance visibility` of the inherited members.

- If an inherited member is protected in the parent, the child can use only protected or private as its `inheritance modifier`. 
- If an inherited member is protected in the parent, the child can use only private as its `inheritance modifier`.

> When one inherits something from its parent, it may `narrow` the `visibility` of these members.


<br/>


## **An example** {#an-example}

### **An RPG game** {#an-rpg-game}

Given a class **Character** that defines some general features of an RPG character, let’s create two new classes **Warrior** and **Wizard**.

The class Character includes the name, current level, accumulated experience points, and three ability levels: power, knowledge, and luck.

- There is a public function `print()`:
  - It prints out the current status of a character.
- There is a public function `beatMonster(int exp)`:
  - It is invoked when the character beats a monster. 
- There is a private function levelUp():
  - The character's level increases, but her abilities stay the same because different occupations should receive different improvements.

See [14_1.cpp](https://github.com/Bosh-Kuo/Cplusplus-Programming-Design-2021-Fall/tree/master/Lecture_Code/14.Inheritance%20and%20Polymorphism/14_1.cpp)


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
    int luck;
    void levelUp(int pInc, int kInc, int lInc);
public:
    Character(string n, int lv, int po, int kn, int lu);
    void print();
    void beatMonster(int exp);
};
```

### **Character, Warrior, and Wizard** {#character-warrior-and-wizard}

Character should not be instantiated. We define two derived classes,
Warrior and Wizard: (Ability gains on leveling up should differ by occupation.)

- Character is an `abstract class`
- Warrior and Wizard are `concrete classes`

Issue:
1. Character is an `abstract class` and should not be instantiated, but we cannot yet enforce that.
2. Consider the `Team` class below. Because `Warrior, Wizard` are different types, one array cannot store both Warrior and Wizard pointers. Having two occupations also means writing two functions for each Team operation, wasting space and making the class awkward to use.

```cpp
class Team 
{ 
private:
    int warriorCount;
    int wizardCount;
    Warrior* warrior[10];
    Wizard* wizard[10]; 
public:
    Team();
    ~Team();
    void addWar(string name, int lv);
    void addWiz(string name, int lv);
    void warBeatMonster(string name, int exp);
    void wizBeatMonster(string name, int exp);
    void printWar(string name);
    void printWiz(string name); 
};
```


<br/>


## **Polymorphism** {#polymorphism}

Can we put warriors and wizards into one array? Yes. An array of `Character*` pointers can refer to objects of either derived type. That shared interface is what makes runtime polymorphism useful here.

Copying a derived object into a base object **by value** keeps only its base part, as the next example shows.



### **Why a parent variable for a child value?** {#why-a-parent-variable-for-a-child-value}

```cpp
class Parent
{
protected:
    int x;
    int y; 
public:
    Parent(int a, int b) : x(a), y(b) {} 
};
class Child : public Parent 
{
protected:
    int z; 
public:
    Child(int a, int b, int c)
    : Parent(a, b) { z = c; }
};
```

```cpp
int main 
{
    Parent p1(1, 2);
    Child c1(3, 4, 5);
    Parent p2 = c1; // OK: 5 is discarded
    // Child c2 = p1; // Not OK: no v3
return 0; 
}
```



### **Polymorphism with functions** {#polymorphism-with-functions}

```cpp
void printInitial(Character c) 
{
    string name = c.getName();
    cout << name[0]; 
} 
int main 
{
    Warrior alice("Alice", 10);
    Wizard bob("Bob", 8);
    printInitial(alice);
    printInitial(bob);
    return 0; 
}

```



### **Polymorphism with arrays** {#polymorphism-with-arrays}

Incorrect: declaring a Character array creates empty objects in the array. This fails because Character has no default constructor—and should not have one.
```cpp
int main
{
    Character c[3]; // error! Why?
    Warrior w1("Alice", 10);
    Wizard w2("Sophie", 8);
    Warrior w3("Amy", 12);
    c[0] = w1;
    c[1] = w2;
    c[2] = w3;
    for(int i = 0; i < 3; i++)
    c[i].print(); return 0;
}
```

Correct: declare an array of Character pointers first, then populate it when objects are available. This is an array of 3 pointers to 3 separate allocations, not one pointer to a single allocation, so delete them individually.
```cpp
int main 
{
    Character* c[3];
    c[0] = new Warrior("Alice", 10);
    c[1] = new Wizard("Sophie", 8);
    c[2] = new Warrior("Amy", 12);
    for(int i = 0; i < 3; i++)
        c[i]->print(); 
    for(int i = 0; i < 3; i++)
        delete c[i]; // not delete [] c; 
    return 0;
}

```



### **Invoking an overridden function** {#invoking-an-overridden-function}

We still cannot prevent Character objects from being created freely. We also find that after introducing `polymorphism`, the overridden functions are not being used.

Suppose a base-class pointer points to a derived object. Calling a non-virtual member through that pointer chooses the function associated with the pointer’s declared type. With a virtual function, C++ uses **late binding** to call the override for the object’s actual type.

```cpp
class A 
{ 
public:
    void a() { cout << "a\n"; }
    void f() { cout << "af\n"; } 
};
class B : public A 
{ 
public:
    void b() { cout << "b\n"; }
    void f() { cout << "bf\n"; } 
};
```



### **Early binding vs. late binding** {#early-binding-vs-late-binding}

For `A a = b`, the system does `early binding`:
- `a` has type `A`. Initializing it from `b` copies the base part and drops data specific to the derived type. This is called **object slicing**.

With `A* a = &b`, we keep a pointer to the original object.
- The pointer’s declared type is `A*`.
- a can point to an A object or a B object.
- A virtual call through `a` uses the actual object type at runtime.



### **Virtual functions** {#virtual-functions}

Declare the base member function `virtual` to enable late binding. When you call it through a base pointer or reference, C++ selects the override for the object’s actual type.

```cpp
class Parent 
{
protected:
    int x;
    int y; 
public:
    Parent(int a, int b) : x(a), y(b) {}
    virtual void print() { cout << x << " " << y; } 
};
Class Child : public Parent 
{
protected:
    int z; 
public:
    Child(int a, int b, int c) : Parent(a, b) { z = c; }
    void print() { count << z; }
...
}
```



### **Abstract classes** {#abstract-classes}

We may set beatMonster() to be a `pure virtual function` (an interface for the child to inherit, with no implementation inside):

```C++
class Character 
{
    // ...
    virtual void beatMonster(int exp) = 0;   // Use = 0 to declare a pure virtual function
};

```

Making `beatMonster()` pure virtual makes `Character` abstract. We can derive `Warrior` and `Wizard` from it and give each one its own implementation.


<br/>


## **Reference** {#reference}
- **[IM 1003 Programming Design](http://www.im.ntu.edu.tw/~lckung/courses/public/PD/)**
