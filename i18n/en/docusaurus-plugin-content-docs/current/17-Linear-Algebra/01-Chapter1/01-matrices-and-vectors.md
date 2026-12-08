---
title: Matrices and Vectors
sidebar_label: "1-1 Matrices and Vectors"
description: "The basics of matrices and vectors: dimensions, equality, matrix arithmetic, the transpose, and a geometric picture of vectors."
last_update:
  date: 2025-12-14
keywords: ["Linear Algebra", "Matrix", "Vector"]
tags: [Linear Algebra]
---

:::note
These notes follow **Elementary Linear Algebra (Pearson New International Edition)**. This article covers **Section 1.1, Matrices and Vectors**.
:::

## **Matrices** {#矩陣-matrix}

### **Definition** {#定義}

A **matrix** is a rectangular array of scalars. If it has $m$ rows and $n$ columns, its **size** is $m \times n$, read “$m$ by $n$.”

$$
A = \begin{bmatrix} a_{11} & a_{12} & \cdots & a_{1n} \\ a_{21} & a_{22} & \cdots & a_{2n} \\ \vdots & \vdots & \ddots & \vdots \\ a_{m1} & a_{m2} & \cdots & a_{mn} \end{bmatrix} = [a_{ij}] \in \mathcal{M}_{m \times n}
$$

Here $\mathcal{M}_{m \times n}$ denotes the set of all $m \times n$ matrices.

:::tip Rows, columns, and the Chinese terminology
When you're getting started in linear algebra, it's easy to mix up the Chinese terms 行 (*háng*) and 列 (*liè*). To make things trickier, the convention in Taiwan is the reverse of the one in mainland China, as this [Wikipedia article](https://zh.wikipedia.org/zh-tw/%E8%A1%8C%E5%90%91%E9%87%8F%E8%88%87%E5%88%97%E5%90%91%E9%87%8F) explains.

| | Row (horizontal) | Column (vertical) |
| :---: | :---: | :---: |
| **Taiwan** | 列 | 行 |
| **Mainland China** | 行 | 列 |

Using the English terms is a handy way to keep them straight.

- A **row** runs across, like a row of seats.
- A **column** runs vertically, like a pillar.

In $a_{ij}$, the first index $i$ is the row and the second index $j$ is the column. The order is always **row first, column second**.
:::

![Rows and columns of a matrix](@site/docs/17-Linear-Algebra/01-Chapter1/assets/matrix-row-column.svg)

### **Basic terminology** {#基本術語}

- The **$(i, j)$-entry** is the scalar $a_{ij}$ in row $i$ and column $j$.
- A **square matrix** has the same number of rows and columns, so $m = n$.
- A **submatrix** is obtained by deleting rows, columns, or both from a matrix.

**Example**

$$
B = \begin{bmatrix} 6 & 8 \\ 15 & 20 \\ 45 & 64 \end{bmatrix} \in \mathcal{M}_{3 \times 2}
$$

Matrix $B$ has size $3 \times 2$ (three rows and two columns). For instance, $b_{21} = 15$ and $b_{32} = 64$.

<br/>

## **Equality of matrices** {#矩陣的相等-equality-of-matrices}

Two matrices $A$ and $B$ are **equal** if and only if:

1. They have the **same size**.
2. Every pair of corresponding entries is equal.

$$
\text{Let } A, B \in \mathcal{M}_{m \times n}, \text{ then } A = B \Leftrightarrow a_{ij} = b_{ij}, \; \forall i = 1, \ldots, m, \; j = 1, \ldots, n
$$

**Example**

$$
A = \begin{bmatrix} 6 & 8 \\ 15 & 20 \\ 45 & 64 \end{bmatrix}, \quad
B = \begin{bmatrix} 6 & 8 \\ 15 & 21 \\ 45 & 64 \end{bmatrix}, \quad
C = \begin{bmatrix} 6 & 8 \\ 15 & 20 \\ 45 & 64 \end{bmatrix}, \quad
D = \begin{bmatrix} 6 & 8 \\ 15 & 20 \\ 45 & 64 \\ 17 & 38 \end{bmatrix}
$$

- $A = C$ because the sizes and all entries match.
- $A \neq B$ because $a_{22} = 20 \neq 21 = b_{22}$.
- $A \neq D$ because $A$ is $3 \times 2$ and $D$ is $4 \times 2$.

<br/>

## **Basic matrix operations** {#矩陣的基本運算}

### **Matrix addition** {#矩陣加法-matrix-addition}

To find the **sum** $A + B$ of two $m \times n$ matrices, add the entries in corresponding positions.

$$
(A + B)_{ij} = a_{ij} + b_{ij}
$$

**Example**

$$
\begin{bmatrix} 1 & 2 \\ 3 & 4 \\ 5 & 6 \end{bmatrix} + \begin{bmatrix} 1 & 1 \\ 1 & 1 \\ 1 & 2 \end{bmatrix} = \begin{bmatrix} 2 & 3 \\ 4 & 5 \\ 6 & 8 \end{bmatrix}
$$

### **Scalar multiplication** {#純量乘法-scalar-multiplication}

Let $A$ be an $m \times n$ matrix and $c$ a scalar. The **scalar multiple** $cA$ is defined as follows.

$$
(cA)_{ij} = c \cdot a_{ij}
$$

Multiply every entry of $A$ by $c$.

**Example**

$$
3 \cdot \begin{bmatrix} 2 & 3 \\ 1 & 4 \\ -1 & 5 \end{bmatrix} = \begin{bmatrix} 6 & 9 \\ 3 & 12 \\ -3 & 15 \end{bmatrix}
$$

### **Matrix subtraction** {#矩陣減法-matrix-subtraction}

For matrices $A$ and $B$ of the same size, their **difference** is defined using addition and scalar multiplication.

$$
A - B = A + (-B) = A + (-1)B
$$

Entry by entry, $(A - B)_{ij} = a_{ij} - b_{ij}$.

<br/>

## **The zero matrix** {#零矩陣-zero-matrix}

The **$m \times n$ zero matrix** has a $0$ in every position. We write it as $O$ or $O_{m \times n}$.

$$
O_{2 \times 3} = \begin{bmatrix} 0 & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix}
$$

- $A + O = O + A = A$. The zero matrix is the additive identity.
- $0 \cdot A = O$. Multiplying a matrix by the scalar $0$ gives the zero matrix of the same size.

:::caution
The notation $O$ can stand for a zero matrix of any size. For example, $O_{2 \times 2}$ and $O_{3 \times 2}$ are different matrices.
:::

<br/>

## **Theorem 1.1: Properties of matrix addition and scalar multiplication** {#定理-11矩陣加法與純量乘法的性質}

Let $A$, $B$, and $C$ be $m \times n$ matrices, and let $s$ and $t$ be scalars.

| Property | Formula | Name |
| :---: | :---: | :--- |
| (a) | $A + B = B + A$ | Commutativity of addition |
| (b) | $(A + B) + C = A + (B + C)$ | Associativity of addition |
| (c) | $A + O = A$ | Additive identity |
| (d) | $A + (-A) = O$ | Additive inverse |
| (e) | $(st)A = s(tA)$ | Associativity of scalar multiplication |
| (f) | $s(A + B) = sA + sB$ | Distributivity over matrix addition |
| (g) | $(s + t)A = sA + tA$ | Distributivity over scalar addition |

<br/>

## **The transpose** {#轉置-transpose}

### **Definition** {#定義-1}

The **transpose** of an $m \times n$ matrix $A$, written $A^T$, is an $n \times m$ matrix. Its $(i, j)$-entry is the $(j, i)$-entry of $A$.

$$
(A^T)_{ij} = a_{ji}
$$

Transposing swaps rows and columns.

**Example**

$$
C = \begin{bmatrix} 7 & 9 \\ 18 & 31 \\ 52 & 68 \end{bmatrix} \Rightarrow C^T = \begin{bmatrix} 7 & 18 & 52 \\ 9 & 31 & 68 \end{bmatrix}
$$

### **Theorem 1.2: Properties of the transpose** {#定理-12轉置的性質}

Let $A$ and $B$ be $m \times n$ matrices and $s$ a scalar.

| Property | Formula |
| :---: | :---: |
| (a) | $(A + B)^T = A^T + B^T$ |
| (b) | $(sA)^T = sA^T$ |
| (c) | $(A^T)^T = A$ |

<br/>

## **Vectors** {#向量-vector}

### **Definition** {#定義-2}

- A **row vector** is a matrix with one row, so it has size $1 \times n$.

  $$\begin{bmatrix} 1 & 2 & 3 & 4 \end{bmatrix}$$

- A **column vector** is a matrix with one column, so it has size $m \times 1$.

  $$\begin{bmatrix} 1 \\ 2 \\ 3 \\ 4 \end{bmatrix} \text{ or equivalently } \begin{bmatrix} 1 & 2 & 3 & 4 \end{bmatrix}^T$$

:::info
Throughout the textbook, **vector** means **column vector** unless otherwise specified.
:::

### **The vector space Rⁿ** {#向量空間-rⁿ}

The notation $\mathbb{R}^n$ denotes the set of column vectors with $n$ real components.

$$
\mathbb{R}^n = \mathcal{M}_{n \times 1}
$$

For a vector $\mathbf{v} \in \mathbb{R}^n$, we write:

$$
\mathbf{v} = \begin{bmatrix} v_1 \\ v_2 \\ \vdots \\ v_n \end{bmatrix}
$$

The entry $v_i$ is the $i$th **component** of $\mathbf{v}$.

### **The zero vector** {#零向量-zero-vector}

The **zero vector**, written $\mathbf{0}$, has every component equal to $0$.

$$
\mathbf{u} + \mathbf{0} = \mathbf{u}, \quad 0 \cdot \mathbf{u} = \mathbf{0}
$$

<br/>

## **The geometry of vectors** {#向量的幾何意義}

### **Vectors in R²** {#r-中的向量}

In the plane, the vector $\mathbf{v} = \begin{bmatrix} a \\ b \end{bmatrix}$ can be drawn as an arrow from the origin $(0, 0)$ to $(a, b)$.

![A two-dimensional vector drawn from the origin](@site/docs/17-Linear-Algebra/01-Chapter1/assets/vector-2d.svg)

### **The geometry of vector addition** {#向量加法的幾何意義}

You can picture the sum $\mathbf{u} + \mathbf{v}$ with either the **parallelogram rule** or the **head-to-tail rule**.

1. Move the tail of $\mathbf{v}$ to the head of $\mathbf{u}$.
2. The arrow from the origin to the new head of $\mathbf{v}$ is $\mathbf{u} + \mathbf{v}$.

![Adding vectors head to tail](@site/docs/17-Linear-Algebra/01-Chapter1/assets/vector-addition.svg)

### **The geometry of scalar multiplication** {#純量乘法的幾何意義}

Multiplying $\mathbf{v}$ by a scalar $c$ produces $c\mathbf{v}$.

- If $c > 1$, the vector stretches.
- If $0 < c < 1$, the vector shrinks.
- If $c < 0$, the direction reverses and the length scales by $|c|$.

![Scaling a vector by a scalar](@site/docs/17-Linear-Algebra/01-Chapter1/assets/scalar-multiplication.svg)

<br/>

## **How matrices and vectors fit together** {#矩陣與向量的關係}

You can view any $m \times n$ matrix $C$ as either:

- $m$ row vectors stacked vertically
- $n$ column vectors placed side by side

$$
C = \begin{bmatrix} \mathbf{c}_1 & \mathbf{c}_2 & \cdots & \mathbf{c}_n \end{bmatrix}
$$

Each $\mathbf{c}_j$ is an $m \times 1$ column vector.

$$
\mathbf{c}_j = \begin{bmatrix} c_{1j} \\ c_{2j} \\ \vdots \\ c_{mj} \end{bmatrix}
$$

This way of looking at a matrix will come in handy when we get to linear combinations, column space, and row space.
