---
title: Basis and Dimension
sidebar_label: "4-2 Basis and Dimension"
description: "See why a basis must span its space and be linearly independent, then work through examples of finding a basis and computing dimension."
last_update:
  date: 2025-12-27
keywords:
  [
    "Linear Algebra",
    "Basis",
    "Dimension",
    "Generating Set",
    "Spanning Set",
    "Linear Independence",
    "Standard Basis",
    "Rn",
    "Vector Space Basis",
    "Basis Vectors",
    "Subspace Dimension",
    "Span",
    "Linear Dependence",
    "Pivot Columns",
  ]
tags: [Linear Algebra]
---

:::note
These notes draw on **Elementary Linear Algebra (Pearson New International Edition)**. This article covers **Chapter 4-2, Basis and Dimension**.
:::

## **What a basis does** {#基底的直觀理解-intuitive-understanding-of-basis}

A question that comes up again and again in linear algebra is “What's the fewest number of vectors we need to describe a space?”

Imagine you are in the plane $\mathbb{R}^2$ and want a coordinate system that can describe any point. The natural choice is a pair of perpendicular directions, **horizontal and vertical**.

> But any two linearly independent directions will do. They don't have to be perpendicular.

A **basis** is a set of vectors with two jobs.

1. **Span the space.** Every vector in the space can be represented.
2. **Avoid redundancy.** Each basis vector adds an independent direction.

A basis gives you just enough vectors to describe the entire space.

<br/>

## **Spanning sets** {#generating-set-生成集}

Before defining a basis formally, let's recall what it means for vectors to span a space.

:::info Review: the definition of span
For the full discussion, see [Section 1.6, The Span of a Set of Vectors](../01-Chapter1/05-span-of-vectors.md).
:::

### **Definition** {#定義}

A set of vectors $S = \{\mathbf{v}_1, \mathbf{v}_2, \ldots, \mathbf{v}_k\}$ is a **spanning set**, also called a **generating set**, for the subspace $V$ if

$$
V = \text{Span}\{\mathbf{v}_1, \mathbf{v}_2, \ldots, \mathbf{v}_k\}
$$

In other words, every vector in $V$ is a linear combination of vectors in $S$.

### **How many vectors do you need to span a space?** {#生成向量空間需要多少向量}

> **Theorem.** Any set of vectors that spans $\mathbb{R}^n$ has at least $n$ vectors.

The intuition is that $\mathbb{R}^n$ has $n$ independent directions. Fewer than $n$ vectors cannot reach all of them through linear combinations.

For example, two vectors in $\mathbb{R}^3$ can span at most a plane, so they cannot span all of three-dimensional space.

<br/>

## **Linear independence** {#linear-independence-線性獨立}

A basis also needs to be linearly independent.

:::info Review: linear independence
For the full discussion, see [Section 1.7, Linear Dependence and Linear Independence](../01-Chapter1/06-linear-dependence-independence.md).
:::

### **Definition** {#定義回顧}

A set of vectors $\{\mathbf{v}_1, \mathbf{v}_2, \ldots, \mathbf{v}_k\}$ is **linearly independent** if and only if

$$
c_1\mathbf{v}_1 + c_2\mathbf{v}_2 + \cdots + c_k\mathbf{v}_k = \mathbf{0} \implies c_1 = c_2 = \cdots = c_k = 0
$$

In other words, the only way to combine the vectors to get zero is to set every coefficient to zero.

### **How large can a linearly independent set be?** {#線性獨立集合最多有幾個向量}

> **Theorem.** A linearly independent set in $\mathbb{R}^n$ has at most $n$ vectors.

Think of $\mathbb{R}^n$ as having $n$ independent directions. Once you have more than $n$ vectors, at least one can be written as a linear combination of the others.

For example, any three vectors in $\mathbb{R}^2$ are linearly dependent. If the first two are independent, they span the plane, so the third is a combination of them. If the first two are already dependent, then the whole set is dependent.

<br/>

## **What makes a basis?** {#基底的定義-definition-of-basis}

### **Definition** {#定義-1}

Let $V$ be a subspace of $\mathbb{R}^n$. A set $B = \{\mathbf{v}_1, \mathbf{v}_2, \ldots, \mathbf{v}_k\}$ is a **basis** for $V$ if both of these conditions hold.

$$
\boxed{
\begin{aligned}
&\textbf{1. } B \text{ spans } V \text{: } \quad V = \text{Span}(B) \\[6pt]
&\textbf{2. } B \text{ is linearly independent}
\end{aligned}
}
$$

Together, the two conditions mean that a basis can represent every vector in the space without any redundant vectors.

### **How many vectors are in a basis?** {#基底的向量數量}

Combine the two preceding theorems to see how many vectors a basis needs.

For a basis of $\mathbb{R}^n$, the two bounds are:

- **Spanning $\mathbb{R}^n$ takes at least $n$ vectors.**
- **A linearly independent set has at most $n$ vectors.**

So every basis for $\mathbb{R}^n$ has **exactly $n$ vectors**.

More generally, **all bases for a subspace $V$ have the same number of vectors**. That number is its dimension, which we'll define shortly.

:::tip A shortcut for checking a basis
In $\mathbb{R}^n$, if $S$ has exactly $n$ vectors, it is enough to show that $S$ is linearly independent **or** that $S$ spans $\mathbb{R}^n$. Either condition proves that $S$ is a basis.

Here's why both tests work for exactly $n$ vectors.

- If the vectors are linearly independent, they span $\mathbb{R}^n$. A proper subspace has dimension less than $n$.
- If the vectors span $\mathbb{R}^n$, they are linearly independent. Otherwise you could remove a redundant vector and still span the space.
  :::

### **A basis gives unique representations** {#基底的唯一表示性}

A basis has a useful property.

> **Theorem (Unique Representation).** If $B = \{\mathbf{v}_1, \ldots, \mathbf{v}_k\}$ is a basis for the subspace $V$, then every vector $\mathbf{u}$ in $V$ has exactly one representation as a linear combination of the vectors in $B$.
>
> $$\mathbf{u} = c_1\mathbf{v}_1 + c_2\mathbf{v}_2 + \cdots + c_k\mathbf{v}_k$$
>
> The coefficients $c_1, c_2, \ldots, c_k$ are unique.

**Proof.** Suppose we have two representations of the same vector.
$$\mathbf{u} = c_1\mathbf{v}_1 + \cdots + c_k\mathbf{v}_k = d_1\mathbf{v}_1 + \cdots + d_k\mathbf{v}_k$$

Subtract one representation from the other.
$$(c_1 - d_1)\mathbf{v}_1 + \cdots + (c_k - d_k)\mathbf{v}_k = \mathbf{0}$$

Since $\{\mathbf{v}_1, \ldots, \mathbf{v}_k\}$ is linearly independent, the differences between corresponding coefficients must all be zero, so $c_i = d_i$. ∎

<br/>

## **The standard basis** {#標準基底-standard-basis}

The natural starting point in $\mathbb{R}^n$ is the **standard basis**.

$$
\mathcal{E} = \{\mathbf{e}_1, \mathbf{e}_2, \ldots, \mathbf{e}_n\}
$$

Its vectors are

$$
\mathbf{e}_1 = \begin{bmatrix} 1 \\ 0 \\ \vdots \\ 0 \end{bmatrix}, \quad
\mathbf{e}_2 = \begin{bmatrix} 0 \\ 1 \\ \vdots \\ 0 \end{bmatrix}, \quad \ldots, \quad
\mathbf{e}_n = \begin{bmatrix} 0 \\ 0 \\ \vdots \\ 1 \end{bmatrix}
$$

**Checking that this is a basis**

1. **Linear independence.** If $c_1\mathbf{e}_1 + \cdots + c_n\mathbf{e}_n = \mathbf{0}$, then $\begin{bmatrix} c_1 \\ c_2 \\ \vdots \\ c_n \end{bmatrix} = \mathbf{0}$, so $c_i = 0$ for every index.
2. **Spanning $\mathbb{R}^n$.** Every vector can be written as $\mathbf{x} = \begin{bmatrix} x_1 \\ x_2 \\ \vdots \\ x_n \end{bmatrix} = x_1\mathbf{e}_1 + x_2\mathbf{e}_2 + \cdots + x_n\mathbf{e}_n$.

With the standard basis, the coefficients are simply the components of the vector.

### **Comparing two bases** {#兩組不同基底的比較}

The figure shows two different bases for $\mathbb{R}^2$. The standard basis and the other pair both span the entire plane, but they give it different coordinate systems.

![The standard and a nonstandard basis for the plane](@site/docs/17-Linear-Algebra/04-Chapter4/assets/r2-different-bases.svg)

<br/>

## **Dimension** {#維度的定義-definition-of-dimension}

### **Definition** {#維度的定義}

Since every basis for a subspace has the same size, we can use that size to define dimension.

> **Definition (Dimension).** The **dimension** of a subspace $V$, written $\dim(V)$, is the number of vectors in any basis for $V$.

Two examples follow directly.

- $\dim(\mathbb{R}^n) = n$ because the standard basis has $n$ vectors.
- $\dim(\{\mathbf{0}\}) = 0$

:::info Why does the zero subspace have dimension zero?
The subspace $\{\mathbf{0}\}$ is a special case. A basis must be linearly independent, and $\{\mathbf{0}\}$ is a dependent set because $1 \cdot \mathbf{0} = \mathbf{0}$ uses a nonzero coefficient.

The basis for $\{\mathbf{0}\}$ is the **empty set** $\emptyset$. It has zero vectors, so $\dim(\{\mathbf{0}\}) = 0$.
:::

### **The geometry of dimension** {#維度的幾何意義}

Dimension counts the degrees of freedom, or the independent parameters you need to describe every point in the space.

| Subspace | Geometric shape | Dimension |
| :---------------------------------------------------------- | :------------- | :--: |
| $\{\mathbf{0}\}$ | A point, the origin | 0 |
| $\text{Span}\{\mathbf{v}\}$ with $\mathbf{v} \neq \mathbf{0}$ | A line through the origin | 1 |
| $\text{Span}\{\mathbf{v}_1, \mathbf{v}_2\}$ with two independent vectors | A plane through the origin | 2 |
| $\mathbb{R}^3$ | All of three-dimensional space | 3 |

The figure shows subspaces of $\mathbb{R}^3$ from dimension zero at the origin up to dimension three for the whole space. Each additional independent direction increases the dimension by one.

![Subspaces of dimensions zero through three](@site/docs/17-Linear-Algebra/04-Chapter4/assets/dimension-geometry.svg)

<br/>

## **Finding a basis for a subspace** {#求子空間基底的方法}

### **Method 1. Start with a spanning set** {#方法一從-span-中提取基底}

Suppose $V = \text{Span}\{\mathbf{v}_1, \mathbf{v}_2, \ldots, \mathbf{v}_k\}$. How do you find a basis for $V$?

Follow these steps.

1. Arrange the vectors as the columns of a matrix $A = [\mathbf{v}_1 \ \mathbf{v}_2 \ \cdots \ \mathbf{v}_k]$.
2. Reduce the matrix to RREF and identify the **pivot columns**.
3. Take the corresponding vectors from the original matrix $A$. They form a basis.

**Example.** Let $V = \text{Span}\left\{ \begin{bmatrix} 1 \\ 2 \\ 3 \end{bmatrix}, \begin{bmatrix} 2 \\ 4 \\ 6 \end{bmatrix}, \begin{bmatrix} 1 \\ 1 \\ 1 \end{bmatrix} \right\}$.

**Step 1. Arrange the vectors as columns.**

$$
A = \begin{bmatrix} 1 & 2 & 1 \\ 2 & 4 & 1 \\ 3 & 6 & 1 \end{bmatrix}
$$

**Step 2. Reduce to RREF.**

$$
\begin{bmatrix} 1 & 2 & 1 \\ 2 & 4 & 1 \\ 3 & 6 & 1 \end{bmatrix}
\xrightarrow{R_2 - 2R_1}
\begin{bmatrix} 1 & 2 & 1 \\ 0 & 0 & -1 \\ 3 & 6 & 1 \end{bmatrix}
\xrightarrow{R_3 - 3R_1}
\begin{bmatrix} 1 & 2 & 1 \\ 0 & 0 & -1 \\ 0 & 0 & -2 \end{bmatrix}
$$

$$
\xrightarrow{R_3 - 2R_2}
\begin{bmatrix} 1 & 2 & 1 \\ 0 & 0 & -1 \\ 0 & 0 & 0 \end{bmatrix}
\xrightarrow{-R_2}
\begin{bmatrix} 1 & 2 & 1 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{bmatrix}
\xrightarrow{R_1 - R_2}
\begin{bmatrix} 1 & 2 & 0 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{bmatrix}
$$

**Step 3. Identify the pivot columns.**

In the RREF $\begin{bmatrix} 1 & 2 & 0 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{bmatrix}$, the leading ones are in columns 1 and 3.

**Step 4. Take those columns from the original matrix.**

Column 2, $\begin{bmatrix} 2 \\ 4 \\ 6 \end{bmatrix}$, has no pivot. It is redundant because it is twice the first vector.

$$
\text{Basis of } V = \left\{ \begin{bmatrix} 1 \\ 2 \\ 3 \end{bmatrix}, \begin{bmatrix} 1 \\ 1 \\ 1 \end{bmatrix} \right\}, \quad \dim(V) = 2
$$

:::warning Take the columns from the original matrix
Use the columns of the original matrix $A$. Row reduction can change the column space.

The RREF tells you which column numbers to choose. The original spanning set supplies the vectors themselves.
:::

### **Method 2. Start with a system of equations** {#方法二從方程組描述求基底}

Sometimes a subspace is described by the constraints its vectors satisfy. For example,

$$
V = \left\{ \begin{bmatrix} x \\ y \\ z \end{bmatrix} \in \mathbb{R}^3 : x + 2y - z = 0 \right\}
$$

Follow these steps.

1. Express the dependent variables in terms of the free variables.
2. Write the general solution as a linear combination with the free variables as coefficients.
3. Take the vectors in that combination as a basis.

**Solution.** Rearranging $x + 2y - z = 0$ gives $x = -2y + z$.

Let $y = s, z = t$ be the free variables. Then

$$
\begin{bmatrix} x \\ y \\ z \end{bmatrix} = \begin{bmatrix} -2s + t \\ s \\ t \end{bmatrix} = s\begin{bmatrix} -2 \\ 1 \\ 0 \end{bmatrix} + t\begin{bmatrix} 1 \\ 0 \\ 1 \end{bmatrix}
$$

This gives the following basis and dimension.

$$
\text{Basis of } V = \left\{ \begin{bmatrix} -2 \\ 1 \\ 0 \end{bmatrix}, \begin{bmatrix} 1 \\ 0 \\ 1 \end{bmatrix} \right\}, \quad \dim(V) = 2
$$

:::tip How constraints affect dimension
The subspace $V$ sits in the three-dimensional space $\mathbb{R}^3$, but its equation removes one degree of freedom.

$$
\text{dimension} = \text{number of variables} - \text{number of constraints} = 3 - 1 = 2
$$

So $V$ is a **two-dimensional plane** through the origin.

If $V$ is defined by $k$ independent homogeneous linear equations in $\mathbb{R}^n$, then

$$
\dim(V) = n - k
$$

Since $V$ has dimension two, any two linearly independent vectors in $V$ form a basis for $V$.
:::

The figure shows how this works. In $\mathbb{R}^3$, the equation $x + 2y - z = 0$ restricts the subspace $V$ to a plane through the origin, reducing the dimension from three to two.

![One independent equation reduces three dimensions to two](@site/docs/17-Linear-Algebra/04-Chapter4/assets/dimension-constraint-relation.svg)

<br/>

## **Worked examples of finding a basis** {#範例找出子空間的基底}

:::info A subspace can have many bases
A nonzero real subspace can have infinitely many bases. Each basis has the same number of vectors, given by the dimension.

These two examples use the same subspace $V$, defined by $a - b + c = 0$, and find two different bases for it.

- Example 1 gives $\left\{ \begin{bmatrix} 1 \\ 1 \\ 0 \end{bmatrix}, \begin{bmatrix} -1 \\ 0 \\ 1 \end{bmatrix} \right\}$.
- Example 2 verifies that $\left\{ \begin{bmatrix} 1 \\ 2 \\ 1 \end{bmatrix}, \begin{bmatrix} 2 \\ 1 \\ -1 \end{bmatrix} \right\}$ is also a basis.

The two bases have different vectors, but each has two because $\dim(V) = 2$.
:::

### **Example 1. A subspace given by an equation** {#範例-1由方程描述的子空間}

Let $V = \left\{ \begin{bmatrix} a \\ b \\ c \end{bmatrix} \in \mathbb{R}^3 : a - b + c = 0 \right\}$. Find a basis for $V$ and determine its dimension.

**Solution**

Rearrange $a - b + c = 0$ to get $a = b - c$ and let $b = s, c = t$.

$$
\begin{bmatrix} a \\ b \\ c \end{bmatrix} = \begin{bmatrix} s - t \\ s \\ t \end{bmatrix} = s\begin{bmatrix} 1 \\ 1 \\ 0 \end{bmatrix} + t\begin{bmatrix} -1 \\ 0 \\ 1 \end{bmatrix}
$$

**Basis.** $\left\{ \begin{bmatrix} 1 \\ 1 \\ 0 \end{bmatrix}, \begin{bmatrix} -1 \\ 0 \\ 1 \end{bmatrix} \right\}$, with $\dim(V) = 2$.

### **Example 2. Checking whether a set is a basis** {#範例-2判斷向量集是否為子空間的基底}

Let $V$ be the subspace from the previous example, where $\dim(V) = 2$. Is $S = \left\{ \begin{bmatrix} 1 \\ 2 \\ 1 \end{bmatrix}, \begin{bmatrix} 2 \\ 1 \\ -1 \end{bmatrix} \right\}$ a basis for $V$?

**Solution**

**Step 1. Check that $S \subseteq V$.** Every vector must satisfy $a - b + c = 0$.

- For $\begin{bmatrix} 1 \\ 2 \\ 1 \end{bmatrix}$, we get $1 - 2 + 1 = 0$. ✓
- For $\begin{bmatrix} 2 \\ 1 \\ -1 \end{bmatrix}$, we get $2 - 1 + (-1) = 0$. ✓

**Step 2. Check the size.** The set $S$ has two vectors, which agrees with $\dim(V) = 2$.

**Step 3. Check linear independence.** Put the vectors into the columns of a matrix and row reduce.

$$
\begin{bmatrix} 1 & 2 \\ 2 & 1 \\ 1 & -1 \end{bmatrix} \xrightarrow{\text{RREF}} \begin{bmatrix} 1 & 0 \\ 0 & 1 \\ 0 & 0 \end{bmatrix}
$$

There are two pivot columns, so the vectors are linearly independent. ✓

**Conclusion.** $S$ is a basis for $V$.

<br/>
