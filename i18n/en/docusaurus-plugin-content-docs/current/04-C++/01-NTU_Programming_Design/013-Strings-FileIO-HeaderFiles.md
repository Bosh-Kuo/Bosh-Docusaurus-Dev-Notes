---
title: "CH13 Strings, File IO and Header Files"
sidebar_label: "[Ch13] - Strings, File IO and Header Files"
description: C++ Strings, File IO and Header Files
last_update:
  date: 2022-10-03
keywords:
  - C++
  - Strings
  - File IO
  - Header Files
tags:
  - Programming Language
  - C++
---


:::note
These are my notes from auditing **[Programming Design](http://www.im.ntu.edu.tw/~lckung/courses/public/PD/)**, taught by Professor Ling-Chieh Kung in National Taiwan University's Department of Information Management in Fall 2021. Code from the course is available in my GitHub repository: **[C++ Programming-Design-2021-Fall
](https://github.com/Bosh-Kuo/Cplusplus-Programming-Design-2021-Fall)**
:::


## **C++ Strings** {#c-strings}

### **C++ Strings: string** {#c-strings-string}

A C string is a sequence of characters ending in `\0`. A C++ `std::string` is an object that manages its character storage and gives you an interface for working with it. This is an example of encapsulation. The class takes care of the storage details so each caller can focus on what it wants to do with the text.

In the `class string`:
- A member variable, a pointer pointing to a dynamic character array.
- Many member functions.
- Many overloaded operators.

<!-- more -->



### **string declaration** {#string-declaration}

Declare a C++ string:
```cpp
string myStr;  //string::string(); 
string yourStr = "your string";  //string::string(const char* s); 
string herStr(yourStr);  //string::string(const string& str);
```

- `std::string` is a type provided by the `<string>` header. 
- string is not a C++ keyword. 
- myStr is an object. 
- Thanks to constructors and encapsulation.



### **string lengths** {#string-lengths}

We may use the member functions `length()` or `size()` to get a string’s length, just as `strlen()` does for **C strings**.

```cpp
size_t string::length() const; 
size_t string::size() const;
```

```cpp
string myStr;  
string yourStr = "your string"; 
cout << myStr.length() << endl; // 0 
cout << yourStr.size() << endl; // 11
```

How long can a string be? Call `max_size()` to see:

```cpp
string myStr;  //size_t string::max_size() const;
cout << myStr.max_size() << endl; 
// 4611686018427387897
```



### **string assignment and concatenation and indexing** {#string-assignment-and-concatenation-and-indexing}

assignment: 
```cpp
string myString = "my string";  // constructor
string yourString = myString; 
string herString; herString = yourString = "a new string";  // assignment

char hisString[100] = "oh ya";  // assignment
myString = hisString;

// Thanks to operator overloading!
```

concatenation and indexing:
```cpp
string myStr = "my string "; 
string yourStr = myStr; 
string herStr; 
herStr = myStr + yourStr;  // like strcat in C string
// "my string my string "
// += also work

string myString = "my string"; 
char a = myString[0]; // m
```



### **string input: getline()** {#string-input-getline}

`cin >>` reads a single whitespace-delimited word. If you want a whole line, the member function `cin.getline()` takes a character buffer, so for a `std::string` we’ll use the other overload below.

For a `std::string`, use the non-member function `std::getline()` from `<string>`.
```cpp
string s;  
getline(cin, s);  // istream& getline(istream& is, string& str);
```

By default, getline() stops when reading a newline character. We may specify the delimiter character we want:
```cpp
string s;
getline(cin, s, '#');  // istream& getline(istream& is, string& str, char delim);
```



### **Substrings** {#substrings}

We may use `substr()` to get the substring of a string.
```cpp
string string::substr(size_t pos = 0, size_t len = npos) const;
// string::npos is a static member variable indicating the maximum possible value of type size_t. 
```

```cpp
string s = "abcdef"; 
cout << s.substr(2, 3) << endl; // "cde" 
cout << s.substr(2) << endl; // "cdef"
```



### **string finding** {#string-finding}

We may use the member function `find()` to look for a string or character, just as `strstr()` and `strchr()` do for `C strings`.

```cpp
size_t find(const string& str, size_t pos = 0) const; 
size_t find(const char* s, size_t pos = 0) const; 
size_t find(char c, size_t pos = 0) const;
```

It returns the index of the first match, or `string::npos` if there is no match.

```cpp
string s = "abcdefg"; 
if(s.find("bcd") != string::npos)
    cout << s.find("bcd"); // 1
```



### **string comparisons** {#string-comparisons}

We may use >, >=, \<, \<=, ==, != to compare two C++ strings. Just like `strcmp()`. String literals or C strings also work. As long as one side of the comparison is a C++ string, it is fine.



### **Insertion, replacement, and erasing** {#insertion-replacement-and-erasing}

We may use `insert()`, `replace()`, and `erase()` to modify a string.

```cpp
string& insert(size_t pos, const string& str); 
string& replace(size_t pos, size_t len, const string& str); 
string& erase(size_t pos = 0, size_t len = npos);
```

```cpp
int main() 
{
    cout << "01234567890123456789\n";
    string myStr = "Today is not my day.";
    myStr.insert(9, "totally "); // Today is totally not my day.
    myStr.replace(17, 3, "NOT"); // Today is totally NOT my day.
    myStr.erase(17, 4); // Today is totally my day.
    cout << myStr << endl;
    return 0; 
}
```



### **C++ strings for Chinese characters** {#c-strings-for-chinese-characters}

C and C++ strings can hold the bytes of encoded Chinese text. Different environments can use different encodings, including Big5 and UTF-8. The example below assumes Big5, where each of these characters occupies two bytes. In UTF-8, these three characters take three bytes each.

```cpp
int main() 
{
    string s = "大家好"; // "Hello, everyone"; Chinese text retained for this encoding example
    int n = s.length(); // 6 bytes in Big5
    string t = s;
    for(int i = 0; i < n; i++)
        t[n - i - 1] = s[i]; // bad
    cout << t << endl; // n地屐 (garbled output) 
    return 0;
}

int main() 
{
    string s = "大家好"; // "Hello, everyone"; Chinese text retained for this encoding example
    int n = s.length(); // 6 bytes in Big5
    string t = s;
    for(int i = 0; i < n - 1; i = i + 2)
    {
        t[n - i - 2] = s[i]; 
        t[n - i - 1] = s[i + 1];
    } // good
    cout << t << endl; // 好家大 (the original Chinese characters in reverse order)
    return 0;
}
```


<br/>


## **File I/O** {#file-io}

### **A plain-text file** {#a-plain-text-file}

- A plain-text file stores characters.
- An MS Word document stores characters and format information.
- A bitmap file stores color codes. 

A plain-text file stores a sequence of characters, each with a numbered position. When the file is opened, a `position pointer` indicates the `current reading/writing position`. Moving that pointer controls where reads and writes occur.

Writing replaces the character at the current position, then moves the position pointer forward by one.

### **File streams** {#file-streams}

Think of `cin` as data flowing from the keyboard into memory and `cout` as data flowing from memory to the screen. To read from a file or write to one, use an `ifstream` or an `ofstream`.  
`ifstream` and `ofstream` are classes defined in `<fstream>`.

### **Output file streams** {#output-file-streams}

To open and close an `output file stream`:

```cpp
ofstream myFile; 
myFile.open("temp.txt"); 
// ... 
myFile.close(); 

// open() and close() are public member functions. 
```



### **Writing to an output file stream** {#writing-to-an-output-file-stream}

To write to an output file stream, we may use `<<`.

```cpp
ofstream myFile; 
myFile.open("temp.txt"); 
myFile << "1 abc\n &%^ " << 123.45;  // The second argument of << can be of any basic data type.
myFile.close();  

```



### **Options for an output file stream** {#options-for-an-output-file-stream}

When opening a file, choose an open mode:
- `ios::out` (default): The position pointer starts at 0; all existing data is cleared.
- `ios::app`: The position pointer starts at the end; existing data cannot be modified.
- `ios::ate`: The position pointer starts at the end; existing data can be modified.

`ios` is a class; `out`, `app`, and `ate` are public static variables.



### **Constructors and other members** {#constructors-and-other-members}

The class ofstream also provides constructors:

```cpp
ofstream file object(file name, option);
```

```cpp
ofstream myFile("temp.txt"); 
myFile << "1 abc\n &%^ " << 123.45; 
myFile.close();
```

See [13_1.cpp](https://github.com/Bosh-Kuo/Cplusplus-Programming-Design-2021-Fall/tree/master/Lecture_Code/13.C%2B%2B%20Strings%2C%20File%20IO%20and%20Header%20Files/13_1.cpp)



### **Input file streams** {#input-file-streams}

To read data from a file, we create an input file stream, `ifstream object`. 

```cpp
ifstream myFile; 
myFile.open("temp.txt"); 
// ... 
myFile.close();
```
`ifstream` includes `ios::in` by default. You can combine it with other applicable flags. 

After opening the stream, test `if (!myFile)` to see whether the open failed, for example because the file does not exist.



### **Reading from an input file stream** {#reading-from-an-input-file-stream}

If the input data file is well-formatted, we may use the operator `>>`.  
See [13_2.cpp](https://github.com/Bosh-Kuo/Cplusplus-Programming-Design-2021-Fall/tree/master/Lecture_Code/13.C%2B%2B%20Strings%2C%20File%20IO%20and%20Header%20Files/13_2.cpp)



### **End of file** {#end-of-file}

In each file, there is a special character “end of file”.  In C++, it is represented by the variable `EOF`. An input operation (e.g., inFile >> name) returns false if it reads `EOF`.

```cpp
while(!inFile.eof()) 
{
    inFile >> name;
    inFile >> score;
    sumScore += score;
    scoreCount++; 
}
```



### **Unformatted input files** {#unformatted-input-files}

Sometimes a data file is not perfectly formatted. We cannot predict what the next type will be.  In this case, we read data as characters and then manually
find the types. This process is called `parsing`.

Some member functions of the class `ifstream`:
-  `get()` reads one character and returns it.
-  `getline()` reads multiple characters into a character array.


```cpp
// get()
while(!inFile.eof()) 
{
    char c = inFile.get();
    cout << c; 
}

// getline()
while(!inFile.eof()) 
{
    char name[20];
    inFile.getline(name, 20);
    cout << name << endl; 
}
```


### **getline() in a smarter way** {#getline-in-a-smarter-way}

Use getline() with a delimiter:

```
char name[20]; 
inFile.getline(name, 20, ' '); 
cout << name << endl;

```

getline() stops when the delimiter is read.
- It will be read and `discarded`.



### **getline() for C++ strings** {#getline-for-c-strings}

Determining the types and preparing a large enough buffer are recurring problems: a C string needs a sufficiently large char array prepared in advance. `C++ strings` can help. 

Use the global function `getline()` defined in `<string>`. The delimiter is also read and discarded:

```C++
istream& getline(istream& is, string& str, char delim);
```

```cpp
while(!inFile.eof()) 
{
    string name;
    getline(inFile, name, ' ');
    cout << name << endl; 
}
```



### **Updating a file** {#updating-a-file}

To insert text in the middle of a file, a simple approach is to copy it to a new file. Open the original for reading and the new file for writing. Copy up to the point you want to change, write the new text, then copy the rest.

See [13_3.cpp](https://github.com/Bosh-Kuo/Cplusplus-Programming-Design-2021-Fall/tree/master/Lecture_Code/13.C%2B%2B%20Strings%2C%20File%20IO%20and%20Header%20Files/13_3.cpp)



### **>> vs. getline()** {#-vs-getline}

- `>>` automatically converts the input to the destination's type. `getline()` stores only C or C++ strings, so type conversion must be done manually.
- `>>` stops at the first character that does not match the destination type, such as a space or \n. `getline()` stops at the position after the delimiter.

When mixing `>>` with `std::getline()`, you can use `cin.ignore()` to skip a single leftover newline or space.


<br/>


## **Custom Header Files** {#self-defined-header-files}

### **Libraries** {#libraries}

`<iostream>`, `<fstream>`, `<cmath>`, `<cctype>`, and `<string>` are all headers from the C++ standard library.  
A library includes a `header file (.h)` and a `source file (.cpp)`.
– The header file contains `declarations`
– The source file contains `definitions`.

### **Including a header file** {#including-a-header-file}

To include a custom header file in the main program, simply
indicate its path and file name.
- #include "myMax.h" 
- #include "D:/test/myMax.h" 
- #include "lib/myMax.h" 



### **Including a header and a source file** {#including-a-header-and-a-source-file}

To use a custom source file from the main program, declare its functions in a header file and compile the source file together with main.cpp.

`myMax.h`:
```cpp
const int LEN = 5; 
int myMax(int [], int); 
void print(int);
```

`myMax.cpp`:
```cpp
#include <iostream> 
using namespace std; 
int myMax(int a[], int len) 
{
    int max = a[0];
    for(int i = 1; i < len; i++)
    {
        if(a[i] > max) 
        max = a[i];
    } 
    return max;
}
void print(int i)
{
cout << i; 
}
```

`main.cpp`:
```cpp
#include <iostream> 
#include "myMax.h" 
using namespace std;
int main() 
{
    int a[LEN] = {7, 2, 5, 8, 9};
    print(myMax (a, LEN));
    return 0; 
}
```


<br/>


## **Reference** {#reference}
- **[IM 1003 Programming Design](http://www.im.ntu.edu.tw/~lckung/courses/public/PD/)**

