---
title: The Span of a Set of Vectors
sidebar_label: "1-6 The Span of a Set of Vectors"
description: "What the span of a set of vectors looks like, how to test membership, and how spanning sets and rank are related."
last_update:
  date: 2025-12-14
keywords: ["Linear Algebra", "Span", "Generating Set", "Linear Combination", "Vector Space"]
tags: [Linear Algebra]
---

:::note
These notes follow **Elementary Linear Algebra (Pearson New International Edition)**. This article covers **Section 1.6, The Span of a Set of Vectors**.
:::

## **What is a span?** {#什麼是-span}

![Animation of the span of a set of vectors](@site/docs/17-Linear-Algebra/01-Chapter1/assets/span-concept-animation.svg)

### **The idea** {#直觀理解}

Take a set of vectors. Scale them however you like and add the results. The **span** is the set of every vector you can make this way.

It tells you how much of the space those vectors can reach.

### **Formal definition** {#嚴格定義}

:::info Definition: Span
For a nonempty set $\mathcal{S} = \{\mathbf{u}_1, \mathbf{u}_2, \ldots, \mathbf{u}_k\}$ in $\mathbb{R}^n$, the **span** of $\mathcal{S}$ is the set of all **linear combinations** of $\mathbf{u}_1, \mathbf{u}_2, \ldots, \mathbf{u}_k$.

$$
\boxed{\text{Span } \mathcal{S} = \{c_1\mathbf{u}_1 + c_2\mathbf{u}_2 + \cdots + c_k\mathbf{u}_k : c_1, c_2, \ldots, c_k \in \mathbb{R}\}}
$$

We can also write it as $\text{Span}\{\mathbf{u}_1, \mathbf{u}_2, \ldots, \mathbf{u}_k\}$.
:::

Think of the span as the collection of everything you can build out of the given vectors.

:::tip Span as a noun and a verb
Both uses are common.

- **Noun.** The **span** of $\mathcal{S}$ is the set of all linear combinations of its vectors.
- **Verb.** If $\mathbf{u}_1$ and $\mathbf{u}_2$ **span** a plane, their linear combinations fill that plane.

To say the vectors span a space is to say they **generate** it.
:::

<br/>

## **What a span looks like** {#span-的幾何意義}

### **One nonzero vector spans a line** {#單一向量的-span直線}

Suppose $\mathcal{S}$ consists of a single vector $\mathbf{u}$ and that vector is nonzero.

$$
\text{Span}\{\mathbf{u}\} = \{c\mathbf{u} : c \in \mathbb{R}\}
$$

This is the set of all scalar multiples of $\mathbf{u}$. Geometrically, it's a **line through the origin** in the direction of $\mathbf{u}$.

![The line spanned by one nonzero vector](@site/docs/17-Linear-Algebra/01-Chapter1/assets/span-single-vector-line.svg)

As $c$ ranges over $\mathbb{R}$, the vectors $c\mathbf{u}$ trace the line. Both $0.5\mathbf{u}$ and $-0.5\mathbf{u}$ lie on it.

### **Two nonparallel vectors span a plane** {#兩個非平行向量的-span平面}

Suppose $\mathcal{S}$ consists of two nonzero, **nonparallel** vectors $\mathbf{u}_1$ and $\mathbf{u}_2$.

$$
\text{Span}\{\mathbf{u}_1, \mathbf{u}_2\} = \{c_1\mathbf{u}_1 + c_2\mathbf{u}_2 : c_1, c_2 \in \mathbb{R}\}
$$

Their span is a **plane through the origin**.

![The plane spanned by two nonparallel vectors](@site/docs/17-Linear-Algebra/01-Chapter1/assets/span-two-vectors-plane.svg)

Every vector $\mathbf{v}$ in the plane can be written as $\mathbf{v} = c_1\mathbf{u}_1 + c_2\mathbf{u}_2$.

### **Three noncoplanar vectors span all of R³** {#三個非共面向量的-span整個-r}

If three vectors in $\mathbb{R}^3$ are **not coplanar**, none of them can be written as a linear combination of the other two. Their span is all of $\mathbb{R}^3$.

The **standard basis vectors** are a familiar example.

$$
\mathbf{e}_1 = \begin{bmatrix} 1 \\ 0 \\ 0 \end{bmatrix}, \quad \mathbf{e}_2 = \begin{bmatrix} 0 \\ 1 \\ 0 \end{bmatrix}, \quad \mathbf{e}_3 = \begin{bmatrix} 0 \\ 0 \\ 1 \end{bmatrix}
$$

They span all of three-dimensional space.

$$
\text{Span}\{\mathbf{e}_1, \mathbf{e}_2, \mathbf{e}_3\} = \mathbb{R}^3
$$

Any vector $\begin{bmatrix} a \\ b \\ c \end{bmatrix}$ equals $a\mathbf{e}_1 + b\mathbf{e}_2 + c\mathbf{e}_3$.

![The three standard basis vectors span R³](@site/docs/17-Linear-Algebra/01-Chapter1/assets/span-r3-three-vectors.svg)

### **Parallel vectors still span just a line** {#平行向量的-span仍是直線}

If two vectors are **parallel** and at least one is nonzero, their span is still a line. If both are zero, their span contains only the zero vector.

**Example**. Let $\mathcal{S}_1 = \left\{\begin{bmatrix} 1 \\ -1 \end{bmatrix}\right\}$ and $\mathcal{S}_2 = \left\{\begin{bmatrix} 1 \\ -1 \end{bmatrix}, \begin{bmatrix} -2 \\ 2 \end{bmatrix}\right\}$.

Since $\begin{bmatrix} -2 \\ 2 \end{bmatrix} = -2 \begin{bmatrix} 1 \\ -1 \end{bmatrix}$:

$$
\text{Span } \mathcal{S}_1 = \text{Span } \mathcal{S}_2 = \text{a line}
$$

![Two parallel vectors span the same line as one of them](@site/docs/17-Linear-Algebra/01-Chapter1/assets/span-parallel-vectors.svg)

Adding the second vector doesn't get you any farther. It's **redundant**.

<br/>

## **Basic properties of spans** {#span-的基本性質}

:::info Properties of spans
1. $\text{Span}\{\mathbf{0}\} = \{\mathbf{0}\}$. The span of the zero vector contains only the zero vector.
2. $\text{Span}\{\mathbf{u}\}$ is the set of all scalar multiples of $\mathbf{u}$.
3. If $\mathcal{S}$ contains at least one **nonzero vector**, then $\text{Span } \mathcal{S}$ contains **infinitely many** vectors.
:::

### **Representing a span with a matrix** {#span-的矩陣表示}

Let $A = [\mathbf{u}_1 \; \mathbf{u}_2 \; \cdots \; \mathbf{u}_k]$ be the $n \times k$ matrix whose columns are the vectors in $\mathcal{S}$.

$$
\boxed{\text{Span } \mathcal{S} = \{A\mathbf{v} : \mathbf{v} \in \mathbb{R}^k\}}
$$

This connects spans to matrix multiplication. We'll return to this connection when we study column space.

<br/>

## **How do you check whether a vector is in a span?** {#如何判斷向量是否在-span-內}

### **The question** {#核心問題}

Given $\mathcal{S} = \{\mathbf{u}_1, \mathbf{u}_2, \mathbf{u}_3\}$ and a vector $\mathbf{v}$, how do you tell whether $\mathbf{v} \in \text{Span } \mathcal{S}$?

### **Turn it into a linear system** {#方法轉換為線性方程組}

:::tip Testing membership in a span
Ask whether you can make $\mathbf{v}$ from a **linear combination** of the vectors in $\mathcal{S}$.

In other words, are there scalars $c_1, c_2, \ldots, c_k$ such that:

$$
c_1\mathbf{u}_1 + c_2\mathbf{u}_2 + \cdots + c_k\mathbf{u}_k = \mathbf{v}
$$

Write this as a matrix equation.

$$
\boxed{A\mathbf{x} = \mathbf{v}}
$$

Here $A = [\mathbf{u}_1 \; \mathbf{u}_2 \; \cdots \; \mathbf{u}_k]$.

So $\mathbf{v} \in \text{Span } \mathcal{S}$ exactly when $A\mathbf{x} = \mathbf{v}$ is **consistent**.
:::

![A target vector inside a span and another outside it](@site/docs/17-Linear-Algebra/01-Chapter1/assets/span-check-membership.svg)

In the diagram, $\mathbf{v}$ lies in the plane spanned by $\{\mathbf{u}_1, \mathbf{u}_2, \mathbf{u}_3\}$, so $\mathbf{v} \in \text{Span}(\mathcal{S})$. The vector $\mathbf{w}$ lies outside the plane, so $\mathbf{w} \notin \text{Span}(\mathcal{S})$.

### **Example** {#範例}

Let $\mathcal{S} = \left\{\begin{bmatrix} 1 \\ 2 \\ 1 \\ 1 \end{bmatrix}, \begin{bmatrix} -1 \\ 1 \\ -2 \\ 1 \end{bmatrix}, \begin{bmatrix} 1 \\ 8 \\ -1 \\ 5 \end{bmatrix}\right\}$, $\mathbf{v} = \begin{bmatrix} 3 \\ 0 \\ 5 \\ -1 \end{bmatrix}$, and $\mathbf{w} = \begin{bmatrix} 2 \\ 1 \\ 3 \\ -1 \end{bmatrix}$.

Are $\mathbf{v}$ and $\mathbf{w}$ in $\text{Span } \mathcal{S}$?

Form $A = \begin{bmatrix} 1 & -1 & 1 \\ 2 & 1 & 8 \\ 1 & -2 & -1 \\ 1 & 1 & 5 \end{bmatrix}$ and solve $A\mathbf{x} = \mathbf{v}$ and $A\mathbf{x} = \mathbf{w}$ separately.

**For $\mathbf{v}$**, the RREF of $[A \mid \mathbf{v}]$ is:

$$
\begin{bmatrix} 1 & 0 & 3 & 1 \\ 0 & 1 & 2 & -2 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \end{bmatrix}
$$

There's no contradictory row, so the system has a solution and $\mathbf{v} \in \text{Span } \mathcal{S}$.

**For $\mathbf{w}$**, the RREF of $[A \mid \mathbf{w}]$ is:

$$
\begin{bmatrix} 1 & 0 & 3 & 0 \\ 0 & 1 & 2 & 0 \\ 0 & 0 & 0 & 1 \\ 0 & 0 & 0 & 0 \end{bmatrix}
$$

The third row, $[0 \; 0 \; 0 \mid 1]$, is a contradiction. The system has no solution, so $\mathbf{w} \notin \text{Span } \mathcal{S}$.

<br/>

## **Generating sets** {#生成集合-generating-set}

### **Definition** {#定義}

:::info Definition: Generating set
Let $\mathcal{S}, \mathcal{V} \subseteq \mathbb{R}^n$. If $\text{Span } \mathcal{S} = \mathcal{V}$, we say that:

- $\mathcal{S}$ is a **generating set** for $\mathcal{V}$, or
- $\mathcal{S}$ **generates** $\mathcal{V}$.
:::

In other words, linear combinations of vectors in $\mathcal{S}$ can produce every vector in $\mathcal{V}$.

![A set of vectors whose linear combinations fill the target space](@site/docs/17-Linear-Algebra/01-Chapter1/assets/generating-set-concept.svg)

:::tip How I keep the two terms straight
Here's how I keep them straight. Taking the **span** is something you do to a set of vectors to find out what space it fills. A **generating set** is what you call that set when its span matches the space you're after.

So $\mathcal{S}$ generates $\mathcal{V}$ exactly when $\text{Span } \mathcal{S} = \mathcal{V}$.
:::

### **Example: Does a set generate R³?** {#範例判斷是否為-r-的生成集合}

Does $\mathcal{S} = \left\{\begin{bmatrix} 1 \\ 0 \\ 0 \end{bmatrix}, \begin{bmatrix} 1 \\ 1 \\ 0 \end{bmatrix}, \begin{bmatrix} 1 \\ 1 \\ 1 \end{bmatrix}, \begin{bmatrix} 1 \\ -2 \\ 1 \end{bmatrix}\right\}$ generate $\mathbb{R}^3$?

This comes down to whether $A\mathbf{x} = \mathbf{v}$ has a solution for **every** $\mathbf{v} \in \mathbb{R}^3$.

Set $A = \begin{bmatrix} 1 & 1 & 1 & 1 \\ 0 & 1 & 1 & -2 \\ 0 & 0 & 1 & 1 \end{bmatrix}$ and start by reducing the coefficient matrix $A$ to RREF.

$$
R = \begin{bmatrix} 1 & 0 & 0 & 3 \\ 0 & 1 & 0 & -3 \\ 0 & 0 & 1 & 1 \end{bmatrix}
$$

The rank is $3$, which equals the number of rows. Every row already has a pivot, so for any $\mathbf{v}$, the augmented matrix $[R \mid \mathbf{c}]$ cannot have a row whose only nonzero entry is in $\mathbf{c}$. The system is always consistent.

Therefore $\text{Span } \mathcal{S} = \mathbb{R}^3$, and $\mathcal{S}$ generates $\mathbb{R}^3$.

<br/>

## **How span and rank are related** {#span-與-rank-的關係}

### **Theorem 1.6: Equivalent conditions involving span and rank** {#theorem-16span-與-rank-的等價條件}

:::info Theorem 1.6
For an $m \times n$ matrix $A$, the following conditions are equivalent.

**(a)** The columns of $A$ span $\mathbb{R}^m$.

**(b)** For every $\mathbf{b} \in \mathbb{R}^m$, the equation $A\mathbf{x} = \mathbf{b}$ has at least one solution.

**(c)** $\boxed{\text{rank}(A) = m}$, the number of rows in $A$.

**(d)** The RREF of $A$ has no zero rows.

**(e)** $A$ has a pivot position in every row.
:::

:::tip How I think about span and rank
The **span** is the space a set of vectors fills. The **rank** measures the dimension of that space for the columns of a matrix.

The space spanned by the columns of $A$ is its **column space**, and its dimension is $\text{rank}(A)$.

- If $\text{rank}(A) = m$, the column space is $\mathbb{R}^m$. The columns generate the entire space.
- If $\text{rank}(A) < m$, the column space is a proper subset of $\mathbb{R}^m$. Some vectors can't be reached by a linear combination of the columns.
:::

### **Proof sketch for Theorem 1.6** {#theorem-16-的證明思路}

- **(a) ⇔ (b).** By definition, $\mathbf{b} \in \text{Span}(\text{columns of } A)$ exactly when $A\mathbf{x} = \mathbf{b}$ has a solution.
- **(c) ⇔ (d).** This follows from the definition of rank.
- **(b) ⇒ (c).** Suppose (b) holds and $\text{rank}(A) < m$. The RREF has a zero last row. Because row operations are reversible, we can choose $\mathbf{b}$ so the same row operations turn it into $\mathbf{e}_m$, the $m$th standard basis vector. The last augmented row then says $0=1$, contradicting (b).
- **(c) ⇒ (b).** If $\text{rank}(A) = m$, the RREF has no zero rows. The augmented matrix cannot produce a contradictory row $[0 \; 0 \; \cdots \; 0 \mid d]$.
- **(d) ⇔ (e).** This follows from the definition of a pivot position.

<br/>

## **Redundant vectors and span** {#冗餘向量與-span}

### **What makes a vector redundant?** {#什麼是冗餘向量}

![Animation showing that a redundant vector leaves the span unchanged](@site/docs/17-Linear-Algebra/01-Chapter1/assets/redundant-vectors-animation.svg)

A vector is **redundant** if you can build it from a linear combination of the other vectors in the set. Removing it leaves the span unchanged.

### **Theorem 1.7: A test for redundancy** {#theorem-17冗餘向量的判定}

:::info Theorem 1.7
Let $\mathcal{S} = \{\mathbf{u}_1, \mathbf{u}_2, \ldots, \mathbf{u}_k\}$ be a set of vectors in $\mathbb{R}^n$, and let $\mathbf{v}$ be another vector in $\mathbb{R}^n$. Then:

$$
\text{Span}\{\mathbf{u}_1, \mathbf{u}_2, \ldots, \mathbf{u}_k, \mathbf{v}\} = \text{Span}\{\mathbf{u}_1, \mathbf{u}_2, \ldots, \mathbf{u}_k\}
$$

This holds **if and only if** $\mathbf{v} \in \text{Span } \mathcal{S}$, meaning that $\mathbf{v}$ is a linear combination of the other vectors.
:::

A redundant vector leaves the span unchanged. A vector pointing outside the current span expands it.

**Proof sketch**

- **If $\mathbf{v} \in \text{Span } \mathcal{S}$**, then $\mathbf{v} = a_1\mathbf{u}_1 + \cdots + a_k\mathbf{u}_k$. In any linear combination from $\mathcal{S} \cup \{\mathbf{v}\}$, substitute that expression for $\mathbf{v}$. The result uses only vectors from $\mathcal{S}$, so the span stays the same.
- **If $\mathbf{v} \notin \text{Span } \mathcal{S}$**, then $\mathbf{v}$ belongs to $\text{Span}(\mathcal{S} \cup \{\mathbf{v}\})$ but lies outside $\text{Span } \mathcal{S}$. The spans differ.

:::tip What this theorem lets us do
You can **remove a redundant vector without changing the span**.

This is how we pare down a finite generating set to a **basis**. Keep removing redundant vectors until every one left is necessary.
:::
