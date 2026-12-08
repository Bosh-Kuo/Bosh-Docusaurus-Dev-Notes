---
title: Composition and Invertibility of Linear Transformations
sidebar_label: "2-8 Composition and Invertibility"
description: How rank, null space, and column space tell us whether a linear transformation is onto, one-to-one, or invertible.
last_update:
  date: 2025-12-21
keywords:
  [
    "Linear Algebra",
    "Linear Transformation",
    "Onto",
    "Surjective",
    "One-to-One",
    "Injective",
    "Rank",
    "Null Space",
    "Column Space",
    "Range",
    "Kernel",
    "Invertible Transformation",
    "Full Row Rank",
    "Full Column Rank",
    "Rank-Nullity Theorem",
    "Invertible Matrix",
  ]
tags: [Linear Algebra]
---

:::note
These notes follow **Elementary Linear Algebra (Pearson New International Edition)**. This page covers **Section 2-8, Composition and Invertibility of Linear Transformations**.
:::

## **Connecting the Range to the Column Space** {#前言連結值域與-column-space}

In the previous note, we looked at the **range** and **kernel**. Now we can use them to see whether a linear transformation is **onto** or **one-to-one**. Both properties come down to the **rank**, **null space**, and **column space** of its matrix.

### **Review — Range and Column Space** {#複習range--column-space}

The **range** of a linear transformation equals the **column space** of its standard matrix.

![The range of a matrix transformation is its column space](@site/docs/17-Linear-Algebra/02-Chapter2/assets/range-column-space-relation.svg)

To see why, look at what happens when we multiply the matrix by a vector.

Let $T: \mathbb{R}^n \to \mathbb{R}^m$ have standard matrix $A = [\mathbf{a}_1 \ \mathbf{a}_2 \ \cdots \ \mathbf{a}_n]$. For any input vector $\mathbf{x} = \begin{bmatrix} x_1 \\ x_2 \\ \vdots \\ x_n \end{bmatrix}$, we have

$$
T(\mathbf{x}) = A\mathbf{x} = x_1\mathbf{a}_1 + x_2\mathbf{a}_2 + \cdots + x_n\mathbf{a}_n
$$

**Every output $T(\mathbf{x})$ is a linear combination of the columns of $A$.**

We can produce any such combination by choosing its coefficients as the entries of $\mathbf{x}$. So the set of all possible outputs is the span of the columns.

$$
\colorbox{yellow}{$\text{Range}(T) = \text{Span}\{\mathbf{a}_1, \mathbf{a}_2, \ldots, \mathbf{a}_n\} = \text{Col}(A)$}
$$

<br/>

## **A Closer Look at the Null Space** {#null-space-深入解析}

In the previous note, we called the inputs mapped to zero the **kernel**. In matrix terms, this is the **null space**.
Before we get into onto and one-to-one maps, let's look more closely at the null space. It tells us how much information a transformation loses.

### **Review — Null Space and Kernel** {#複習null-space--kernel}

The **null space**, or **kernel**, consists of every input that the transformation sends to the **zero vector**. These are the directions it collapses.

$$
\text{Null}(A) = \text{Ker}(T) = \{\mathbf{x} \in \mathbb{R}^n \mid A\mathbf{x} = \mathbf{0}\}
$$

### **Finding the Null Space** {#計算-null-space}

To find the null space, solve the homogeneous system $A\mathbf{x} = \mathbf{0}$.

1. Reduce $A$ to reduced row echelon form (RREF).
2. Identify the free variables, which correspond to nonpivot columns.
3. Express the pivot variables in terms of the free variables.
4. Write the general solution.

**Example.** Let $A = \begin{bmatrix} 1 & 2 & 1 \\ 2 & 4 & 2 \end{bmatrix}$.

Its RREF is $\begin{bmatrix} 1 & 2 & 1 \\ 0 & 0 & 0 \end{bmatrix}$.

- The free variables are $x_2$ and $x_3$ because columns 2 and 3 have no pivots.
- The equation $x_1 + 2x_2 + x_3 = 0$ gives $x_1 = -2x_2 - x_3$.

$$
\text{Null}(A) = \text{Span}\left\{\begin{bmatrix} -2 \\ 1 \\ 0 \end{bmatrix}, \begin{bmatrix} -1 \\ 0 \\ 1 \end{bmatrix}\right\}
$$

This null space is a plane in $\mathbb{R}^3$.

### **Nullity and Free Variables** {#nullity-與自由變數}

The **nullity** is the dimension of the null space.

$$
\text{nullity}(A) = \dim(\text{Null}(A))
$$

The computation above points to a general rule.

$$
\text{nullity}(A) = n - \text{rank}(A) = \text{number of free variables}
$$

Nullity counts the degrees of freedom in the homogeneous system, or how many independent directions the transformation collapses to zero.

<br/>

## **Onto (Surjective)** {#映成-onto--surjective}

### **Definition** {#定義}

A linear transformation $T: V \to W$ is **onto**, or **surjective**, if and only if **every** vector in $W$ is the image of some vector in $V$.

$$
\boxed{\text{T is Onto} \iff \forall \mathbf{w} \in W, \exists \mathbf{v} \in V \text{ such that } T(\mathbf{v}) = \mathbf{w}}
$$

In terms of the range, this means

$$
\colorbox{yellow}{$\text{T is Onto} \iff \text{Range}(T) = W$}
$$

### **The Geometry of Onto Maps** {#空間中的幾何意義}

An onto map **covers the entire target space**.

The animation compares an onto map with one that isn't. Watch the arrows from the domain to the codomain.

![Onto vs Not Onto](@site/docs/17-Linear-Algebra/02-Chapter2/assets/onto-transformation.svg)

- **Left (onto).** Every point in the codomain is reached by an arrow from the domain, so it has a **preimage**.
- **Right (not onto).** Some points have no incoming arrow. No input maps to a point labeled "unreachable," because the outputs lie on a line.

:::info Picture it as a projector
Imagine a projector (the map $T$) shining onto a wall (the codomain).

- An **onto** map lights up the entire wall.
- A map that **isn't onto** lights up only part of it.

The unlit spots are vectors in the codomain that have no preimage.
:::

### **Using Rank to Test Whether a Map Is Onto** {#如何用-rank-判斷-onto}

Let $T: \mathbb{R}^n \to \mathbb{R}^m$ have the $m \times n$ **standard matrix** $A$, so $T(\mathbf{x}) = A\mathbf{x}$.

We know that $\text{Range}(T) = \text{Col}(A)$. The dimension of the column space is the **rank** of $A$.

$$
\dim(\text{Range}(T)) = \dim(\text{Col}(A)) = \text{rank}(A)
$$

If $T$ is onto, then $\text{Range}(T) = \mathbb{R}^m$. The columns have to span all of $\mathbb{R}^m$.

Since $\mathbb{R}^m$ has dimension $m$, we need

$$
\colorbox{yellow}{$\text{T is Onto} \iff \text{rank}(A) = m$}
$$

We call this **full row rank**.

:::note Why "full row rank"?

We got here by looking at the column space, but $\text{rank}(A) = m$ also means that row reduction produces a pivot in every row. Each of the $m$ rows accounts for one pivot.
:::

### **What Onto Means for Ax = b** {#onto-與-ax--b-的關係}

We can also express surjectivity in terms of linear systems.

$$
\colorbox{lightblue}{$T \text{ is onto} \iff \text{for every } \mathbf{b} \in \mathbb{R}^m, \text{ the system } A\mathbf{x} = \mathbf{b} \text{ has at least one solution}$}
$$

:::tip Connecting the statements

1. If $T$ is onto, every $\mathbf{b} \in \mathbb{R}^m$ belongs to $\text{Range}(T)$.
2. If $\mathbf{b} \in \text{Range}(T)$, there is some $\mathbf{x}$ such that $T(\mathbf{x}) = A\mathbf{x} = \mathbf{b}$.
3. That is exactly what it means for $A\mathbf{x} = \mathbf{b}$ to have a solution.

:::

**Example.** Take $A = \begin{bmatrix} 1 & 0 & 2 \\ 0 & 1 & 3 \end{bmatrix}$, which defines $T: \mathbb{R}^3 \to \mathbb{R}^2$.

- $A$ is $2 \times 3$, so it has two rows.
- $\text{rank}(A) = 2$ because both rows have pivots.
- Since $\text{rank}(A) = m = 2$, $T$ **is onto**.

For every $\mathbf{b} \in \mathbb{R}^2$, the system $A\mathbf{x} = \mathbf{b}$ has a solution. In this example it has infinitely many, since there is one free variable.

**Counterexample.** Take $A = \begin{bmatrix} 1 & 2 \\ 2 & 4 \end{bmatrix}$, which defines $T: \mathbb{R}^2 \to \mathbb{R}^2$.

- $A$ is $2 \times 2$ and reduces to $\begin{bmatrix} 1 & 2 \\ 0 & 0 \end{bmatrix}$.
- $\text{rank}(A) = 1 < 2 = m$, so $T$ **isn't onto**.

For example, $A\mathbf{x} = \mathbf{b}$ has no solution when $\mathbf{b} = \begin{bmatrix} 1 \\ 1 \end{bmatrix}$, since $\mathbf{b}$ isn't in the column space.

<br/>

## **One-to-One (Injective)** {#一對一-one-to-one--injective}

### **Definition** {#定義-1}

A linear transformation $T: V \to W$ is **one-to-one**, or **injective**, if and only if different inputs always give different outputs.

$$
\boxed{\text{T is One-to-One} \iff T(\mathbf{u}) = T(\mathbf{v}) \Rightarrow \mathbf{u} = \mathbf{v}}
$$

Equivalently, each output has **at most one** input that maps to it.

### **The Geometry of One-to-One Maps** {#空間中的幾何意義-1}

A one-to-one map never **collapses two distinct vectors to the same point**.

The animation compares a one-to-one map with one that isn't. Watch where the arrows land.

![One-to-One vs Not One-to-One](@site/docs/17-Linear-Algebra/02-Chapter2/assets/one-to-one-transformation.svg)

- **Left (one-to-one).** Distinct input points map to distinct output points.
- **Right (not one-to-one).** Several arrows point to the **same** output. Inputs $u$, $v$, and $w$ all land at one point, so the mapping is many-to-one.

:::info Think of a projection
Imagine projecting a sheet of paper (2D) onto a line (1D).

- Different points on the paper can land at the same point on the line.
- That's a many-to-one mapping.
- The projection loses information, so you can't recover the original point from its image alone.
  :::

### **How the Null Space Determines Injectivity** {#null-space-與-one-to-one-的關係}

Here's the key criterion for a linear map with matrix $A$.

$$
\colorbox{yellow}{$\text{T is One-to-One} \iff \text{Null}(A) = \{\mathbf{0}\}$}
$$

Why does a one-to-one map have a trivial null space? Think about what gets collapsed to zero.

![Null Space vs One-to-One](@site/docs/17-Linear-Algebra/02-Chapter2/assets/null-space-explanation.svg)

**Why it works**

1. **Suppose the null space contains a nonzero vector $\mathbf{u}$**, like the red point on the left of the diagram.

   - Then $A\mathbf{u} = \mathbf{0}$.
   - We also know $A\mathbf{0} = \mathbf{0}$, because a linear map always sends zero to zero.
   - So **two different inputs, $\mathbf{u}$ and $\mathbf{0}$, have the same output $\mathbf{0}$**.
   - The map is many-to-one, so it isn't injective.

2. **Suppose the null space is only $\{\mathbf{0}\}$.**
   - Only $\mathbf{0}$ maps to $\mathbf{0}$.
   - If $A\mathbf{x}_1 = A\mathbf{x}_2$, then $A(\mathbf{x}_1-\mathbf{x}_2)=\mathbf{0}$.
   - The difference must be zero, so $\mathbf{x}_1=\mathbf{x}_2$. The map is one-to-one.

:::tip Watch for nonzero vectors in the null space
**Null Space $\neq \{0\} \iff$ Information Loss**

A nonzero vector in the null space means that a whole direction collapses. Points that started apart, such as $\mathbf{u}$ and $\mathbf{0}$, land together.
:::

### **Using Rank to Test Whether a Map Is One-to-One** {#如何用-rank-判斷-one-to-one}

We can connect the null space criterion to rank by looking at nullity.

**Rank–nullity theorem**

For an $m \times n$ matrix $A$, we have

$$
\colorbox{lightblue}{$\text{rank}(A) + \text{nullity}(A) = n$}
$$

Here $n$ is the number of columns, which is the **dimension of the domain**.

The dimension the map preserves (rank) plus the dimension it collapses (nullity) equals the dimension we started with.

**The test for injectivity**

$T$ is one-to-one if and only if $\text{Null}(A) = \{\mathbf{0}\}$, which is equivalent to $\text{nullity}(A) = 0$.

By rank–nullity, $\text{nullity}(A) = 0$ is equivalent to $\text{rank}(A) = n$. Therefore

$$
\colorbox{yellow}{$\text{T is One-to-One} \iff \text{rank}(A) = n$}
$$

This condition is **full column rank**. All $n$ columns are linearly independent.

### **What One-to-One Means for Ax = b** {#one-to-one-與-ax--b-的關係}

We can state injectivity in terms of linear systems as well.

$$
\colorbox{lightblue}{$T \text{ is one-to-one} \iff \text{for every } \mathbf{b} \in \mathbb{R}^m, \text{ the system } A\mathbf{x} = \mathbf{b} \text{ has at most one solution}$}
$$

:::tip Connecting the statements

1. Suppose $A\mathbf{x} = \mathbf{b}$ has two distinct solutions $\mathbf{x}_1 \neq \mathbf{x}_2$.
2. Then $T(\mathbf{x}_1) = T(\mathbf{x}_2) = \mathbf{b}$.
3. That violates the definition of a one-to-one map.

"At most one solution" includes both zero solutions and exactly one solution. A one-to-one map gives you **uniqueness when a solution exists**.

:::

<br/>

## **Rank and Dimension Constraints** {#rank-與維度限制的整合觀點}

For an $m \times n$ matrix $A$, we can put both tests side by side.

| Property | Rank condition | Equivalent condition |
| :------------- | :--------------------- | :-------------------------- |
| **Onto** | $\text{rank}(A) = m$ | The columns span $\mathbb{R}^m$. |
| **One-to-one** | $\text{rank}(A) = n$ | The columns are linearly independent. |
| **Both** | $\text{rank}(A) = m=n$ | $A$ is an invertible square matrix. |

:::tip How I remember m and n

- **Onto is about $m$.**

  - The **column space** has to fill the **codomain** $\mathbb{R}^m$.
  - Since the codomain has dimension $m$, the column space needs dimension $m$ too.
  - Check whether the rank equals the **codomain dimension** $m$.

- **One-to-one is about $n$.**
  - The map needs to preserve all the information in the **domain** $\mathbb{R}^n$. No nonzero direction can collapse to zero.
  - That requires a trivial null space, with a pivot in every column and no free variables. So the rank must be $n$.
  - Check whether the rank equals the **domain dimension** $n$.

:::

### **What the Shape of the Matrix Tells Us** {#維度限制的重要結論}

Since $\text{rank}(A) \leq \min(m, n)$, the shape of the matrix limits which properties the map can have.

#### **Case 1 — $m > n$, More Rows Than Columns** {#case-1m--n高瘦矩陣row-多於-column}

Since $\text{rank}(A) \leq n < m$, we have $\text{rank}(A) \neq m$. The map **can't be onto**.

It **can be one-to-one** if $\text{rank}(A) = n$.

![Case 1: m > n](@site/docs/17-Linear-Algebra/02-Chapter2/assets/case-m-gt-n.svg)

**Example.** Let $A = \begin{bmatrix} 1 & 0 \\ 0 & 1 \\ 0 & 0 \end{bmatrix}$, a $3 \times 2$ matrix.

- $\text{rank}(A) = 2 = n$, so $T$ **is one-to-one**.
- $\text{rank}(A) = 2 < 3 = m$, so $T$ **isn't onto**.

This transformation embeds $\mathbb{R}^2$ in $\mathbb{R}^3$. Picture a sheet of paper suspended in three-dimensional space. Every point from the original sheet is still distinguishable. The sheet itself takes up only a plane in $\mathbb{R}^3$.

#### **Case 2 — $m < n$, More Columns Than Rows** {#case-2m--n矮胖矩陣column-多於-row}

Since $\text{rank}(A) \leq m < n$, we have $\text{rank}(A) \neq n$. The map **can't be one-to-one**.

It **can be onto** if $\text{rank}(A) = m$.

![Case 2: m < n](@site/docs/17-Linear-Algebra/02-Chapter2/assets/case-m-lt-n.svg)

**Example.** Let $A = \begin{bmatrix} 1 & 0 & 2 \\ 0 & 1 & 3 \end{bmatrix}$, a $2 \times 3$ matrix.

- $\text{rank}(A) = 2 = m$, so $T$ **is onto**.
- $\text{rank}(A) = 2 < 3 = n$, so $T$ **isn't one-to-one**.

This map takes $\mathbb{R}^3$ onto $\mathbb{R}^2$. Think of a three-dimensional object casting a shadow onto a plane. The map reaches the whole codomain, but different inputs can cast the same shadow.

#### **Case 3 — $m = n$, a Square Matrix** {#case-3m--n方陣}

A map can be both onto and one-to-one only when its standard matrix is square.

If $\text{rank}(A) = m = n$, then $A$ is **invertible**.

![Case 3: m = n](@site/docs/17-Linear-Algebra/02-Chapter2/assets/case-m-eq-n.svg)

**Example.** Let $A = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}$, a $2 \times 2$ matrix.

- $\det(A) = 4 - 6 = -2 \neq 0$
- $\text{rank}(A) = 2 = m = n$
- $T$ is **both onto and one-to-one**, and $A$ is invertible.

**Counterexample.** Let $A = \begin{bmatrix} 1 & 2 \\ 2 & 4 \end{bmatrix}$, a $2 \times 2$ matrix.

![Case 3 Counterexample: Singular](@site/docs/17-Linear-Algebra/02-Chapter2/assets/case-m-eq-n-counter.svg)

- $\det(A) = 4 - 4 = 0$
- Column 2 is twice column 1, so the columns are linearly dependent.
- $\text{rank}(A) = 1 < 2$, so $A$ is **singular**.
- Geometrically, the entire plane collapses to the line $y = 2x$.
  - Several inputs can reach the same point, so the map isn't one-to-one.
  - The line doesn't fill the plane, so the map isn't onto.
- For a square matrix, **onto and one-to-one stand or fall together**. If either fails, the other fails too.

:::tip A way to remember the dimension bounds

- **Onto** requires enough columns to span the codomain.
- **One-to-one** requires the columns to be independent, so they can't outnumber the codomain dimension.

If $m > n$, there aren't enough columns to span $\mathbb{R}^m$.
If $m < n$, the columns must be dependent, which gives a nontrivial null space.
:::

<br/>

<br/>
