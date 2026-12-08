---
title: "CH3 Digital Systems"
sidebar_label: "[Ch3] - Digital Systems"
description: C++ Digital Systems
last_update:
  date: 2022-03-05
keywords:
  - C++
  - Base-r system
  - complement
tags:
  - Programming Language
  - C++
---


:::note
These are my notes from auditing **[Programming Design](http://www.im.ntu.edu.tw/~lckung/courses/public/PD/)**, taught by Professor Ling-Chieh Kung in National Taiwan University's Department of Information Management in Fall 2021. Code from the course is available in my GitHub repository: **[C++ Programming-Design-2021-Fall
](https://github.com/Bosh-Kuo/Cplusplus-Programming-Design-2021-Fall)**
:::



## **Base-r system** {#base-r-system}
Write $X$ in base $r$ as  
$X = (a_n a_{n-1} ... ... a_1 a_0 a_{-1} ... a_{-m})_r$
<!-- <img src="https://render.githubusercontent.com/render/math?math=X = (a_n a_{n-1} ... ... a_1 a_0 a_{-1} ... a_{-m})_r"> -->

Expand the digits by place value to calculate $X$.  
$X = a_nr^n+ a_{n-1}r^{n-1} ... ... a_1r + a_0 + a_{-1}r^{-1} a_{-2}r^{-2}  ... a_{-m}r^{-m}$
<!-- <img src="https://render.githubusercontent.com/render/math?math=X = a_nr^n+ a_{n-1}r^{n-1} ... ... a_1r + a_0 + a_{-1}r^{-1} a_{-2}r^{-2}  ... a_{-m}r^{-m}"> -->

$r$ is the base
<!-- <img src="https://render.githubusercontent.com/render/math?math=r">is the base -->

<!-- more -->


### **Example (Integer):**     {#example整數}
The integer part: 153  
$(153)_{10} = (2\times8^2 + 3\times8 + 1\times8^0) = (231)_{8}$  
-> `Repeated division  `


### **Example (Fraction):**  {#example小數}
The fractional part: 0.513   
- 0.513 x 8 = `4`.104
- 0.104 x 8 = `0`.832
- 0.832 x 8 = `6`.656
- 0.656 x 8 = `5`.24  


$(0.513)_{10} = (4\times8^{-1} + 0\times8^{-2} + 6\times8^{-3} + 5\times8^{-4}) = (0.4065)_{8}$  
-> `Repeated multiplication  `

<br/>


## **Base $2^i$ to base $2^j$** {#base-2i-to-base-2j}
### **Example: Converting $(10111010011)_2$ to Octal and Hexadecimal** {#example-10111010011_2-convert-to-actual-and-hexadecimal}

$(10111010011)_2 \rightarrow \frac{10}{2}\frac{111}{7}\frac{010}{2}\frac{011}{3} \rightarrow (2723)_8$  

$(10111010011)_2 \rightarrow \frac{101}{5}\frac{1101}{D}\frac{0011}{3} \rightarrow (5D3)_8$ 

<br/>

## **Complements** {#補數-complement}
base-r system:
- (r-1)'s complement
- r's complement


**$(r-1)'s$ complement of an n-digit number $X = (r^n-1) -X$**


<br/>


### **Example (Decimal System):** {#exampledecimal-systrem}
$9's$ complement of $546700$ is  
$(10^6-1) - 546700 = 453299$



### **Example (Binary System):** {#examplebinary-systrem}
$1's$ complement of $01011000$ is  
$(2^8-1) - 01011000 = 11111111 - 01011000 = 10100111$  
`In short: swap 0s and 1s`  


**$r's$ complement of an n-digit number**
$$X = \begin{cases} r^n - X, & \text {if $X\neq0$} \\ 0, & \text{if $X = 0$} \end{cases}$$




### **Example (Decimal System):** {#exampledecimal-systrem-1}
$10's$ complement of $012398$ is $987601 + 1 = 987602$ 




### **Example (Binary System):** {#examplebinary-systrem-1}
$2's$ complement of $1101100$ is $0010011 + 1 = 0010100$  
`In short: swap 0s and 1s, then add 1`  


<br/>


## **Subtraction with an Adder ($1's-complement$)** {#用加法器做相減1s-complement}
- $Case:(-X)+Y:$  
   $[(2^n-1)-X]+Y = (2^n-1) - (X-Y)$    
   - If $X-Y \geq  0$ (the sum $(-X)+Y$ is negative or zero): gives the $1's complement$ of $(X-Y)$ 
   - If $X-Y < 0$ (the sum $(-X)+Y$ is positive), the addition produces a carry: $[(2^n-1)-X]+Y = 2^n - 1 + (Y-X)$.   
   Discard the carry and add 1 to get $-X+Y$
    

   - **Example**: $-9 + 13$
   $1's$ complement of $9$ $(00001001)$ is $11110110$   
   $(11110110) + (00001101) = 100000011 \rightarrow$ Discard the carry, then $+ 1$  
   $= 00000100$  
   $= 4$  


---
-  $Case (-X)+(-Y):$   
$[(2^n-1)-X]+[(2^n-1)-Y] = (2^n-1) + [(2^n-1) - (X+Y)]:$     
Discard the carry and add 1 to get $(-X)+(-Y) \equiv (X+Y)$ in $1's complement$ form. 

   - **Example**: $(-9) + (-13)$ 
   $1's$ complement of $9$ $(00001001)$ is $11110110$   
   $1's$ complement of $13$ $(00001101)$ is $11110010$   
   $(11110110) + (11110010) = 111101000 \rightarrow$ Discard the carry, then $+ 1$  
   $= 11101001$  
   $= 1's complement of 22$  
   $= -22$ 


<br/>


## **Subtraction with an Adder ($2's-complement$)** {#用加法器做相減2s-complement}
-  $Case:(-X)+Y:$  
$(2^n-X)+Y = 2^n - (X-Y)$    
   - If $X-Y >  0$ (the result is negative): gives the $2's complement$ of $(X-Y)$
   - $X-Y \leq 0$ (the result is positive): $[(2^n-1)-X]+Y =$ (carry) $2^n + (Y-X):$
   Discard the carry to get $-X+Y$    


   - **Example**: $-9 + 13$
   $2's$ complement of $9$ $(00001001)$ is $11110111$   
   $(11110111) + (00001101) = 100000100 \rightarrow$ Discard the carry  
   $= 00000100$  
   $= 4$ 



-  $Case (-X)+(-Y):$  
$(2^n-X)+(2^n-Y) = 2^n + [2^n - (X+Y)]:$  
Discard the carry to get $(-X)+(-Y) \equiv (X+Y)$ in 2's complement form.

   - **Example**: $(-9) + (-13)$  
   $2's$ complement of $9$ $(00001001)$ is $11110111$   
   $2's$ complement of $13$ $(00001101)$ is $11110111$   
   $(11110111) + (11110111) = 111101010 \rightarrow$ Discard the carry  
   $= 11101010$  
   $= 2's complement of 22$  
   $= -22$ 


<br/>


## **Reference** {#reference}
- **[IM 1003 Programming Design](http://www.im.ntu.edu.tw/~lckung/courses/public/PD/)**




