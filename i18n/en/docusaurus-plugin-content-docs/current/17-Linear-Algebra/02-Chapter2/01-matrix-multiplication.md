---
title: Matrix Multiplication
sidebar_label: "2-1 Matrix Multiplication"
description: Matrix multiplication, from checking dimensions and computing products to understanding transposes and inverses.
last_update:
  date: 2025-12-21
keywords:
  [
    "Linear Algebra",
    "Matrix Multiplication",
    "Matrix Product",
    "Inverse Matrix",
    "Transpose",
    "Matrix Algebra",
    "Matrix Dimensions",
    "Matrix Powers",
    "Invertibility",
    "Noncommutativity",
  ]
tags: [Linear Algebra]
---

:::note
These notes follow **Elementary Linear Algebra (Pearson New International Edition)**. This page covers **Section 2-1, Matrix Multiplication**.
:::

## **Definition of Matrix Multiplication** {#矩陣乘法的定義-definition-of-matrix-multiplication}

### **How to Multiply Matrices** {#運算規則}

Given an $m \times n$ matrix $A$ and an $n \times p$ matrix $B$, their **product** $AB$ is an $m \times p$ matrix. Its $(i, j)$ entry is computed as follows.

$$
\colorbox{yellow}{$(AB)_{ij} = \sum_{k=1}^{n} a_{ik} b_{kj} = a_{i1}b_{1j} + a_{i2}b_{2j} + \cdots + a_{in}b_{nj}$}
$$

To find entry $(i, j)$ of $AB$, take row $i$ of $A$ and column $j$ of $B$, multiply their corresponding entries, and add the results.

![Computing one entry of a matrix product](@site/docs/17-Linear-Algebra/02-Chapter2/assets/matrix-multiplication-element.svg)

The diagram shows this **dot product**. Row $i$ and column $j$ give the entry $(AB)_{ij}$ in the result.

### **Dimension Requirement** {#維度要求-dimension-requirement}

The product $AB$ is defined **only when $A$ has as many columns as $B$ has rows**.

- Let $A$ be $m \times n$ and $B$ be $n \times p$.
- Then $AB$ is $m \times p$.

$$
\underbrace{A}_{m \times \colorbox{yellow}{$n$}} \times \underbrace{B}_{\colorbox{yellow}{$n$} \times p} = \underbrace{AB}_{m \times p}
$$

![The inner dimensions must match in matrix multiplication](@site/docs/17-Linear-Algebra/02-Chapter2/assets/matrix-multiplication-dimensions.svg)

**The inner dimensions must match**. The diagram marks them with the same color. The outer dimensions tell you the size of the result.

**Example**

If $A \in \mathcal{M}_{3 \times 2}$ and $B \in \mathcal{M}_{2 \times 4}$, then $AB \in \mathcal{M}_{3 \times 4}$.

$$
A = \begin{bmatrix} 1 & 2 \\ 3 & 4 \\ 5 & 6 \end{bmatrix}, \quad
B = \begin{bmatrix} 1 & 2 & 3 & 4 \\ 5 & 6 & 7 & 8 \end{bmatrix}
$$

$$
AB = \begin{bmatrix}
1 \cdot 1 + 2 \cdot 5 & 1 \cdot 2 + 2 \cdot 6 & 1 \cdot 3 + 2 \cdot 7 & 1 \cdot 4 + 2 \cdot 8 \\
3 \cdot 1 + 4 \cdot 5 & 3 \cdot 2 + 4 \cdot 6 & 3 \cdot 3 + 4 \cdot 7 & 3 \cdot 4 + 4 \cdot 8 \\
5 \cdot 1 + 6 \cdot 5 & 5 \cdot 2 + 6 \cdot 6 & 5 \cdot 3 + 6 \cdot 7 & 5 \cdot 4 + 6 \cdot 8
\end{bmatrix}
= \begin{bmatrix}
11 & 14 & 17 & 20 \\
23 & 30 & 37 & 44 \\
35 & 46 & 57 & 68
\end{bmatrix}
$$

<br/>

## **Row and Column Perspectives** {#矩陣乘法的列與行觀點-row-and-column-perspectives}

You can compute a product one entry at a time, or look at it a whole column or row at a time.

![Row and Column Perspectives](@site/docs/17-Linear-Algebra/02-Chapter2/assets/matrix-multiplication-perspectives.svg)

### **Column Perspective** {#column-perspective行觀點}

**Each column** of $AB$ is a **linear combination** of the columns of $A$. The coefficients come from the corresponding column of $B$.

$$
\colorbox{yellow}{$(AB)_{\text{column } j} = A\mathbf{b}_j = b_{1j}\mathbf{a}_1 + b_{2j}\mathbf{a}_2 + \cdots + b_{nj}\mathbf{a}_n$}
$$

Here $\mathbf{a}_k$ is column $k$ of $A$, and $b_{kj}$ is entry $k$ in column $j$ of $B$.

- **With $A$ fixed, column $j$ of the product depends only on column $j$ of $B$.**

**Example**
Consider the matrices $A$ and $B$ below.

$$
A = \begin{bmatrix} \colorbox{cyan}{1} & \colorbox{yellow}{2} \\ \colorbox{cyan}{0} & \colorbox{yellow}{1} \end{bmatrix}, \quad B = \begin{bmatrix} \colorbox{cyan}{1} & 0 \\ \colorbox{yellow}{3} & 1 \end{bmatrix}
$$

Compute the first column of $AB$.

$$
(AB)_{\text{column 1}} = \colorbox{cyan}{1} \begin{bmatrix} 1 \\ 0 \end{bmatrix} + \colorbox{yellow}{3} \begin{bmatrix} 2 \\ 1 \end{bmatrix} = \begin{bmatrix} 1+6 \\ 0+3 \end{bmatrix} = \begin{bmatrix} 7 \\ 3 \end{bmatrix}
$$

### **Row Perspective** {#row-perspective列觀點}

**Each row** of $AB$ is a **linear combination** of the rows of $B$. The coefficients come from the corresponding row of $A$.

$$
\colorbox{yellow}{$(AB)_{\text{row } i} = \mathbf{a}_i^T B = a_{i1}\mathbf{b}_1^T + a_{i2}\mathbf{b}_2^T + \cdots + a_{in}\mathbf{b}_n^T$}
$$

Here $\mathbf{a}_i^T$ is row $i$ of $A$, and $\mathbf{b}_k^T$ is row $k$ of $B$.

- **With $B$ fixed, row $i$ of the product depends only on row $i$ of $A$.**

**Example**
Use the same matrices $A$ and $B$.

$$
A = \begin{bmatrix} \colorbox{pink}{1} & \colorbox{orange}{2} \\ 0 & 1 \end{bmatrix}, \quad B = \begin{bmatrix} \colorbox{pink}{1} & \colorbox{pink}{0} \\ \colorbox{orange}{3} & \colorbox{orange}{1} \end{bmatrix}
$$

Compute the first row of $AB$.

$$
(AB)_{\text{row 1}} = \colorbox{pink}{1} \begin{bmatrix} 1 & 0 \end{bmatrix} + \colorbox{orange}{2} \begin{bmatrix} 3 & 1 \end{bmatrix} = \begin{bmatrix} 1+6 & 0+2 \end{bmatrix} = \begin{bmatrix} 7 & 2 \end{bmatrix}
$$

<br/>

## **Properties of Matrix Multiplication** {#矩陣乘法的性質-properties-of-matrix-multiplication}

### **Theorem 2.1 — Algebraic Properties** {#定理-21矩陣乘法的代數性質}

Let $A$, $B$, and $C$ be matrices of compatible sizes, and let $s$ be a scalar.

| Property | Formula | Name |
| :--: | :---------------------: | :-----------------------------: |
| (a) | $(AB)C = A(BC)$ | Associativity |
| (b) | $A(B + C) = AB + AC$ | Left distributivity |
| (c) | $(A + B)C = AC + BC$ | Right distributivity |
| (d) | $(sA)B = A(sB) = s(AB)$ | Compatibility with scalar multiplication |
| (e) | $I_m A = A$ | Left identity |
| (f) | $A I_n = A$ | Right identity |

In (e) and (f), $A$ is an $m \times n$ matrix.

:::caution Matrix multiplication is not commutative
Matrix multiplication **is not commutative in general**.

$$
\colorbox{yellow}{$AB \neq BA$}
$$

This is one of the main differences between multiplying matrices and multiplying real numbers. Even if both $AB$ and $BA$ are defined, the products can differ.
:::

### **A Counterexample to Commutativity** {#不可交換性的反例}

Consider these two matrices.

$$
A = \begin{bmatrix} 1 & 2 \\ 0 & 1 \end{bmatrix}, \quad
B = \begin{bmatrix} 1 & 0 \\ 3 & 1 \end{bmatrix}
$$

Compute $AB$ and $BA$.

$$
AB = \begin{bmatrix} 1 & 2 \\ 0 & 1 \end{bmatrix} \begin{bmatrix} 1 & 0 \\ 3 & 1 \end{bmatrix}
= \begin{bmatrix} 7 & 2 \\ 3 & 1 \end{bmatrix}
$$

$$
BA = \begin{bmatrix} 1 & 0 \\ 3 & 1 \end{bmatrix} \begin{bmatrix} 1 & 2 \\ 0 & 1 \end{bmatrix}
= \begin{bmatrix} 1 & 2 \\ 3 & 7 \end{bmatrix}
$$

Since $AB \neq BA$, this pair gives a counterexample to commutativity.

![An example in which AB and BA give different products](@site/docs/17-Linear-Algebra/02-Chapter2/assets/matrix-product-non-commutative.svg)

<br/>

## **The Identity Matrix and Matrix Multiplication** {#單位矩陣與矩陣乘法-identity-matrix-and-matrix-multiplication}

The **identity matrix** $I_n$ plays the same role in matrix multiplication that $1$ plays in real-number multiplication.

$$
I_n A = A I_n = A
$$

This equation applies when $A$ is $n \times n$.

More generally, if $A$ is $m \times n$, use the matching identity on each side.

$$
I_m A = A, \quad A I_n = A
$$

<br/>

## **Powers of a Matrix** {#矩陣的冪次-powers-of-a-matrix}

For a **square matrix** $A$, define its powers as follows.

$$
A^0 = I, \quad A^1 = A, \quad A^2 = AA, \quad A^k = \underbrace{A \cdot A \cdots A}_{k \text{ factors}}
$$

**Exponent laws**

$$
A^r A^s = A^{r+s}, \quad (A^r)^s = A^{rs}
$$

Here $r$ and $s$ are nonnegative integers.

:::warning Powers of matrix products
For square matrices of the same size, the order of the factors matters. In general,

$$
(AB)^2 = ABAB \neq A^2 B^2 = AABB
$$

Compare this with the real-number identity $(ab)^2 = a^2 b^2$. The same issue appears when expanding $(A+B)^2$. The two middle terms are $AB$ and $BA$, so you generally can't combine them as $2AB$.
:::

<br/>

## **The Transpose of a Product** {#轉置與乘積的關係-transpose-of-a-product}

### **Theorem 2.2 — Transposing a Product** {#定理-22乘積的轉置}

If $A$ is $m \times n$ and $B$ is $n \times p$, then

$$
\colorbox{yellow}{$(AB)^T = B^T A^T$}
$$

Notice that the order **reverses**. This comes up often on exams.

**Proof**

The $(i, j)$ entry of $(AB)^T$ is the $(j, i)$ entry of $AB$.

$$
[(AB)^T]_{ij} = (AB)_{ji} = \sum_{k=1}^{n} a_{jk} b_{ki}
$$

The $(i, j)$ entry of $(B^T A^T)$ is

$$
(B^T A^T)_{ij} = \sum_{k=1}^{n} (B^T)_{ik} (A^T)_{kj} = \sum_{k=1}^{n} b_{ki} a_{jk} = \sum_{k=1}^{n} a_{jk} b_{ki}
$$

The entries agree, so the matrices are equal.

### **Products with More Than Two Factors** {#推廣至多個矩陣的乘積}

$$
(ABC)^T = C^T B^T A^T
$$

For a product of $k$ matrices, the same rule gives

$$
(A_1 A_2 \cdots A_k)^T = A_k^T A_{k-1}^T \cdots A_1^T
$$

<br/>

## **Invertible Matrices** {#可逆矩陣-invertible-matrix}

### **Definition** {#定義}

An $n \times n$ square matrix $A$ is **invertible**, or **nonsingular**, if there is an $n \times n$ matrix $A^{-1}$ such that

$$
AA^{-1} = A^{-1}A = I_n
$$

We call $A^{-1}$ the **inverse** of $A$.

If no such matrix exists, $A$ is **noninvertible**, or **singular**.

### **Uniqueness of the Inverse** {#反矩陣的唯一性}

If the inverse exists, it is unique.

**Proof.** Suppose $B$ and $C$ are both inverses of $A$. Then

$$
B = BI = B(AC) = (BA)C = IC = C
$$

Hence $B = C$.

<br/>

## **The Inverse of a Product** {#反矩陣與乘積的關係-inverse-of-a-product}

### **Theorem 2.3 — Inverting a Product** {#定理-23乘積的反矩陣}

If $A$ and $C$ are both invertible $n \times n$ matrices, then $AC$ is invertible and

$$
\colorbox{yellow}{$(AC)^{-1} = C^{-1}A^{-1}$}
$$

The order **reverses** here, too, just as it does for transposes.

**Proof**

$$
(AC)(C^{-1}A^{-1}) = A(CC^{-1})A^{-1} = AIA^{-1} = AA^{-1} = I
$$

$$
(C^{-1}A^{-1})(AC) = C^{-1}(A^{-1}A)C = C^{-1}IC = C^{-1}C = I
$$

By the definition of an inverse, $(AC)^{-1} = C^{-1}A^{-1}$.

:::tip A way to remember the reversed order
I find it easiest to remember this formula by thinking about putting on and taking off socks and shoes.

Put on your **socks ($C$)** first and your **shoes ($A$)** second. The product is $AC$ because the rightmost matrix acts first.

To undo that, take off your **shoes ($A^{-1}$)** first, then your **socks ($C^{-1}$)**. The inverse product is $(AC)^{-1} = C^{-1}A^{-1}$.

Transposes also reverse the order of the factors, as in $(AB)^T = B^T A^T$.
:::

### **Products with More Than Two Factors** {#推廣至多個矩陣的乘積-1}

If $A_1, A_2, \ldots, A_k$ are all invertible, then

$$
(A_1 A_2 \cdots A_k)^{-1} = A_k^{-1} A_{k-1}^{-1} \cdots A_1^{-1}
$$

<br/>

## **Other Properties of Inverses** {#反矩陣的其他性質}

### **Theorem 2.4 — Basic Properties of Inverses** {#定理-24反矩陣的基本性質}

Let $A$ be invertible and let $c$ be a nonzero scalar.

| Property | Formula | What it says |
| :--: | :-----------------------------: | :--------------------: |
| (a) | $(A^{-1})^{-1} = A$ | Inverting twice gives the original matrix. |
| (b) | $(A^T)^{-1} = (A^{-1})^T$ | Transposition and inversion can be done in either order. |
| (c) | $(cA)^{-1} = \frac{1}{c}A^{-1}$ | Scaling the matrix scales its inverse by the reciprocal. |

**Proof of (b)**

$$
A^T (A^{-1})^T = (A^{-1}A)^T = I^T = I
$$

$$
(A^{-1})^T A^T = (AA^{-1})^T = I^T = I
$$

Hence $(A^T)^{-1} = (A^{-1})^T$.

<br/>

## **A Formula for the Inverse of a 2 × 2 Matrix** {#補充2--2-矩陣的反矩陣公式}

There's a short formula for the inverse of a $2 \times 2$ matrix.

Let $A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$. Define the **determinant** of $A$ by

$$
\det(A) = ad - bc
$$

If $\det(A) \neq 0$, then $A$ is invertible and

$$
A^{-1} = \frac{1}{ad - bc} \begin{bmatrix} d & -b \\ -c & a \end{bmatrix}
$$

**How to remember it**

1. **Swap** the main-diagonal entries $a$ and $d$.
2. **Negate** the off-diagonal entries $b$ and $c$.
3. Divide every entry by the determinant.

**Example**

$$
A = \begin{bmatrix} 2 & 3 \\ 1 & 4 \end{bmatrix}, \quad \det(A) = 2 \cdot 4 - 3 \cdot 1 = 5
$$

$$
A^{-1} = \frac{1}{5} \begin{bmatrix} 4 & -3 \\ -1 & 2 \end{bmatrix} = \begin{bmatrix} 0.8 & -0.6 \\ -0.2 & 0.4 \end{bmatrix}
$$

**Check**

$$
AA^{-1} = \begin{bmatrix} 2 & 3 \\ 1 & 4 \end{bmatrix} \begin{bmatrix} 0.8 & -0.6 \\ -0.2 & 0.4 \end{bmatrix}
= \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix} = I_2 \; \checkmark
$$
