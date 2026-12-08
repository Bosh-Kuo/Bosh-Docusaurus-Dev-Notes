---
title: Linear Combinations, Matrix–Vector Products, and Special Matrices
sidebar_label: "1-2 Linear Combinations and Matrix–Vector Products"
description: "How to form linear combinations and compute matrix–vector products, with examples of standard vectors, identity matrices, stochastic matrices, and rotation matrices."
last_update:
  date: 2025-12-14
keywords: ["Linear Algebra", "Linear Combination", "Matrix-Vector Product", "Identity Matrix", "Rotation Matrix"]
tags: [Linear Algebra]
---

:::note
These notes follow **Elementary Linear Algebra (Pearson New International Edition)**. This article covers **Section 1.2, Linear Combinations, Matrix–Vector Products, and Special Matrices**.
:::

## **Linear combinations** {#線性組合-linear-combination}

### **Definition** {#定義}

Take vectors $\mathbf{u}_1, \mathbf{u}_2, \ldots, \mathbf{u}_k$ and scalars $c_1, c_2, \ldots, c_k$. The vector below is a **linear combination** of $\mathbf{u}_1, \mathbf{u}_2, \ldots, \mathbf{u}_k$.

$$
c_1 \mathbf{u}_1 + c_2 \mathbf{u}_2 + \cdots + c_k \mathbf{u}_k
$$

The scalars $c_1, c_2, \ldots, c_k$ are its **coefficients**.

**Example**

$$
\begin{bmatrix} 2 \\ 8 \end{bmatrix} = \colorbox{yellow}{$-3$} \begin{bmatrix} 1 \\ 1 \end{bmatrix} + \colorbox{yellow}{$4$} \begin{bmatrix} 1 \\ 3 \end{bmatrix} + \colorbox{yellow}{$1$} \begin{bmatrix} 1 \\ -1 \end{bmatrix}
$$

Here the coefficients are $\{-3, 4, 1\}$.

### **The geometry of a linear combination** {#線性組合的幾何意義}

In $\mathbb{R}^2$, the **parallelogram rule** gives us a picture of the linear combination $a\mathbf{u} + b\mathbf{v}$.

1. Scale $\mathbf{u}$ by $a$ to get $a\mathbf{u}$ and scale $\mathbf{v}$ by $b$ to get $b\mathbf{v}$.
2. Use $a\mathbf{u}$ and $b\mathbf{v}$ as adjacent sides of a parallelogram.
3. Draw an arrow from the origin to the opposite corner. That's $a\mathbf{u} + b\mathbf{v}$.

![A linear combination drawn with the parallelogram rule](@site/docs/17-Linear-Algebra/01-Chapter1/assets/linear-combination-parallelogram.svg)

### **How do you find the coefficients?** {#如何求解線性組合的係數}

Given the coefficients, it's easy to compute the resulting vector. Going the other way takes more work. If you're given the target vector and need to find the coefficients, you have a **system of linear equations** to solve.

**Example**. Is $\begin{bmatrix} 4 \\ -1 \end{bmatrix}$ a linear combination of $\begin{bmatrix} 2 \\ 3 \end{bmatrix}$ and $\begin{bmatrix} 3 \\ 1 \end{bmatrix}$?

Set $x_1 \begin{bmatrix} 2 \\ 3 \end{bmatrix} + x_2 \begin{bmatrix} 3 \\ 1 \end{bmatrix} = \begin{bmatrix} 4 \\ -1 \end{bmatrix}$ and write out the two component equations.

$$
\begin{cases}
2x_1 + 3x_2 = 4 \\
3x_1 + x_2 = -1
\end{cases}
$$

The solution is $[x_1 \; x_2]^T = [-1 \; 2]^T$, so the target **is** a linear combination of the two vectors.

<br/>

## **How many solutions can a linear system have?** {#線性方程組的解的情況}

There are three possibilities, depending on how the target vector relates to the vectors we start with.

| Outcome | Geometric meaning |
| :---: | :--- |
| **Unique solution** | The target lies in the space spanned by the given vectors and has exactly one representation. |
| **Infinitely many solutions** | The given vectors are linearly dependent and the target lies in their span, so it has more than one representation. |
| **No solution** | The target lies outside the span of the given vectors. |

### **Two nonparallel vectors span R²** {#非平行向量可以表示-r-中的任意向量}

If $\mathbf{u}$ and $\mathbf{v}$ are nonzero, **nonparallel vectors** in $\mathbb{R}^2$ (there is no scalar $c$ for which $\mathbf{u} = c\mathbf{v}$), every vector in $\mathbb{R}^2$ has a **unique** representation as their linear combination. Together they cover the whole plane.

:::tip What no solution looks like
If $\mathbf{u}$ and $\mathbf{v}$ are parallel, with $\mathbf{v} = c\mathbf{u}$ for some scalar $c$, their linear combinations stay on one line when $\mathbf{u}$ is nonzero. If both vectors are zero, the only result is the zero vector.

When the target vector $\mathbf{w}$ lies off that line, no choice of coefficients will reach it. The system has **no solution**.

![Parallel vectors with a target outside their span](@site/docs/17-Linear-Algebra/01-Chapter1/assets/no-solution-parallel-vectors.svg)

In the diagram, $\mathbf{v} = 2\mathbf{u}$, so all linear combinations of the two vectors lie on the dashed line. The target $\mathbf{w}$ lies off the line, so we can't get it from any combination of $\mathbf{u}$ and $\mathbf{v}$.
:::

**Example**. Is $\begin{bmatrix} 3 \\ 4 \end{bmatrix}$ a linear combination of $\begin{bmatrix} 3 \\ 2 \end{bmatrix}$ and $\begin{bmatrix} 6 \\ 4 \end{bmatrix}$?

Notice that $\begin{bmatrix} 6 \\ 4 \end{bmatrix} = 2 \begin{bmatrix} 3 \\ 2 \end{bmatrix}$, so the vectors are parallel. Set up the system.

$$
\begin{cases}
3x_1 + 6x_2 = 3 \\
2x_1 + 4x_2 = 4
\end{cases}
$$

Divide the first equation by $3$ to get $x_1 + 2x_2 = 1$. Divide the second by $2$ to get $x_1 + 2x_2 = 2$. They contradict each other, so there is **no solution**.

<br/>

## **Standard vectors** {#標準向量-standard-vectors}

### **Definition** {#定義-1}

The **standard vectors** $\mathbf{e}_1, \mathbf{e}_2, \ldots, \mathbf{e}_n$ in $\mathbb{R}^n$ are defined as follows.

$$
\mathbf{e}_1 = \begin{bmatrix} 1 \\ 0 \\ \vdots \\ 0 \end{bmatrix}, \quad
\mathbf{e}_2 = \begin{bmatrix} 0 \\ 1 \\ \vdots \\ 0 \end{bmatrix}, \quad \ldots, \quad
\mathbf{e}_n = \begin{bmatrix} 0 \\ 0 \\ \vdots \\ 1 \end{bmatrix}
$$

The $i$th component of $\mathbf{e}_i$ is $1$ and all the others are $0$.

![The standard vectors in two dimensions](@site/docs/17-Linear-Algebra/01-Chapter1/assets/standard-vectors-2d.svg)

### **What makes the standard vectors useful?** {#標準向量的重要性質}

Every vector $\mathbf{v}$ in $\mathbb{R}^n$ can be written **uniquely** as a linear combination of the standard vectors.

$$
\mathbf{v} = \begin{bmatrix} v_1 \\ v_2 \\ \vdots \\ v_n \end{bmatrix} = v_1 \mathbf{e}_1 + v_2 \mathbf{e}_2 + \cdots + v_n \mathbf{e}_n
$$

The components tell you exactly how to build $\mathbf{v}$ from the standard vectors. These are the simplest building blocks of $\mathbb{R}^n$. Later we'll call a linearly independent set that spans a space a **basis** for that space.

<br/>

## **Matrix–vector products** {#矩陣與向量乘積-matrixvector-product}

### **Definition** {#定義-2}

Let $A$ be an $m \times n$ matrix and $\mathbf{v}$ an $n \times 1$ vector. The **matrix–vector product** $A\mathbf{v}$ is the linear combination of the columns of $A$ whose coefficients are the components of $\mathbf{v}$.

$$
A\mathbf{v} = v_1 \mathbf{a}_1 + v_2 \mathbf{a}_2 + \cdots + v_n \mathbf{a}_n
$$

Here $\mathbf{a}_1, \mathbf{a}_2, \ldots, \mathbf{a}_n$ are the columns of $A$ and $v_1, v_2, \ldots, v_n$ are the components of $\mathbf{v}$. The same product can be written this way.

$$
A\mathbf{v} = \begin{bmatrix} \mathbf{a}_1 & \mathbf{a}_2 & \cdots & \mathbf{a}_n \end{bmatrix} \begin{bmatrix} v_1 \\ v_2 \\ \vdots \\ v_n \end{bmatrix}
$$

:::info A way to picture the product
Think of $A$ as a list of $n$ column vectors and $\mathbf{v}$ as a list of $n$ coefficients. The product $A\mathbf{v}$ combines those columns, using $v_i$ as the weight for column $i$.

This picture is useful when we get to linear transformations and column space.
:::

### **Computing the entries** {#逐元素計算}

The $i$th component of the result is the **dot product** of row $i$ of $A$ with $\mathbf{v}$.

$$
(A\mathbf{v})_i = a_{i1}v_1 + a_{i2}v_2 + \cdots + a_{in}v_n = \sum_{j=1}^{n} a_{ij}v_j
$$

**Example**

$$
A\mathbf{v} = \begin{bmatrix} 1 & 2 \\ 3 & 4 \\ 5 & 6 \end{bmatrix} \begin{bmatrix} 7 \\ 8 \end{bmatrix} = 7 \begin{bmatrix} 1 \\ 3 \\ 5 \end{bmatrix} + 8 \begin{bmatrix} 2 \\ 4 \\ 6 \end{bmatrix} = \begin{bmatrix} 7 \\ 21 \\ 35 \end{bmatrix} + \begin{bmatrix} 16 \\ 32 \\ 48 \end{bmatrix} = \begin{bmatrix} 23 \\ 53 \\ 83 \end{bmatrix}
$$

### **Basic properties** {#基本性質}

For any matrix $A$ and vector $\mathbf{v}$, using compatible sizes:

- $A\mathbf{0} = \mathbf{0}$. A matrix times a zero vector gives a zero vector.
- $O\mathbf{v} = \mathbf{0}$. A zero matrix times any compatible vector gives a zero vector.

<br/>

## **The identity matrix** {#單位矩陣-identity-matrix}

### **Definition** {#定義-3}

For each positive integer $n$, the **identity matrix** $I_n$ is the $n \times n$ matrix with the standard vectors $\mathbf{e}_1, \mathbf{e}_2, \ldots, \mathbf{e}_n$ as its columns.

$$
I_2 = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}, \quad
I_3 = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}
$$

### **The defining property** {#核心性質}

For any $\mathbf{v} \in \mathbb{R}^n$:

$$
I_n \mathbf{v} = \mathbf{v}
$$

To see why, use the column view of multiplication.

$$
I_n \mathbf{v} = v_1 \mathbf{e}_1 + v_2 \mathbf{e}_2 + \cdots + v_n \mathbf{e}_n = \begin{bmatrix} v_1 \\ v_2 \\ \vdots \\ v_n \end{bmatrix} = \mathbf{v}
$$

The identity matrix plays the same role in matrix multiplication as $1$ does in ordinary multiplication. It's the **multiplicative identity**.

<br/>

## **Stochastic matrices** {#隨機矩陣-stochastic-matrix}

### **Definition** {#定義-4}

Here we write the state as a column vector, so we use the **column-stochastic** convention. A square matrix is column-stochastic if:

1. Every entry is **nonnegative**.
2. The entries in each **column** sum to $1$.

Stochastic matrices commonly represent transition probabilities in **Markov chains**.

**Example**. Population migration

$$
A = \begin{bmatrix} 0.85 & 0.03 \\ 0.15 & 0.97 \end{bmatrix}
$$

This matrix describes moves between a city and its suburbs.

- $a_{11} = 0.85$ is the probability that a city resident stays in the city.
- $a_{21} = 0.15$ is the probability that a city resident moves to the suburbs.
- $a_{12} = 0.03$ is the probability that a suburban resident moves to the city.
- $a_{22} = 0.97$ is the probability that a suburban resident stays in the suburbs.

If the current population distribution is $\mathbf{p} = \begin{bmatrix} 500 \\ 700 \end{bmatrix}$ in thousands, the following year's distribution is:

$$
A\mathbf{p} = \begin{bmatrix} 0.85 & 0.03 \\ 0.15 & 0.97 \end{bmatrix} \begin{bmatrix} 500 \\ 700 \end{bmatrix} = \begin{bmatrix} 446 \\ 754 \end{bmatrix}
$$

<br/>

## **Rotation matrices** {#旋轉矩陣-rotation-matrix}

### **Definition** {#定義-5}

The **rotation matrix** $A_\theta$ rotates a vector in $\mathbb{R}^2$ **counterclockwise** by an angle $\theta$.

$$
A_\theta = \begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}
$$

### **Deriving the matrix** {#推導過程}

Take a point $P_0 = (x_0, y_0)$ at distance $r$ from the origin and at angle $\alpha$ from the positive $x$-axis.

$$
x_0 = r\cos\alpha, \quad y_0 = r\sin\alpha
$$

Rotating counterclockwise by $\theta$ gives $P_1 = (x_1, y_1)$ at angle $\alpha + \theta$. Using the angle addition formulas:

$$
\begin{aligned}
x_1 &= r\cos(\alpha + \theta) = r(\cos\alpha\cos\theta - \sin\alpha\sin\theta) \\
&= (r\cos\alpha)\cos\theta - (r\sin\alpha)\sin\theta \\
&= x_0\cos\theta - y_0\sin\theta
\end{aligned}
$$

$$
\begin{aligned}
y_1 &= r\sin(\alpha + \theta) = r(\sin\alpha\cos\theta + \cos\alpha\sin\theta) \\
&= (r\sin\alpha)\cos\theta + (r\cos\alpha)\sin\theta \\
&= y_0\cos\theta + x_0\sin\theta
\end{aligned}
$$

Putting the two component equations in matrix form gives:

$$
\begin{bmatrix} x_1 \\ y_1 \end{bmatrix} = \begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix} \begin{bmatrix} x_0 \\ y_0 \end{bmatrix}
$$

![Geometric derivation of the rotation matrix](@site/docs/17-Linear-Algebra/01-Chapter1/assets/rotation-matrix-derivation.svg)

:::tip How I remember the rotation matrix
I find the formula easier to remember if I picture what happens to the two standard vectors. The columns are what you get when you rotate $(1, 0)$ and $(0, 1)$ by $\theta$.

- **First column.** Rotate $(1, 0)$ to get $(\cos\theta, \sin\theta)$.
- **Second column.** Rotate $(0, 1)$ to get $(-\sin\theta, \cos\theta)$.

Put the two results side by side to get the matrix.

$$
A_\theta = \begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}
$$

![Remembering the rotation matrix by rotating the standard vectors](@site/docs/17-Linear-Algebra/01-Chapter1/assets/rotation-matrix-memory-trick.svg)
:::

### **Rotation matrices at special angles** {#特殊角度的旋轉矩陣}

| Angle | Rotation matrix |
| :---: | :---: |
| $\theta = 0°$ | $\begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix} = I_2$ |
| $\theta = 90°$ | $\begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}$ |
| $\theta = 180°$ | $\begin{bmatrix} -1 & 0 \\ 0 & -1 \end{bmatrix}$ |
| $\theta = 270°$ | $\begin{bmatrix} 0 & 1 \\ -1 & 0 \end{bmatrix}$ |
