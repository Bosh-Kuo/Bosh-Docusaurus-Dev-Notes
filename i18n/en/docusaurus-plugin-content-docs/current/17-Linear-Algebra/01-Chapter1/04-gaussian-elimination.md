---
title: Gaussian Elimination
sidebar_label: "1-4 Gaussian Elimination"
description: "A walkthrough of Gaussian elimination, rank and nullity, how to classify solutions, and the set-theoretic relationship between R² and R³."
last_update:
  date: 2025-12-14
keywords: ["Linear Algebra", "Gaussian Elimination", "Rank", "Nullity", "Pivot", "Pivot Column", "Consistency"]
tags: [Linear Algebra]
---

:::note
These notes follow **Elementary Linear Algebra (Pearson New International Edition)**. This article covers **Section 1.4, Gaussian Elimination**.
:::

## **Gaussian elimination** {#高斯消去法-gaussian-elimination}

### **What is Gaussian elimination?** {#什麼是高斯消去法}

**Gaussian elimination** uses elementary row operations to put a matrix into **row echelon form (REF)**. A backward pass then produces **reduced row echelon form (RREF)**. The full process, including the backward pass, is also called **Gauss–Jordan elimination**.

In the previous article, we defined REF and RREF. Now we need a reliable way to get there. The steps below give us a procedure we can apply to any matrix.

### **The algorithm at a glance** {#演算法概覽}

The process has two passes.

| Pass | Name | Goal | Steps |
| :---: | :---: | :--- | :---: |
| **Forward pass** | Forward elimination | Reduce the matrix to **REF** | Steps 1–4 |
| **Backward pass** | Backward elimination | Reduce REF to **RREF** | Steps 5–6 |

![From the original augmented matrix to REF, then to RREF](@site/docs/17-Linear-Algebra/01-Chapter1/assets/gaussian-elimination-flow.svg)

<br/>

## **Forward pass (steps 1–4)** {#forward-pass前向消去-step-1-4}

### **Step 1: Find a pivot column and pivot position** {#step-1找出-pivot-column-與-pivot-position}

Scan from the left until you find the first column that isn't all zero. This is the **pivot column** for the current step.

Its first-row position is the **pivot position**.

$$
[A \mid \mathbf{b}] = \left[\begin{array}{cccccc|c} 0 & \fcolorbox{orange}{lightyellow}{0} & 2 & -4 & -5 & 2 & 5 \\ 0 & \fcolorbox{orange}{lightyellow}{1} & -1 & 1 & 3 & 1 & -1 \\ 0 & \fcolorbox{orange}{lightyellow}{6} & 0 & -6 & 5 & 16 & 7 \end{array}\right]
$$

The first column is all zero, so column two is the pivot column and $(1, 2)$ is the pivot position.

### **Step 2: Swap rows if needed** {#step-2row-interchange列交換}

If the entry at the pivot position is $0$, find a nonzero entry in the same column and swap its row with the first row. The entry at the pivot position is now nonzero.

$$
\left[\begin{array}{cccccc|c} 0 & \fcolorbox{red}{mistyrose}{0} & 2 & -4 & -5 & 2 & 5 \\ 0 & \fcolorbox{red}{mistyrose}{1} & -1 & 1 & 3 & 1 & -1 \\ 0 & 6 & 0 & -6 & 5 & 16 & 7 \end{array}\right] \xrightarrow{R_1 \leftrightarrow R_2} \left[\begin{array}{cccccc|c} 0 & \fcolorbox{orange}{lightyellow}{1} & -1 & 1 & 3 & 1 & -1 \\ 0 & \fcolorbox{orange}{lightyellow}{0} & 2 & -4 & -5 & 2 & 5 \\ 0 & 6 & 0 & -6 & 5 & 16 & 7 \end{array}\right]
$$

### **Step 3: Eliminate entries below the pivot** {#step-3消去-pivot-下方的元素}

Add a suitable multiple of the pivot row to each row below it. This makes every entry below the pivot in that column equal to $0$.

$$
\left[\begin{array}{cccccc|c} 0 & \fcolorbox{blue}{lightcyan}{1} & -1 & 1 & 3 & 1 & -1 \\ 0 & 0 & 2 & -4 & -5 & 2 & 5 \\ 0 & \fcolorbox{red}{mistyrose}{6} & 0 & -6 & 5 & 16 & 7 \end{array}\right] \xrightarrow{R_3 - 6R_1} \left[\begin{array}{cccccc|c} 0 & \fcolorbox{blue}{lightcyan}{1} & -1 & 1 & 3 & 1 & -1 \\ 0 & 0 & 2 & -4 & -5 & 2 & 5 \\ 0 & \fcolorbox{orange}{lightyellow}{0} & 6 & -12 & -13 & 10 & 13 \end{array}\right]
$$

### **Step 4: Repeat on the remaining submatrix** {#step-4遞迴處理子矩陣}

Move down and to the right of the current pivot. Repeat steps 1–4 on the **submatrix** formed by the rows below and the columns to its right. The forward pass ends when that submatrix is all zero or has no rows or columns left.

$$
\left[\begin{array}{cccccc|c} 0 & \boxed{1} & -1 & 1 & 3 & 1 & -1 \\ \hline 0 & 0 & \fcolorbox{orange}{lightyellow}{2} & -4 & -5 & 2 & 5 \\ 0 & 0 & 6 & -12 & -13 & 10 & 13 \end{array}\right]
$$

Continue until the matrix is in **REF**.

$$
\left[\begin{array}{cccccc|c} 0 & \boxed{1} & -1 & 1 & 3 & 1 & -1 \\ 0 & 0 & \boxed{2} & -4 & -5 & 2 & 5 \\ 0 & 0 & 0 & 0 & \boxed{2} & 4 & -2 \end{array}\right] \quad \text{(REF)}
$$

<br/>

## **Backward pass (steps 5–6)** {#backward-pass後向消去-step-5-6}

### **Step 5: Normalize the pivot and eliminate entries above it** {#step-5正規化並消去-pivot-上方的元素}

Start at the last pivot, in the bottommost nonzero row.

1. If the leading entry isn't $1$, scale the row to make it $1$.
2. Add suitable multiples of that row to the rows above it to make all entries above the pivot equal to $0$.

$$
\left[\begin{array}{cccccc|c} 0 & 1 & -1 & 1 & \fcolorbox{red}{mistyrose}{3} & 1 & -1 \\ 0 & 0 & 2 & -4 & \fcolorbox{red}{mistyrose}{-5} & 2 & 5 \\ 0 & 0 & 0 & 0 & \fcolorbox{red}{mistyrose}{2} & 4 & -2 \end{array}\right] \xrightarrow{\frac{1}{2}R_3} \left[\begin{array}{cccccc|c} 0 & 1 & -1 & 1 & \fcolorbox{orange}{lightyellow}{3} & 1 & -1 \\ 0 & 0 & 2 & -4 & \fcolorbox{orange}{lightyellow}{-5} & 2 & 5 \\ 0 & 0 & 0 & 0 & \fcolorbox{orange}{lightyellow}{1} & 2 & -1 \end{array}\right]
$$

$$
\xrightarrow{R_1 - 3R_3, \; R_2 + 5R_3} \left[\begin{array}{cccccc|c} 0 & 1 & -1 & 1 & \fcolorbox{orange}{lightyellow}{0} & -5 & 2 \\ 0 & 0 & 2 & -4 & \fcolorbox{orange}{lightyellow}{0} & 12 & 0 \\ 0 & 0 & 0 & 0 & \fcolorbox{blue}{lightcyan}{1} & 2 & -1 \end{array}\right]
$$

### **Step 6: Move to the previous pivot** {#step-6繼續處理上一個-pivot}

Repeat step 5 at each preceding pivot until you've processed the first row.

$$
\xrightarrow{\frac{1}{2}R_2} \left[\begin{array}{cccccc|c} 0 & 1 & \fcolorbox{red}{mistyrose}{-1} & 1 & 0 & -5 & 2 \\ 0 & 0 & \fcolorbox{orange}{lightyellow}{1} & -2 & 0 & 6 & 0 \\ 0 & 0 & 0 & 0 & 1 & 2 & -1 \end{array}\right] \xrightarrow{R_1 + R_2} \left[\begin{array}{cccccc|c} 0 & \fcolorbox{blue}{lightcyan}{1} & \fcolorbox{orange}{lightyellow}{0} & -1 & 0 & 1 & 2 \\ 0 & 0 & \fcolorbox{blue}{lightcyan}{1} & -2 & 0 & 6 & 0 \\ 0 & 0 & 0 & 0 & \fcolorbox{blue}{lightcyan}{1} & 2 & -1 \end{array}\right]
$$

The resulting matrix is in **RREF**.

<br/>

## **Pivot terminology** {#pivot-相關術語}

These terms describe different parts of the same structure.

| Term | Definition |
| :---: | :--- |
| **Pivot position** | The position of a leading entry in RREF |
| **Pivot** | The entry at a pivot position, which is always $1$ in RREF |
| **Pivot column** | A column containing a pivot position |

$$
\left[\begin{array}{ccccc|c} \fcolorbox{blue}{lightcyan}{1} & 2 & 0 & 0 & -1 & -5 \\ 0 & 0 & \fcolorbox{blue}{lightcyan}{1} & 0 & 0 & -3 \\ 0 & 0 & 0 & \fcolorbox{blue}{lightcyan}{1} & 1 & 2 \\ 0 & 0 & 0 & 0 & 0 & 0 \end{array}\right]
$$

In this RREF:

- The **pivot positions** are $(1,1)$, $(2,3)$, and $(3,4)$.
- The **pivots** are the three $1$s highlighted in blue.
- The **pivot columns** are columns $1$, $3$, and $4$.

:::tip What an all-zero column means
What if a coefficient column in RREF is **all zero**?

Here's how I read it: that column corresponds to a **free variable**. There's no pivot there, so no row directly determines the variable's value. If the system is consistent, you can choose its value freely.

An all-zero column always has no pivot. A nonpivot column can still contain nonzero entries. Either way, the corresponding variable is free.
:::

<br/>

## **Rank and nullity** {#秩-rank-與零度-nullity}

### **Definition of rank** {#rank-的定義}

:::info Definition: Rank
The **rank** of an $m \times n$ matrix $A$, written $\text{rank}(A)$, is the number of **nonzero rows** in its RREF.

Equivalently, rank is the number of **pivot columns**.
:::

### **Definition of nullity** {#nullity-的定義}

:::info Definition: Nullity
The **nullity** of an $m \times n$ matrix $A$ is:

$$
\text{nullity}(A) = n - \text{rank}(A)
$$

It counts the **nonpivot columns**.
:::

### **Example** {#範例}

Consider the augmented matrix $[A \mid \mathbf{b}]$ and its RREF $[R \mid \mathbf{c}]$.

$$
[A \mid \mathbf{b}] = \left[\begin{array}{ccccc|c} 1 & 2 & -1 & 2 & 1 & 2 \\ -1 & -2 & 1 & 2 & 3 & 6 \\ 2 & 4 & -3 & 2 & 0 & 3 \\ -3 & -6 & 2 & 0 & 3 & 9 \end{array}\right] \xrightarrow{\text{RREF}} \left[\begin{array}{ccccc|c} \fcolorbox{blue}{lightcyan}{1} & 2 & 0 & 0 & -1 & -5 \\ 0 & 0 & \fcolorbox{blue}{lightcyan}{1} & 0 & 0 & -3 \\ 0 & 0 & 0 & \fcolorbox{blue}{lightcyan}{1} & 1 & 2 \\ 0 & 0 & 0 & 0 & 0 & 0 \end{array}\right]
$$

- There are $3$ **nonzero rows**.
- The **pivot columns** are columns $1$, $3$, and $4$.
- $\text{rank}(A) = 3$.
- $\text{nullity}(A) = 5 - 3 = 2$ because $A$ has $5$ columns.

:::tip Which columns count toward nullity?
Does $\mathbf{b}$ count toward $n$? For the nullity of $A$ itself, no.

- $\text{nullity}(A)$ is the nullity of the **coefficient matrix**, so count only the columns of $A$.
- $\text{nullity}([A \mid \mathbf{b}])$ is the nullity of the **augmented matrix**, so count one extra column.

When solving a system, we usually care about $\text{nullity}(A)$ because it counts the **free variables**. For this example:

- $\text{rank}([A \mid \mathbf{b}]) = \text{rank}([R \mid \mathbf{c}]) = 3$.
- $\text{rank}(A) = \text{rank}(R) = 3$.
- $\text{nullity}([A \mid \mathbf{b}]) = 6 - 3 = 3$.
- $\text{nullity}(A) = 5 - 3 = 2$. This is the number of free variables.
:::

<br/>

## **What rank and nullity tell us** {#rank-與-nullity-的意義}

### **What rank measures** {#rank-的意義}

| Perspective | Meaning of rank |
| :---: | :--- |
| **Algebra** | The number of nonzero rows in RREF, or the number of pivots |
| **Equations** | The number of independent constraints in the coefficient matrix |
| **Variables** | The number of **basic variables** |

**Example**. Consider this matrix and its RREF.

$$
A = \begin{bmatrix} 1 & 2 & 1 \\ 2 & 4 & 2 \\ 3 & 6 & 3 \end{bmatrix} \xrightarrow{\text{RREF}} \begin{bmatrix} 1 & 2 & 1 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix}
$$

- $\text{rank}(A) = 1$ because there is only $1$ nonzero row.
- The other two rows are multiples of the first, so the coefficient rows supply just $1$ independent constraint.
- The only basic variable is $x_1$.

:::info The geometry of rank
Rank is the **dimension of the space spanned by the columns** of a matrix.

For columns in $\mathbb{R}^3$:

- $\text{rank}(A) = 1$ means the columns span a **line**.
- $\text{rank}(A) = 2$ means they span a **plane**.
- $\text{rank}(A) = 3$ means they span **all of three-dimensional space**.

Rank tells us how many dimensions these vectors actually fill.
:::

![Column spans of rank one, two, and three in R³](@site/docs/17-Linear-Algebra/01-Chapter1/assets/rank-geometry.svg)

The diagram shows what rank $1$, $2$, and $3$ look like in $\mathbb{R}^3$: a line, a plane, and the whole space.

### **What nullity measures** {#nullity-的意義}

| Perspective | Meaning of nullity |
| :---: | :--- |
| **Algebra** | The number of nonpivot columns |
| **Variables** | The number of **free variables** |
| **Solutions** | The number of degrees of freedom in the solution space |

**Example**. Use the same matrix $A$.

$$
A = \begin{bmatrix} 1 & 2 & 1 \\ 2 & 4 & 2 \\ 3 & 6 & 3 \end{bmatrix} \xrightarrow{\text{RREF}} \begin{bmatrix} 1 & 2 & 1 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix}
$$

- $\text{nullity}(A) = 3 - 1 = 2$. There are $3$ variables and $1$ pivot.
- The $2$ free variables are $x_2$ and $x_3$.
- The solution space has $2$ degrees of freedom, so two parameters describe all its solutions.

:::info The geometry of nullity
Nullity is the dimension of the **null space**, which is the solution space of the homogeneous equation $A\mathbf{x} = \mathbf{0}$.

- If $\text{nullity}(A) = 0$, the only solution is $\mathbf{x} = \mathbf{0}$, the **trivial solution**.
- If $\text{nullity}(A) = 1$, the solution space is a **line** through the origin.
- If $\text{nullity}(A) = 2$, the solution space is a **plane** through the origin.

Nullity tells us how many degrees of freedom the solutions have. We'll come back to the null space in a later chapter.
:::

![Null spaces of dimensions zero, one, and two](@site/docs/17-Linear-Algebra/01-Chapter1/assets/nullity-geometry.svg)

The diagram shows a single point $\mathbf{x} = \mathbf{0}$ at nullity $0$, a line through the origin at nullity $1$, and a plane through the origin at nullity $2$.

<br/>

## **The rank–nullity theorem** {#rank-nullity-theorem}

For any $m \times n$ matrix $A$:

$$
\boxed{\text{rank}(A) + \text{nullity}(A) = n}
$$

The number of basic variables plus the number of free variables is the total number of variables. Every variable belongs to one of the two groups.

<br/>

## **Using rank to classify solutions** {#rank-與解的判斷}

### **Theorem 1.5: Testing for consistency** {#theorem-15consistency-的判斷}

:::tip Theorem 1.5: Test for consistency
Let $A \in M_{m \times n}$ and $\mathbf{b} \in \mathbb{R}^m$. The following conditions are equivalent.

1. The matrix equation $A\mathbf{x} = \mathbf{b}$ is **consistent**.
2. $\mathbf{b}$ is a **linear combination** of the columns of $A$.
3. The RREF of $[A \mid \mathbf{b}]$ has no row $[0 \; 0 \; \cdots \; 0 \mid d]$ with $d \neq 0$.
4. **$\text{rank}(A) = \text{rank}([A \mid \mathbf{b}])$**
:::

**How to read condition 4**

- If $\text{rank}(A) < \text{rank}([A \mid \mathbf{b}])$, the appended column contributed a new pivot.
- This happens when a row takes the form $[0 \; 0 \; \cdots \; 0 \mid d]$, which is the contradictory equation $0 = d$.
- The ranks are equal exactly when there is no contradiction, which is exactly when the system is consistent.

**Example**

$$
\left(\begin{array}{ccc|c} 1 & 0 & 0 & 1 \\ 0 & 1 & 1 & 0 \\ 0 & 0 & 0 & 1 \end{array}\right)
$$

- $\text{rank}(A) = 2$. The first two rows contain pivots.
- $\text{rank}([A \mid \mathbf{b}]) = 3$. The last column contains a third pivot.
- Because $\text{rank}(A) \neq \text{rank}([A \mid \mathbf{b}])$, the system is **inconsistent**.

### **All three cases** {#解的完整分類}

Rank, nullity, and consistency together tell us which outcome we have.

| Condition | Outcome |
| :--- | :--- |
| $\text{rank}(A) \neq \text{rank}([A \mid \mathbf{b}])$ | **No solution** (inconsistent) |
| $\text{rank}(A) = \text{rank}([A \mid \mathbf{b}])$ and $\text{nullity}(A) = 0$ | **Unique solution** |
| $\text{rank}(A) = \text{rank}([A \mid \mathbf{b}])$ and $\text{nullity}(A) > 0$ | **Infinitely many solutions** |

:::tip How I remember the two checks
I ask two questions in order.

1. **Does a solution exist?** Check whether $\text{rank}(A)$ equals $\text{rank}([A \mid \mathbf{b}])$.
2. **If there is a solution, is it unique?** Check whether $\text{nullity}(A)$ is $0$.

Once we know a solution exists, zero nullity means there are no free variables and the solution is unique. Positive nullity means at least one variable can vary freely, giving infinitely many solutions.
:::

### **The special case of square matrices** {#方陣的特殊情況}

For an $n \times n$ matrix $A$:

$$
\text{rank}(A) = n \quad \Leftrightarrow \quad A \text{ is invertible}
$$

Here's why.

- $\text{rank}(A) = n$ means the RREF has $n$ pivots.
- For an $n \times n$ matrix, that makes the RREF the identity matrix $I_n$.
- Having $I_n$ as its RREF is equivalent to $A$ being invertible.

<br/>

## **A few basics from set theory** {#集合論基礎}

Before we go further into vector spaces, let's review some set terminology.

### **Sets and elements** {#集合與元素}

- A **set** is a collection of objects, for example $S_1 = \{a, b, c, d\}$.
- An **element** is an individual object in a set.
- **Membership** ($\in$). The statement $a \in S_1$ says that $a$ is an element of $S_1$.
- **Nonmembership** ($\notin$). The statement $e \notin S_1$ says that $e$ is outside $S_1$.
- The **empty set** ($\emptyset$) contains no elements.

### **Subsets** {#子集-subset}

:::info Definition: Subset
The set $\mathcal{S}_2$ is a **subset** of $\mathcal{S}_1$, written $\mathcal{S}_2 \subseteq \mathcal{S}_1$, if and only if:

$$
\forall x \in \mathcal{S}_2, \; x \in \mathcal{S}_1
$$

Every element of $\mathcal{S}_2$ must also be an element of $\mathcal{S}_1$.
:::

**Example**. Let $S_1 = \{a, b, c, d\}$ and $S_2 = \{a, b\}$.

- Is $S_2 \subseteq S_1$? ✓ Yes. Both $a$ and $b$ are in $S_1$.
- Is $S_1 \subseteq S_2$? ✗ No. Neither $c$ nor $d$ is in $S_2$.

### **Equality of sets** {#集合相等}

Two sets $\mathcal{A}$ and $\mathcal{B}$ are **equal**, written $\mathcal{A} = \mathcal{B}$, if and only if:

$$
\mathcal{A} \subseteq \mathcal{B} \quad \text{and} \quad \mathcal{B} \subseteq \mathcal{A}
$$

<br/>

## **Defining real vector spaces** {#實數向量空間的定義}

### **The real numbers** {#實數集合}

$\mathbb{R}$ is the set of all **real numbers**, including rational and irrational numbers.

### **The n-dimensional real vector space** {#n-維實數向量空間的嚴格定義}

:::info Definition: $\mathbb{R}^n$
$\mathbb{R}^n$ is the set of all real vectors with **$n$ components**.

$$
\mathbb{R}^n = \left\{ \begin{bmatrix} x_1 \\ x_2 \\ \vdots \\ x_n \end{bmatrix} : x_1, x_2, \ldots, x_n \in \mathbb{R} \right\}
$$
:::

For example:

$$
\mathbb{R}^2 = \left\{ \begin{bmatrix} x \\ y \end{bmatrix} : x, y \in \mathbb{R} \right\}, \quad \mathbb{R}^3 = \left\{ \begin{bmatrix} x \\ y \\ z \end{bmatrix} : x, y, z \in \mathbb{R} \right\}
$$

<br/>

## **Why R² is not a subset of R³** {#二維空間不是三維空間的子集}

:::tip Why $\mathbb{R}^2 \not\subset \mathbb{R}^3$?
It's easy to think of $\mathbb{R}^2$ as a plane sitting somewhere inside $\mathbb{R}^3$. But start with the elements of the sets. Is $\begin{bmatrix} 1 \\ 1 \end{bmatrix} \in \mathbb{R}^3$?

No. The vector $\begin{bmatrix} 1 \\ 1 \end{bmatrix}$ has two components, and the elements of $\mathbb{R}^3$ each have three. The objects have different types. It's like asking whether an apple is an orange.
:::

![R² consists of pairs and R³ consists of triples](@site/docs/17-Linear-Algebra/01-Chapter1/assets/r2-not-subset-r3.svg)

The diagram puts the two kinds of vectors side by side. Every element of $\mathbb{R}^2$ is a pair, and every element of $\mathbb{R}^3$ is a triple.

### **What about a plane in three-dimensional space?** {#那三維空間中的平面呢}

There is a plane in $\mathbb{R}^3$ that looks just like $\mathbb{R}^2$. Take the plane $z = 0$.

$$
\mathcal{P} = \left\{ \begin{bmatrix} x \\ y \\ 0 \end{bmatrix} : x, y \in \mathbb{R} \right\}
$$

The plane $\mathcal{P}$ **is** a subset of $\mathbb{R}^3$, because each of its elements is a three-dimensional vector.

But $\mathcal{P} \neq \mathbb{R}^2$. Compare their elements.

- An element of $\mathcal{P}$ looks like $\begin{bmatrix} 1 \\ 2 \\ 0 \end{bmatrix}$.
- An element of $\mathbb{R}^2$ looks like $\begin{bmatrix} 1 \\ 2 \end{bmatrix}$.

We call $\mathcal{P}$ and $\mathbb{R}^2$ **isomorphic**. They have the same vector-space structure, even though their underlying sets differ.

### **Elements and subsets** {#元素-vs-子集}

:::tip Telling an element from a subset
Consider these three questions.

- Is $\begin{bmatrix} 1 \\ 1 \end{bmatrix}$ an **element** of $\mathbb{R}^2$? **Yes**.
- Is $\left\{ \begin{bmatrix} 1 \\ 1 \end{bmatrix} \right\}$ a **subset** of $\mathbb{R}^2$? **Yes**.
- Is $\begin{bmatrix} 1 \\ 1 \end{bmatrix}$ itself a **subset** of $\mathbb{R}^2$? **No**. It is a vector.

Use $\in$ between an element and a set, and $\subseteq$ between two sets.
:::
