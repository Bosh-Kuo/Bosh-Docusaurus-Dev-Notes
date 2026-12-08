---
title: The Inverse of a Matrix
sidebar_label: "2-4 The Inverse of a Matrix"
description: What an inverse matrix is, why it is unique, and how to find it using Gauss–Jordan elimination.
last_update:
  date: 2025-12-21
keywords:
  [
    "Linear Algebra",
    "Inverse Matrix",
    "Invertible Matrix",
    "Gauss-Jordan Method",
    "Matrix Properties",
    "Matrix Inversion",
    "Elementary Row Operations",
    "Reduced Row Echelon Form",
    "Gaussian Elimination",
  ]
tags: [Linear Algebra]
---

:::note
These notes follow **Elementary Linear Algebra (Pearson New International Edition)**. This page covers **Section 2-4, The Inverse of a Matrix**.
:::

## **Definition of the Inverse of a Matrix** {#反矩陣的定義-definition-of-inverse-matrix}

Every nonzero real number $a$ has a multiplicative inverse $a^{-1} = \frac{1}{a}$, with $a \cdot a^{-1} = a^{-1} \cdot a = 1$. Can one matrix undo the effect of another in the same way?

### **Definition** {#定義}

Let $A$ be an $n \times n$ **square matrix**. Suppose there is an $n \times n$ matrix $B$ such that

$$
\colorbox{yellow}{$AB = BA = I_n$}
$$

We call $A$ **invertible**, or **nonsingular**, and call $B$ its **inverse**, written $A^{-1}$.

If no such $B$ exists, we call $A$ **noninvertible**, or **singular**.

:::info Why does the matrix have to be square?
Suppose an $m \times n$ matrix $A$ has a two-sided inverse $B$. The products would need to be identity matrices of the appropriate sizes.

- $B$ would be $n \times m$, so $AB$ would have to equal $I_m$.
- In the other order, $BA$ would have to equal $I_n$.

The rank of either product is at most $\min(m,n)$. Since $\operatorname{rank}(I_m)=m$ and $\operatorname{rank}(I_n)=n$, both equations can hold only if $m=n$. So **only square matrices can have a two-sided inverse**.
:::

<br/>

## **Uniqueness of the Inverse** {#反矩陣的唯一性-uniqueness-of-inverse}

### **Theorem — An Inverse Is Unique If It Exists** {#定理反矩陣若存在則唯一}

If $A$ is invertible, its inverse $A^{-1}$ is **unique**.

**Proof.** Suppose $B$ and $C$ are both inverses of $A$, so $AB = BA = I$ and $AC = CA = I$. Then

$$
B = BI = B(AC) = (BA)C = IC = C
$$

Hence $B = C$, and the inverse is unique. $\square$

<br/>

:::tip Inverting a 2 × 2 matrix
There's a short formula for a 2 × 2 matrix. Let $A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$. If $ad - bc \neq 0$, then

$$
A^{-1} = \dfrac{1}{ad - bc} \begin{bmatrix} d & -b \\ -c & a \end{bmatrix}
$$

The quantity $ad - bc$ is the **determinant** of $A$, written $\det(A)$. We'll return to determinants in a later section.
:::

<br/>

## **Properties of Inverse Matrices** {#反矩陣的性質定理-properties-of-inverse-matrices}

These identities are useful both in proofs and when doing calculations.

### **Theorem — Basic Properties of Inverses** {#定理反矩陣的基本性質}

Let $A$ and $B$ be invertible $n \times n$ matrices, and let $c$ be a nonzero scalar.

| Property | Formula | What it says |
| :--: | :------------------------------: | :--------------------- |
| (a) | $(A^{-1})^{-1} = A$ | Inverting twice gives the original matrix. |
| (b) | $(AB)^{-1} = B^{-1}A^{-1}$ | The order reverses. |
| (c) | $(A^T)^{-1} = (A^{-1})^T$ | Transposition and inversion can be done in either order. |
| (d) | $(cA)^{-1} = \dfrac{1}{c}A^{-1}$ | The scalar becomes its reciprocal. |

### **Extending Property (b) to Several Factors** {#性質-b-的推廣}

To invert a product of several invertible matrices, **reverse the entire order** of the factors.

$$
\colorbox{yellow}{$(A_1 A_2 \cdots A_k)^{-1} = A_k^{-1} \cdots A_2^{-1} A_1^{-1}$}
$$

:::tip Putting on and taking off layers
I like to picture getting dressed when I need to remember this rule.

If you put on **an undershirt → a shirt → a jacket**, you take them off in **reverse order**. The jacket comes off first, then the shirt, then the undershirt.

Likewise, if the matrices act in the order $A_1$, $A_2$, $A_3$, their product is $A_3A_2A_1$. To undo the actions, apply $A_3^{-1}$, then $A_2^{-1}$, then $A_1^{-1}$. Written as a product, the inverse is $A_1^{-1}A_2^{-1}A_3^{-1}$.

This is why $(AB)^{-1}$ generally differs from $A^{-1}B^{-1}$.
:::

### **Proof of Property (b)** {#性質-b-的證明}

To prove $(AB)^{-1} = B^{-1}A^{-1}$, check the proposed inverse on both sides. Start with $(B^{-1}A^{-1})(AB) = I$.

$$
(B^{-1}A^{-1})(AB) = B^{-1}(A^{-1}A)B = B^{-1}IB = B^{-1}B = I \;\checkmark
$$

The same calculation in the other order gives $(AB)(B^{-1}A^{-1}) = I$. $\square$

<br/>

## **Powers of Invertible Matrices** {#反矩陣的冪次-powers-of-invertible-matrices}

### **Definition** {#定義-1}

For an invertible matrix $A$, define its negative integer powers as follows.

$$
A^{-n} = (A^{-1})^n = \underbrace{A^{-1} \cdot A^{-1} \cdots A^{-1}}_{n \text{ factors}}
$$

### **Laws of Exponents** {#指數律-laws-of-exponents}

If $A$ is invertible, the following exponent laws hold for any integers $m$ and $n$.

$$
A^m A^n = A^{m+n}, \quad (A^m)^n = A^{mn}
$$

:::warning Order matters in products
Matrix multiplication isn't commutative, so in general
$$(AB)^n \neq A^n B^n$$

If invertible matrices $A$ and $B$ commute ($AB=BA$), then $(AB)^n=A^nB^n$ holds for every integer $n$. Without commutativity, the equation can still hold for a particular power, such as $n=1$.
:::

<br/>

## **The Gauss–Jordan Method for Finding Inverses** {#使用-gauss-jordan-方法求反矩陣-gauss-jordan-method-for-finding-inverses}

We can use **Gauss–Jordan elimination** to find the inverse of an invertible $n \times n$ matrix.

### **The Idea Behind the Method** {#方法原理}

This builds on $PA = R$ from the previous section. If $A$ is invertible, its RREF is the identity matrix $I$, so some invertible matrix $P$ satisfies

$$
PA = I
$$

Comparing this with $A^{-1}A = I$ gives $P = A^{-1}$.

So finding the matrix $P$ that reduces $A$ to $I$ is the same as finding $A^{-1}$.

:::info Why is the RREF the identity?
Think about what elimination does. An invertible matrix has no redundant rows, so every row in its RREF has a **pivot**. For an $n \times n$ matrix, that also puts a pivot in every column. The only RREF with that pattern is $I_n$.
:::

### **Steps of the Algorithm** {#演算法步驟}

**Finding an inverse by Gauss–Jordan elimination**

1. Form the augmented matrix $[A \mid I_n]$.
2. Use elementary row operations to reduce the left block $A$ to $I_n$.
3. When the left block becomes $I_n$, the right block is $A^{-1}$.

$$
[A \mid I] \xrightarrow{\text{row operations}} [I \mid A^{-1}]
$$

![Finding an inverse with Gauss–Jordan elimination](@site/docs/17-Linear-Algebra/02-Chapter2/assets/gauss-jordan-inverse-method.svg)

The animation shows Gauss–Jordan elimination acting on both sides of the augmented matrix. When the left block becomes the identity, the right block is the inverse.

### **Why the Algorithm Works** {#原理解釋}

Suppose the operations that reduce $A$ to $I$ correspond to the elementary matrices $E_1, E_2, \ldots, E_k$. Then

$$
E_k \cdots E_2 E_1 A = I
$$

Set $P = E_k \cdots E_2 E_1$. We have $PA = I$, so $P = A^{-1}$.

The same row operations also act on the $I$ in the right block.

$$
E_k \cdots E_2 E_1 I = P = A^{-1}
$$

That's how the right block becomes $A^{-1}$.

:::tip Back to the previous section
Remember that $P$ is a product of elementary matrices. Each one is invertible, so $P$ is invertible, too.

Here, when $A$ is invertible, $PA = I$ gives $P = A^{-1}$. **The operations that reduce $A$ to $I$ are already computing $A^{-1}$.**
:::

### **Example** {#範例}

Find the inverse of $A = \begin{bmatrix} 1 & 2 \\ 3 & 7 \end{bmatrix}$.

**Solution.** Form the augmented matrix and perform the row operations.

$$
\begin{aligned}
[A \mid I] &= \left[\begin{array}{cc|cc} 1 & 2 & 1 & 0 \\ 3 & 7 & 0 & 1 \end{array}\right] \\[1em]
&\xrightarrow{R_2 - 3R_1 \to R_2} \left[\begin{array}{cc|cc} 1 & 2 & 1 & 0 \\ 0 & 1 & -3 & 1 \end{array}\right] \\[1em]
&\xrightarrow{R_1 - 2R_2 \to R_1} \left[\begin{array}{cc|cc} 1 & 0 & 7 & -2 \\ 0 & 1 & -3 & 1 \end{array}\right]
\end{aligned}
$$

Therefore $A^{-1} = \begin{bmatrix} 7 & -2 \\ -3 & 1 \end{bmatrix}$.

**Check.** $AA^{-1} = \begin{bmatrix} 1 & 2 \\ 3 & 7 \end{bmatrix}\begin{bmatrix} 7 & -2 \\ -3 & 1 \end{bmatrix} = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix} = I_2$ ✓

<br/>

## **Determining Invertibility** {#判斷矩陣是否可逆-determining-invertibility}

Gauss–Jordan elimination also tells us whether the matrix is invertible.

- If the left block reduces to $I$, then $A$ is invertible and the right block is $A^{-1}$.
- If the left block has a **zero row** after reduction, then $A$ is singular.

### **Example of a Singular Matrix** {#範例不可逆矩陣}

Let $A = \begin{bmatrix} 1 & 2 \\ 2 & 4 \end{bmatrix}$. Does $A^{-1}$ exist?

**Solution**

$$
[A \mid I] = \left[\begin{array}{cc|cc} 1 & 2 & 1 & 0 \\ 2 & 4 & 0 & 1 \end{array}\right] \xrightarrow{R_2 - 2R_1 \to R_2} \left[\begin{array}{cc|cc} 1 & 2 & 1 & 0 \\ 0 & 0 & -2 & 1 \end{array}\right]
$$

The left block has a zero row and can't reduce to $I$, so **$A$ is singular**.

:::info The geometry
Why is $\begin{bmatrix} 1 & 2 \\ 2 & 4 \end{bmatrix}$ singular?

The second row is twice the first, so the rows are **linearly dependent**.

Geometrically, the matrix flattens all of $\mathbb{R}^2$ onto a line. Different inputs can land at the same point, so the output doesn't tell us which input to recover.
:::
:::tip Solving systems with an inverse
When the coefficient matrix is invertible, we can solve $A\mathbf{x} = \mathbf{b}$ directly by writing $\mathbf{x} = A^{-1}\mathbf{b}$.

For a **single system**, applying Gauss–Jordan elimination directly is usually faster than computing $A^{-1}$ and then multiplying by $\mathbf{b}$. The advantage of the inverse is that once you've computed it, you can reuse it for the same $A$ and different right-hand sides $\mathbf{b}$.
:::
