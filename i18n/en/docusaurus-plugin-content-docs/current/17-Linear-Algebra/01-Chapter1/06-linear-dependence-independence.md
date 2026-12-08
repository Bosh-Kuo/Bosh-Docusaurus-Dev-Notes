---
title: Linear Dependence and Linear Independence
sidebar_label: "1-7 Linear Dependence and Linear Independence"
description: "How to recognize linear dependence, test it using rank and homogeneous systems, and connect linear independence to one-to-one transformations."
last_update:
  date: 2025-12-14
keywords: ["Linear Algebra", "Linear Dependence", "Linear Independence", "Rank", "Homogeneous System", "One-to-One"]
tags: [Linear Algebra]
---

:::note
These notes follow **Elementary Linear Algebra (Pearson New International Edition)**. This article covers **Section 1.7, Linear Dependence and Linear Independence**.
:::

## **What are linear dependence and independence?** {#什麼是線性相關與線性獨立}

### **The idea** {#直觀理解}

The previous article was about span. Now we can ask a different question about a set of vectors. Does it contain any **redundant** vectors?

- If one vector can be built from the others, it's redundant, and the set is **linearly dependent (L.D.)**.
- If none of the vectors can be built from the others, the set is **linearly independent (L.I.)**.

> In plain terms, every vector in an independent set has something to contribute.

### **Formal definitions** {#嚴格定義}

:::info Definition: Linear dependence (L.D.)
A set of vectors $\{\mathbf{u}_1, \mathbf{u}_2, \ldots, \mathbf{u}_k\}$ in $\mathbb{R}^n$ is **linearly dependent** if there are scalars $c_1, c_2, \ldots, c_k$, $\colorbox{yellow}{not all zero}$, such that:

$$
\boxed{c_1\mathbf{u}_1 + c_2\mathbf{u}_2 + \cdots + c_k\mathbf{u}_k = \mathbf{0}}
$$

We also say that the vectors $\mathbf{u}_1, \mathbf{u}_2, \ldots, \mathbf{u}_k$ are linearly dependent.
:::

:::info Definition: Linear independence (L.I.)
A set of vectors $\{\mathbf{u}_1, \mathbf{u}_2, \ldots, \mathbf{u}_k\}$ in $\mathbb{R}^n$ is **linearly independent** if the only choice of scalars that makes

$$
c_1\mathbf{u}_1 + c_2\mathbf{u}_2 + \cdots + c_k\mathbf{u}_k = \mathbf{0}
$$

true is $c_1 = c_2 = \cdots = c_k = 0$.

We also say that the vectors $\mathbf{u}_1, \mathbf{u}_2, \ldots, \mathbf{u}_k$ are linearly independent.
:::

:::tip Why “not all zero” matters
Suppose $c_1\mathbf{u}_1 + c_2\mathbf{u}_2 + \cdots + c_k\mathbf{u}_k = \mathbf{0}$ and at least one $c_i \neq 0$. Then we can solve for $\mathbf{u}_i$.

$$
\mathbf{u}_i = -\frac{c_1}{c_i}\mathbf{u}_1 - \cdots - \frac{c_{i-1}}{c_i}\mathbf{u}_{i-1} - \frac{c_{i+1}}{c_i}\mathbf{u}_{i+1} - \cdots - \frac{c_k}{c_i}\mathbf{u}_k
$$

The other vectors can produce $\mathbf{u}_i$, so it is redundant.
:::

<br/>

## **The geometry** {#幾何意義}

### **Linear dependence: vectors sharing a line or plane** {#線性相關向量共面或共線}

A linearly dependent set spans fewer dimensions than it has vectors.

![A vector that stays in the plane spanned by two other vectors](@site/docs/17-Linear-Algebra/01-Chapter1/assets/linear-dependence-concept.svg)

In the diagram, $\mathbf{v}$ lies in the plane spanned by $\mathbf{u}_1$ and $\mathbf{u}_2$. We can write $\mathbf{v} = c_1\mathbf{u}_1 + c_2\mathbf{u}_2$. The set $\{\mathbf{u}_1, \mathbf{u}_2, \mathbf{v}\}$ is linearly dependent, since adding $\mathbf{v}$ doesn't enlarge the span.

### **Linear independence: each vector adds a direction** {#線性獨立向量指向新方向}

Each vector in a linearly independent set contributes a new dimension.

![A third vector extending the span beyond a plane](@site/docs/17-Linear-Algebra/01-Chapter1/assets/linear-independence-concept.svg)

Here $\mathbf{u}_1$ and $\mathbf{u}_2$ span a plane, and $\mathbf{v}$ points outside it. No linear combination of the first two vectors can produce $\mathbf{v}$. The set $\{\mathbf{u}_1, \mathbf{u}_2, \mathbf{v}\}$ is linearly independent, and the three vectors span three-dimensional space.

<br/>

## **How do you test for dependence or independence?** {#如何判斷線性相關或線性獨立}

### **Set up a homogeneous system** {#方法轉換為齊次方程組}

To check whether $\mathcal{S} = \{\mathbf{u}_1, \mathbf{u}_2, \ldots, \mathbf{u}_k\}$ is linearly dependent, see whether this equation has a **nonzero solution**.

$$
c_1\mathbf{u}_1 + c_2\mathbf{u}_2 + \cdots + c_k\mathbf{u}_k = \mathbf{0}
$$

Put the vectors in the columns of $A = [\mathbf{u}_1 \; \mathbf{u}_2 \; \cdots \; \mathbf{u}_k]$. The equation then becomes:

$$
A\mathbf{x} = \mathbf{0}
$$

A system with the zero vector on its right-hand side is called **homogeneous**.

:::note What is a homogeneous system?
A **homogeneous system** has the form $A\mathbf{x} = \mathbf{0}$.

It always has at least one solution, $\mathbf{x} = \mathbf{0}$. This is the **trivial solution**. The question is whether it also has a **nontrivial solution**, meaning a nonzero one.

> See the [section on homogeneous systems](#齊次方程組-homogeneous-system) for more on their properties.
:::

:::info Test for linear dependence
Let $A = [\mathbf{u}_1 \; \mathbf{u}_2 \; \cdots \; \mathbf{u}_k]$ be an $m \times k$ matrix, with $k$ vectors of $m$ components each. When testing the columns of a matrix, count each occurrence of a vector as a separate column.

$$
\boxed{\text{The columns of } A \text{ are linearly dependent} \Leftrightarrow A\mathbf{x} = \mathbf{0} \text{ has a nonzero solution}}
$$
:::

### **Using rank to test for dependence** {#用-rank-判斷線性相關性}

:::tip How I think about the rank test
This is the test I find most intuitive.

**Dependence.** If $\colorbox{#ffcdd2}{\text{rank} < \text{number of columns}}$, the columns are **linearly dependent**. Rank counts the independent directions the vectors span. If there are fewer directions than vectors, some vectors are redundant.

**Independence.** If $\colorbox{#c8e6c9}{\text{rank} = \text{number of columns}}$, the columns are **linearly independent**. Every vector contributes a direction.
:::

![Three vectors of rank two compared with three vectors of rank three](@site/docs/17-Linear-Algebra/01-Chapter1/assets/rank-linear-dependence.svg)

On the left, three vectors span two dimensions (rank $2 < 3$), so they are dependent. On the right, three vectors span three dimensions (rank $3 = 3$), so they are independent.

:::tip Free variables and dependence
Another test I use starts with the free variables. **If there is a free variable, the columns are linearly dependent.**

- A free variable gives $A\mathbf{x} = \mathbf{0}$ infinitely many solutions.
- Infinitely many solutions means there is a nonzero one.
- A nonzero solution means the columns are linearly dependent.

With no free variables, the only solution is $\mathbf{x} = \mathbf{0}$, so the columns are linearly independent.
:::

### **Theorem 1.8: Equivalent conditions for linear independence** {#theorem-18線性獨立的等價條件}

:::info Theorem 1.8
For an $m \times n$ matrix $A$, these conditions are equivalent.

**(a)** The columns of $A$ are **linearly independent**.

**(b)** For every $\mathbf{b} \in \mathbb{R}^m$, the equation $A\mathbf{x} = \mathbf{b}$ has **at most one solution**.

**(c)** The **nullity of $A$ is zero**. The equation $A\mathbf{x} = \mathbf{0}$ has only the zero solution.

**(d)** $\colorbox{#c8e6c9}{\text{rank}(A) = n}$, the number of columns of $A$.

**(e)** The columns of the RREF of $A$ are **distinct standard vectors** in $\mathbb{R}^m$.

**(f)** The only solution of $A\mathbf{x} = \mathbf{0}$ is $\mathbf{x} = \mathbf{0}$.

**(g)** Every column of $A$ has a **pivot position**.
:::

**Proof sketch**

- **(a) ⇔ (f).** This follows from the definition of linear independence.
- **(b) ⇔ (f).** If $\mathbf{u}$ and $\mathbf{v}$ both solve $A\mathbf{x} = \mathbf{b}$, then $A(\mathbf{u} - \mathbf{v}) = \mathbf{0}$. Under (f), $\mathbf{u} - \mathbf{v} = \mathbf{0}$, so $\mathbf{u} = \mathbf{v}$. Conversely, apply (b) to $\mathbf{b} = \mathbf{0}$. The zero solution already exists, so there can be no other one.
- **(c) ⇔ (d).** Use $\text{rank}(A) + \text{nullity}(A) = n$.
- **(d) ⇔ (g).** Rank counts the pivots.
- **(e) ⇔ (g).** Every pivot column in RREF is a standard vector, and different pivots occupy different rows. Conversely, if the RREF columns are distinct standard vectors, every column has a pivot.
- **(f) ⇔ (g).** The homogeneous system has only the zero solution exactly when it has no free variables, which happens when every column has a pivot.

### **Theorem 1.9: A criterion for linear dependence** {#theorem-19線性相關的判定}

:::info Theorem 1.9
The vectors $\mathbf{u}_1, \mathbf{u}_2, \ldots, \mathbf{u}_k$ in $\mathbb{R}^n$ are **linearly dependent** if and only if:

- $\mathbf{u}_1 = \mathbf{0}$, or
- for some $i \geq 2$, $\mathbf{u}_i$ is a **linear combination** of the preceding vectors $\mathbf{u}_1, \mathbf{u}_2, \ldots, \mathbf{u}_{i-1}$.
:::

This tells you where to look for redundancy. Go through the vectors in order and see whether one can be made from those that came before it.

### **Example: Testing for linear dependence** {#範例判斷線性相關性}

Let $\mathcal{S} = \left\{\begin{bmatrix} 1 \\ 2 \\ 1 \end{bmatrix}, \begin{bmatrix} 1 \\ 0 \\ 1 \end{bmatrix}, \begin{bmatrix} 1 \\ 4 \\ 1 \end{bmatrix}, \begin{bmatrix} 1 \\ 2 \\ 3 \end{bmatrix}\right\}$. Is $\mathcal{S}$ linearly dependent or independent?

Form $A$ and solve $A\mathbf{x} = \mathbf{0}$.

$$
A = \begin{bmatrix} 1 & 1 & 1 & 1 \\ 2 & 0 & 4 & 2 \\ 1 & 1 & 1 & 3 \end{bmatrix}
$$

Reduce the augmented matrix $[A \mid \mathbf{0}]$ to RREF.

$$
\begin{bmatrix} 1 & 1 & 1 & 1 & 0 \\ 2 & 0 & 4 & 2 & 0 \\ 1 & 1 & 1 & 3 & 0 \end{bmatrix} \xrightarrow{\text{RREF}} \begin{bmatrix} 1 & 0 & 2 & 0 & 0 \\ 0 & 1 & -1 & 0 & 0 \\ 0 & 0 & 0 & 1 & 0 \end{bmatrix}
$$

- $\text{rank}(A) = 3$.
- There are $4$ vectors, one for each column.
- The rank is smaller than the number of vectors.

Since $x_3$ is a **free variable**, $A\mathbf{x} = \mathbf{0}$ has a nonzero solution. Therefore $\mathcal{S}$ is **linearly dependent**.

<br/>

## **Properties of linear dependence** {#線性相關的性質}

### **Property 1: A set containing the zero vector is dependent** {#property-1包含零向量必定-ld}

:::info Property
Any set $\mathcal{S} = \{\mathbf{0}, \mathbf{u}_1, \mathbf{u}_2, \ldots, \mathbf{u}_k\}$ containing the **zero vector** is linearly dependent.
:::

Take $c_0 = 1$ and $c_1 = c_2 = \cdots = c_k = 0$.

$$
1 \cdot \mathbf{0} + 0 \cdot \mathbf{u}_1 + 0 \cdot \mathbf{u}_2 + \cdots + 0 \cdot \mathbf{u}_k = \mathbf{0}
$$

The coefficients are not all zero, so $\mathcal{S}$ is linearly dependent.

### **Property 2: A set with one vector** {#property-2單一向量的情況}

:::info Property
For a set containing just $\mathbf{u}$:

- $\{\mathbf{u}\}$ is linearly independent if and only if $\mathbf{u} \neq \mathbf{0}$.
- $\{\mathbf{0}\}$ is linearly dependent.
:::

### **Property 3: Two vectors** {#property-3兩個向量的情況}

:::info Property
For two vectors $\mathbf{u}_1$ and $\mathbf{u}_2$:

$$
\{\mathbf{u}_1, \mathbf{u}_2\} \text{ are linearly dependent} \Leftrightarrow \mathbf{u}_1 = \mathbf{0} \text{ or } \mathbf{u}_2 \text{ is a scalar multiple of } \mathbf{u}_1
$$

In other words, the vectors are dependent if either is zero or if the two nonzero vectors are parallel.
:::

### **Property 4: More vectors than dimensions means dependence** {#property-4向量數超過維度必定-ld}

:::info Property
In $\mathbb{R}^n$, any set containing **more than $n$ vectors** is linearly dependent.
:::

There are only $n$ independent directions available in $\mathbb{R}^n$.

To see it in matrix terms, let $A$ be an $m \times k$ matrix with $k > m$. Then $\text{rank}(A) \leq m < k$. There must be a free variable, so the columns are linearly dependent.

<br/>

## **Homogeneous systems** {#齊次方程組-homogeneous-system}

### **Definition** {#定義}

:::info Definition: Homogeneous system
A linear system of the form $A\mathbf{x} = \mathbf{0}$ is **homogeneous**.
:::

### **Properties of homogeneous systems** {#齊次方程組的性質}

:::info Properties of the homogeneous system $A\mathbf{x} = \mathbf{0}$
1. **There is always a solution.** The trivial solution is $\mathbf{x} = \mathbf{0}$.
2. **A nontrivial solution implies dependence.** If $A\mathbf{x} = \mathbf{0}$ has a nonzero solution, the columns of $A$ are linearly dependent.
3. **More variables than equations guarantees a nontrivial solution.** If there are $n$ variables and $m$ equations with $n > m$, the matrix is wider than it is tall. There must be a free variable, which gives a nonzero solution.
:::

### **Example: Solving a homogeneous system** {#範例齊次方程組}

Let $A = \begin{bmatrix} 1 & -4 & 2 & -1 & 2 \\ 2 & -8 & 3 & 2 & -1 \end{bmatrix}$, a $2 \times 5$ matrix. Find the general solution of $A\mathbf{x} = \mathbf{0}$.

Reduce $[A \mid \mathbf{0}]$ to RREF.

$$
\begin{bmatrix} 1 & -4 & 0 & 7 & -8 & 0 \\ 0 & 0 & 1 & -4 & 5 & 0 \end{bmatrix}
$$

The general solution is:

$$
\begin{cases}
x_1 = 4x_2 - 7x_4 + 8x_5 \\
x_2 = \text{free} \\
x_3 = 4x_4 - 5x_5 \\
x_4 = \text{free} \\
x_5 = \text{free}
\end{cases}
$$

There are three free variables, so the solution space is three-dimensional.

<br/>

## **The connection between independence and one-to-one maps** {#補充線性獨立與-one-to-one-的關係}

A linear transformation being one-to-one is equivalent to a linear independence condition. We'll look more closely at one-to-one transformations in Chapter 2, but this connection is worth seeing now.

### **What does one-to-one mean?** {#什麼是-one-to-one單射}

:::note The idea behind one-to-one functions
A function is **one-to-one**, or **injective**, if distinct inputs give distinct outputs.

Equivalently, if $f(a) = f(b)$, then $a = b$.

- ✓ **Student → student ID.** Each student is assigned a distinct ID, so the function is one-to-one.
- ✗ **Student → birthday.** If two students share a birthday, distinct inputs give the same output.

In linear algebra, we want to know whether the transformation $T(\mathbf{x}) = A\mathbf{x}$ is one-to-one.
:::

### **When linear independence and one-to-one are equivalent** {#li-與-one-to-one-的等價關係}

Let $T: \mathbb{R}^n \to \mathbb{R}^m$ be the linear transformation $T(\mathbf{x}) = A\mathbf{x}$ defined by an $m \times n$ matrix $A$.

:::info Theorem: Linear independence and injectivity

$$
\boxed{A \text{ has linearly independent columns} \Leftrightarrow T(\mathbf{x}) = A\mathbf{x} \text{ is one-to-one}}
$$
:::

![An injective transformation compared with one that maps distinct inputs to the same output](@site/docs/17-Linear-Algebra/01-Chapter1/assets/one-to-one-linear-independence.svg)

- **Left (independent columns).** Distinct inputs $\mathbf{x}$ map to distinct outputs $\mathbf{b}$. The transformation is one-to-one.
- **Right (dependent columns).** Different inputs can map to the same output. The transformation fails the one-to-one test.

### **Why are they equivalent?** {#為什麼這兩者等價}

Here's what each condition asks us to check.

| Perspective | Condition |
| :---: | :--- |
| **Linear independence** | The columns of $A$ are independent exactly when $A\mathbf{x} = \mathbf{0}$ has only the zero solution. |
| **One-to-one** | $T$ is one-to-one exactly when $T(\mathbf{x}_1) = T(\mathbf{x}_2) \Rightarrow \mathbf{x}_1 = \mathbf{x}_2$. |

Suppose $T(\mathbf{x}_1) = T(\mathbf{x}_2)$, so $A\mathbf{x}_1 = A\mathbf{x}_2$. Subtract the two sides.

$$
A\mathbf{x}_1 - A\mathbf{x}_2 = \mathbf{0} \quad \Rightarrow \quad A(\mathbf{x}_1 - \mathbf{x}_2) = \mathbf{0}
$$

Let $\mathbf{d} = \mathbf{x}_1 - \mathbf{x}_2$. Then $A\mathbf{d} = \mathbf{0}$.

- **If the columns are independent**, the only solution is $\mathbf{d} = \mathbf{0}$. Thus $\mathbf{x}_1 = \mathbf{x}_2$. Different inputs must give different outputs.
- **If the columns are dependent**, there is a nonzero $\mathbf{d}$ with $A\mathbf{d} = \mathbf{0}$. For any $\mathbf{x}_1$, take $\mathbf{x}_2 = \mathbf{x}_1 + \mathbf{d}$. The inputs are different, but $T(\mathbf{x}_1) = T(\mathbf{x}_2)$.

:::tip How I remember the connection
With linearly independent columns, there are no redundant directions. In particular, there is no nonzero direction you can add to an input and still get the same output.

Each output comes from **at most one** input. That's injectivity.
:::

<br/>

## **Putting rank, span, and independence together** {#rankspanli-的綜合比較}

Let $A = [\mathbf{a}_1 \; \mathbf{a}_2 \; \cdots \; \mathbf{a}_n]$ be an $m \times n$ matrix and let $\mathcal{S} = \{\mathbf{a}_1, \mathbf{a}_2, \ldots, \mathbf{a}_n\}$.

:::info Summary table

| Condition | Solutions of $A\mathbf{x} = \mathbf{b}$ | Columns of $A$ | RREF |
| :---: | :--- | :--- | :--- |
| $\text{rank}(A) = m$ | At least one solution for every $\mathbf{b}$ | $\text{Span}(\mathcal{S}) = \mathbb{R}^m$ | A pivot in every row |
| $\text{rank}(A) = n$ | At most one solution for every $\mathbf{b}$ | The columns are independent | A pivot in every column |
| $\text{rank}(A) = m = n$ | Exactly one solution for every $\mathbf{b}$ | The columns are independent and span $\mathbb{R}^m$ | $R = I_n$ |

:::

<details>
<summary>**Why does rank = m guarantee a solution for every right-hand side?**</summary>

**What the RREF tells us**

Rank counts pivots. If that count is $m$, the number of rows, every row has a pivot.

**Why the span fills $\mathbb{R}^m$**

- With a pivot in every coefficient row, $[A \mid \mathbf{b}]$ can't reduce to a matrix with a contradictory row $[0 \; 0 \; \cdots \; 0 \mid c]$ and $c \neq 0$.
- The system is consistent for every $\mathbf{b} \in \mathbb{R}^m$.
- In other words, every $\mathbf{b}$ can be expressed as a linear combination of the columns. They span all of $\mathbb{R}^m$.

---

**Example: $m < n$ (a wide matrix)**

Take the $2 \times 3$ matrix $A = \begin{bmatrix} 1 & 0 & 2 \\ 0 & 1 & 3 \end{bmatrix}$.

- $\text{rank}(A) = 2 = m$.
- The matrix is already in RREF, $\begin{bmatrix} 1 & 0 & 2 \\ 0 & 1 & 3 \end{bmatrix}$, with a pivot in every row.
- The columns span $\mathbb{R}^2$, so the system has a solution for every $\mathbf{b} \in \mathbb{R}^2$.
- But $x_3$ is free, so the solution isn't unique.

</details>

<details>
<summary>**Why does rank = n give independence and at most one solution?**</summary>

**What the RREF tells us**

Rank counts pivots. If that count is $n$, the number of columns, every column has a pivot.

**Why the columns are independent**

- A pivot in every column means there are no free variables.
- With no free variables, $A\mathbf{x} = \mathbf{0}$ has only the zero solution.
- That is the definition of linear independence.

**Why a solution is unique when it exists**

The absence of free variables gives at most one solution. This is the same connection we saw between independent columns and a one-to-one transformation.

---

**Example: $m > n$ (a tall matrix)**

Take the $3 \times 2$ matrix $A = \begin{bmatrix} 1 & 0 \\ 0 & 1 \\ 0 & 0 \end{bmatrix}$.

- $\text{rank}(A) = 2 = n$.
- Its RREF, $\begin{bmatrix} 1 & 0 \\ 0 & 1 \\ 0 & 0 \end{bmatrix}$, has a pivot in every column.
- The columns are independent, and $A\mathbf{x} = \mathbf{0}$ has only the zero solution.
- Any solution is unique, though some right-hand sides $\mathbf{b}$ give no solution.

</details>

<details>
<summary>**Why does rank = m = n give exactly one solution?**</summary>

**What the RREF tells us**

The matrix is square, with a pivot in every row and column. The only possible RREF is $R = I_n$, the identity matrix.

**Combine the previous two results**

- Rank $m$ gives **at least one solution** for every right-hand side.
- Rank $n$ gives **at most one solution** for every right-hand side.
- Together they give **exactly one solution**.

---

**Example: A square matrix of full rank**

Take the $2 \times 2$ matrix $A = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}$.

- $\text{rank}(A) = 2 = m = n$.
- Its RREF is $\begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix} = I_2$.
- For every $\mathbf{b} \in \mathbb{R}^2$, the equation $A\mathbf{x} = \mathbf{b}$ has exactly one solution.
- For example, $\mathbf{b} = \begin{bmatrix} 5 \\ 11 \end{bmatrix}$ gives $\mathbf{x} = \begin{bmatrix} 1 \\ 2 \end{bmatrix}$.

</details>
