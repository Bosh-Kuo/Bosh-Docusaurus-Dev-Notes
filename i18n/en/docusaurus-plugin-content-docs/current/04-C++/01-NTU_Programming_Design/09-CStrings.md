---
title: "CH9 CStrings"
sidebar_label: "[Ch9] - CStrings"
description: C++ CStrings
last_update:
  date: 2022-03-05
keywords:
  - C++
  - CStrings
tags:
  - Programming Language
  - C++
---


:::note
These are my notes from auditing **[Programming Design](http://www.im.ntu.edu.tw/~lckung/courses/public/PD/)**, taught by Professor Ling-Chieh Kung in National Taiwan University's Department of Information Management in Fall 2021. Code from the course is available in my GitHub repository: **[C++ Programming-Design-2021-Fall
](https://github.com/Bosh-Kuo/Cplusplus-Programming-Design-2021-Fall)**
:::


## **Characters**  {#characters}

### **char** {#char}

- Use one byte (–128 to 127) to store English letters, numbers, symbols, and
special characters (but not Chinese characters)
- It is also an `integer`!
In the ASCII examples below, the value stored in a `char` is the numeric code for the character we see. You can convert a `char` to an `int` and do arithmetic with that value. See [9_1.cpp](https://github.com/Bosh-Kuo/Cplusplus-Programming-Design-2021-Fall/tree/master/Lecture_Code/9.CStrings), [9_2.cpp](https://github.com/Bosh-Kuo/Cplusplus-Programming-Design-2021-Fall/tree/master/Lecture_Code/9.CStrings)

The C++ standard library `<cctype>` contains some useful functions for processing characters. 
```cpp
int islower(int c)
int isupper(int c)
int tolower(int c)
int toupper(int c)
int isalpha(int c)
int isdigit(int c)
int isalnum(int c)
int isprint(int c)
int isspace(int c)
int ispunct(int c)
```

<!-- more -->


<br/>


## **C strings** {#c-strings}

### **String** {#string}

C++ has two forms of strings:
- C strings stored in character arrays, which you can initialize like other arrays.
- C++ strings represented by objects, which we’ll cover in a later chapter.



### **A special way to input a string** {#a-special-way-to-input-a-string}
C++ overloads operators such as `cin >>` and `cout <<` so they can work with C strings in character arrays.  
These overloads let you read or write several characters in one operation. A numeric array has no equivalent stream overload.
```cpp
char str[10]; 
cin >> str; // if we type "abcde" 
cout << str[0]; // a 
cout << str[2]; // c

int values[5] = {0}; 
cout << values; // an address 
char str[10]; 
cin >> str; // if we type "abcde" 
cout << str; // abcde
```

### **The null character** {#the-null-character}

When we use cin >> to input a string, a null character `\0` will be appended at the end automatically.

- `\0` is an escape sequence. It marks the end of a string. 
- When you declare a character array of length n, you can store a string of length at most n – 1. 
- A C string can be initialized with a double-quoted string:
  - char s[100] = "abc"

```cpp
char a[100] = "abcde FGH";
cout << a << "\n"; // abcde FGH 
char b[100] = "abcde\0FGH";  
cout << b << "\n"; // abcd
```

One may also initialize a C string by assigning multiple characters.
- char s[100] = {'a', 'b', 'c'};
- No null character will be appended (though uninitialized values will be
initialized to 0, which is the null character). 
- = is overloaded for “a C string” and “some characters” in different ways.



### **Comparisons** {#comparisons}

Will a null character be appended? 

```cpp
char s[10] = "abc";  // Yes 
char s[100] = {'a', 'b', 'c'};  // No
cin >> s;  // Yes 
cin >> s[0];  // No
```



### **String assignments** {#string-assignments}

You can initialize a character array with a string literal in its declaration. Later, using that array as the left-hand side of an assignment is a compile error.
```cpp
char s[100]; 
s = "this is a string"; // compilation error!
```

How can we explain this program’s output?
```cpp
char c[100] = {0};  // (1)
cin >> c;  // (2) "123456789" 
cin >> c; // (3) "abcde"; 
cout << c << "\n"; // "abcde" 
c[5] = '*'; 
cout << c << "\n"; // (4) "abcde*789"

// (1) 0000000……0
// (2) 123456789\0
// (3) abcde\0789\0
// (4) abcde*789\0
```



### **Array boundary** {#array-boundary}

C++ does not check array boundaries! 
```cpp
char a[5] = {0}; 
cin >> a; // "123456789" 
cout << a; // "123456789" or an error
```

### **A strange case** {#a-strange-case}

Here, `cin >>` reads a single whitespace-delimited word. The null character still marks the end of the stored C string.
```cpp
char a1[100] = {0}; 
cin >> a1; // "this is a string" 
cout << a1; // "this"
```

```C++
char a2[100] = {'a', 'b', ' ', 'c', '\0', 'e'}; 
cout << a2; // ab c
```



### **cin >> vs. cin.getline()** {#cin--vs-cingetline}

`cin >>` splits input at whitespace. The same applies to the `newline character` and `tab`.

To read a string containing whitespace, use `cin.getline()`.

```cpp
char a[100] = {0};
char b[100] = {0};
cin >> a >> b; // this is
cout << a << "\n"; // this
cout << b << "\n"; // is

char a[100];
cin.getline(a, 100); // Hi, it's me
cout << a << "\n"; // Hi, it's me
```



### **String literals and character pointers** {#string-literals-and-character-pointers}

A pointer can also point to a string literal.
```cpp
char* p = "12345"; 
cout << p + 2 << "\n"; // 345
```

- When we do so, the system allocates space storing “12345”. 
- That space is `read-only`. 
- p stores the address of that space.

```cpp
char a[100] = {0}; 
a = "123"; // compilation error

char* p; 
p = "abc"; // okay
```

```cpp
char a[100] = "12345";  
char* p = a;  
p = "abc"; // does not affect a  
cout << p << "\n"; // abc  
cout << a << "\n"; // 12345


char a[100] = "12345";
char* p = a;
p = "abc";
cout << p << "\n";
cin >> p; // run-time error because the character pointer refers to read-only storage
```

### **Main function arguments** {#main-function-arguments}
We can pass arguments to the main function.
```cpp
#include<iostream> 
using namespace std;
int main(int argc, char* argv[]) 
{
    for(int i = 0; i < argc; i++)
        cout << argv[i] << "\n"; 
    return 0;
}
```
- `argv[0]` is the name of the executable file. 
- `argv[i]` is the ith string passed into main.


<br/>


## **C string processing functions** {#c-string-processing-functions}

The C++ standard library `<cstring>` contains many useful pointer-based
string processing functions.
- Length queries and searches: strlen, strchr, strstr.
- Comparison: strcmp, strncmp.
- Concatenation: strcat, strncat.
- Copying: strcpy, strncpy.
- Splitting: strtok.

The C++ standard library `<cstdlib>` contains some more.
- String-number conversion: atoi, atof, itoa. 
- Try looking up the details for each function.
 
### **String length query** {#string-length-query}

```cpp
char* p = "12345"; 
cout << strlen(p) << "\n";  // 5
char a[100] = "1234567890";  
cout << strlen(a) << "\n";  // 10
cout << sizeof(a) << "\n";  // 100 (array size in bytes)
cout << sizeof(a + 2) << "\n";  // 8 (a + 2 has pointer type, so sizeof gives the pointer size here)
```



### **Searching in a string** {#searching-in-a-string}

To find the location of a character in a string (or conclude that it does not exist in the string), use `strchr`.

It returns the address of the first occurrence of the character. If the character does not exist, it returns nullptr.
- The returned address may be used to modify the given string.
- The returned address may be used as the starting location of a “new string” to search for the next occurrence of the character. 

```cpp
char* strchr(char* str, int character);
```

### **Searching for a substring** {#searching-for-a-substring}

If we want to search for a substring, we use `strstr`.  
This returns the address of the first occurrence of `str2` in `str1`.

```cpp
char* strstr(char* str1, const char* str2);
```

<br/>

### **String-number conversion** {#string-number-conversion}

In `<cstdlib>`, two functions convert a character array into a number:

- For atoi, str should contain only digits
- For atof, str may contain at most one ‘.’

```cpp
int atoi(const char* str);  
double atof(const char* str);
```

A function converts a number into a character array

```cpp
char* itoa(int value, char* str, int base);
```


### **String comparisons** {#string-comparisons}

Strings may also be compared alphabetically
`strcmp` compares the entire strings. `strncmp` does up to num characters.
```cpp
int strcmp (const char* str1, const char* str2); 
int strncmp(const char* str1, const char* str2, unsigned int num);
```

The result is zero when the compared text matches, negative when `str1` sorts before `str2`, and positive when `str2` sorts before `str1`. 



### **String copying** {#string-copying}

It copies the string at source into the array at dest, including the
terminating null character in source. It returns dest.

```cpp
char* strcpy(char* dest, const char* source);
```

```cpp
char a[100] = "watermelon";  //(1)
char b[100] = "orange";  //(2)
cout << a << "\n"; 
strcpy(a, b);  //(3)
cout << a << "\n";

//(1) a watermelon\0
//(2) b orange\0
//(3) a orange\0lon\0
```



### **String concatenation** {#string-concatenation}

A similar task is to concatenate two strings.
This copies source to the end of dest. The `\0` of dest is replaced by the first character of source. The `\0` of source is also copied. It returns dest.
- The destination must be an array (static or dynamic), not just a pointer.
- Make sure the destination has enough room for the combined string and its terminating null character.

```cpp
char* strcat(char* dest, const char* source);
```


<br/>


## **Reference** {#reference}
- **[IM 1003 Programming Design](http://www.im.ntu.edu.tw/~lckung/courses/public/PD/)**

