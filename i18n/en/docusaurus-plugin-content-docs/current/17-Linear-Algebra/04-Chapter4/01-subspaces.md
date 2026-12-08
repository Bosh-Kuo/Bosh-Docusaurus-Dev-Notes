---
title: Subspaces
sidebar_label: "4-1 Subspaces"
description: "How to test for a subspace, why a span is always a subspace, and where the null space, column space, and row space fit in."
last_update:
  date: 2025-12-27
keywords:
  [
    "Linear Algebra",
    "Subspace",
    "Vector Space",
    "Span",
    "Null Space",
    "Column Space",
    "Row Space",
    "Nullity",
    "Rank-Nullity Theorem",
    "Subspace Test",
    "Linear Subspaces",
    "Matrix Subspaces",
    "Linear Span",
    "Kernel",
  ]
tags: [Linear Algebra]
---

:::note
These notes draw on **Elementary Linear Algebra (Pearson New International Edition)**. This article covers **Chapter 4-1, Subspaces**.
:::

## **What is a subspace?** {#子空間的定義-definition-of-subspace}

Before getting into abstract vector spaces, let's start with one of the main structures in $\mathbb{R}^n$. A **subspace** is a little world inside a vector space, with the same vector addition and scalar multiplication as the space around it.

### **Geometric intuition** {#直觀理解}

Think of $\mathbb{R}^3$ as all of three-dimensional space. Some subsets behave like vector spaces in their own right:

- A line through the origin
- A plane through the origin
- All of $\mathbb{R}^3$
- The origin by itself, $\{\mathbf{0}\}$

Each of these is a subspace of $\mathbb{R}^3$.

### **Formal definition** {#嚴格定義}

Let $V$ be a real vector space and let $W$ be a subset of $V$. We call $W$ a **subspace** of $V$ if $W$ satisfies these three conditions.

$$
\boxed{
\begin{aligned}
&\textbf{1. Contains the zero vector: } \quad \mathbf{0} \in W \\[6pt]
&\textbf{2. Closed under vector addition: } \quad \forall \mathbf{u}, \mathbf{v} \in W, \quad \mathbf{u} + \mathbf{v} \in W \\[6pt]
&\textbf{3. Closed under scalar multiplication: } \quad \forall \mathbf{v} \in W, \forall c \in \mathbb{R}, \quad c\mathbf{v} \in W
\end{aligned}
}
$$

In other words, a subspace is closed under **linear combinations**. Add vectors in the subspace or multiply them by scalars, and the result stays in the subspace.

:::tip Why does a subspace always pass through the origin?
The first condition gives it away. **Every subspace contains the zero vector.**

You can also see this from closure. If $W$ is a subspace and $\mathbf{v} \in W$, multiplying by the scalar zero gives

$$
0 \cdot \mathbf{v} = \mathbf{0} \in W
$$

Any nonempty $W$ that is closed under scalar multiplication must therefore contain the zero vector.

:::

### **Why passing through the origin matters** {#幾何圖解經過原點的必要性}

The plane on the left is a subspace because it passes through the origin. The one on the right looks much the same, but it has been shifted away from the origin and fails the closure test.

![A plane through the origin beside a translated plane](@site/docs/17-Linear-Algebra/04-Chapter4/assets/subspace-through-origin.svg)

Pick any vector $\mathbf{v}$ in the plane on the right. Multiplying it by $0$ gives $\mathbf{0}$, but $\mathbf{0}$ is outside the plane. That is where closure under scalar multiplication breaks.

<br/>

## **How spans and subspaces are related** {#span-與-subspace-的關係}

### **A quick review of span** {#span-的定義回顧}

For the full definition and a geometric explanation, see [Section 1.6, The Span of a Set of Vectors](../01-Chapter1/05-span-of-vectors.md).

The **span** of a set of vectors $\{\mathbf{v}_1, \mathbf{v}_2, \ldots, \mathbf{v}_k\}$ is the set of all their linear combinations.

$$
\text{Span}\{\mathbf{v}_1, \mathbf{v}_2, \ldots, \mathbf{v}_k\} = \left\{ c_1\mathbf{v}_1 + c_2\mathbf{v}_2 + \cdots + c_k\mathbf{v}_k \mid c_i \in \mathbb{R} \right\}
$$

### **The span of a set of vectors is a subspace** {#核心定理span-產生的一定是-subspace}

The next theorem connects the two ideas directly.

> **Theorem 4.1.** If $\mathbf{v}_1, \mathbf{v}_2, \ldots, \mathbf{v}_k$ are vectors in $\mathbb{R}^n$, then $\text{Span}\{\mathbf{v}_1, \mathbf{v}_2, \ldots, \mathbf{v}_k\}$ is a subspace of $\mathbb{R}^n$.

**Proof sketch**

1. **Zero vector.** Set every coefficient to $0$, giving $0\mathbf{v}_1 + 0\mathbf{v}_2 + \cdots + 0\mathbf{v}_k = \mathbf{0}$.
2. **Closure under addition.** The sum of two linear combinations is another linear combination of the same vectors.
3. **Closure under scalar multiplication.** Scaling a linear combination gives another linear combination of the same vectors.

:::info How span and subspace fit together
Here is a way to keep the two ideas straight.

- **Span** gives you a way to generate a subspace from a set of vectors.
- A **subspace** is a subset that passes the three tests above.

The connection works both ways.

$$
\colorbox{yellow}{$\text{Every subspace is the span of a set of vectors}$}
$$

One choice of spanning set is a **basis** for the subspace. We'll look at bases in the next section.
:::

### **How a span fills a plane** {#幾何圖解span-生成-subspace}

The illustration shows how two vectors can span $\mathbb{R}^2$. When $\mathbf{v}_1$ and $\mathbf{v}_2$ are linearly independent, their span fills all of $\mathbb{R}^2$.

![Two linearly independent vectors spanning the plane](@site/docs/17-Linear-Algebra/04-Chapter4/assets/span-is-subspace.svg)

<br/>

## **Subspaces associated with a matrix** {#與矩陣關聯的重要子空間}

Every matrix $A$ comes with several important subspaces. They capture properties that help us understand both linear systems and linear transformations.

### **Null space** {#null-space-零空間}

The **null space**, or **kernel**, consists of all input vectors that $A$ maps to the zero vector.

$$
\text{Null}(A) = \{\mathbf{x} \in \mathbb{R}^n \mid A\mathbf{x} = \mathbf{0}\}
$$

Geometrically, the null space describes the directions that collapse to the origin under the transformation.

:::tip Review: the null space and one-to-one transformations
We used the following facts in [Chapter 2-8, Composition and invertibility](../02-Chapter2/05-composition-invertibility.md).

- $T$ is **one-to-one** $\Leftrightarrow$ $\text{Null}(A) = \{\mathbf{0}\}$.
- A nontrivial null space contains nonzero vectors, so the transformation loses information.
  :::

### **The null space is a subspace** {#null-space-是一個-subspace}

> **Theorem 4.2.** If $A$ is an $m \times n$ matrix, then $\text{Null}(A)$ is a subspace of $\mathbb{R}^n$.

**Proof**

1. **Zero vector.** Since $A\mathbf{0} = \mathbf{0}$, we have $\mathbf{0} \in \text{Null}(A)$.
2. **Closure under addition.** If $A\mathbf{u} = \mathbf{0}$ and $A\mathbf{v} = \mathbf{0}$, then $A(\mathbf{u} + \mathbf{v}) = A\mathbf{u} + A\mathbf{v} = \mathbf{0} + \mathbf{0} = \mathbf{0}$.
3. **Closure under scalar multiplication.** If $A\mathbf{v} = \mathbf{0}$, then $A(c\mathbf{v}) = cA\mathbf{v} = c\mathbf{0} = \mathbf{0}$.

In the figure, the transformation sends the null space vectors in orange to the origin of the codomain. It sends the blue vectors, which lie outside the null space, to nonzero outputs.

![Vectors in the null space map to the origin](@site/docs/17-Linear-Algebra/04-Chapter4/assets/null-space-illustration.svg)

:::info Why the nullity depends on the input dimension
For an $m \times n$ matrix $A$, notice the following.

- $A\mathbf{x} = \mathbf{0}$ is an equation in the input vector $\mathbf{x} \in \mathbb{R}^n$.
- The solution set $\text{Null}(A)$ is therefore a subset of $\mathbb{R}^n$.

As Theorem 4.2 says, $\text{Null}(A)$ is a subspace of the input space $\mathbb{R}^n$. The output space is $\mathbb{R}^m$.

The rank–nullity theorem relates the nullity, or dimension of the null space, to the **number of columns $n$**.

$$
\colorbox{lightblue}{$\text{rank}(A) + \text{nullity}(A) = n$}
$$

:::

### **Finding the null space** {#計算-null-space}

To find the null space, solve the homogeneous linear system $A\mathbf{x} = \mathbf{0}$.

**Example.** Let $A = \begin{bmatrix} 1 & 3 & 5 & 7 \\ 2 & 4 & 6 & 8 \end{bmatrix}$.

**Step 1.** Reduce $A$ to RREF. The zero vector on the right stays zero through every row operation.

$$
\begin{bmatrix} 1 & 3 & 5 & 7 \\ 2 & 4 & 6 & 8 \end{bmatrix} \xrightarrow{\text{RREF}} \begin{bmatrix} 1 & 0 & -1 & -2 \\ 0 & 1 & 2 & 3 \end{bmatrix}
$$

**Step 2.** Identify the pivots and free variables.

- Pivot columns: 1 and 2
- Free variables: $x_3$ and $x_4$

**Step 3.** Express the general solution in terms of the free variables.

$$
\begin{cases}
x_1 = x_3 + 2x_4 \\
x_2 = -2x_3 - 3x_4 \\
x_3 = x_3 \\
x_4 = x_4
\end{cases}
$$

**Step 4.** Write the solution set as a span.

$$
\text{Null}(A) = \text{Span}\left\{ \begin{bmatrix} 1 \\ -2 \\ 1 \\ 0 \end{bmatrix}, \begin{bmatrix} 2 \\ -3 \\ 0 \\ 1 \end{bmatrix} \right\}
$$

<br/>

## **Column space** {#column-space-column-空間}

### **Definition** {#定義}

The **column space** of $A$ is the span of its column vectors.

$$
\text{Col}(A) = \text{Span}\{\mathbf{a}_1, \mathbf{a}_2, \ldots, \mathbf{a}_n\}
$$

Here $\mathbf{a}_1, \ldots, \mathbf{a}_n$ are the columns of $A$.

Theorem 4.1 tells us that this span is a subspace.

### **The column space is the range** {#column-space--range}

One of the most useful links between matrices and linear transformations is the following equality.

$$
\colorbox{yellow}{$\text{Col}(A) = \text{Range}(T_A)$}
$$

Here $T_A: \mathbb{R}^n \to \mathbb{R}^m$ is the map defined by $T_A(\mathbf{x}) = A\mathbf{x}$.

:::tip Review: where the range comes from
We derived this relationship in [Chapter 2-8](../02-Chapter2/05-composition-invertibility.md) by looking at the matrix–vector product.

$$
A\mathbf{x} = x_1\mathbf{a}_1 + x_2\mathbf{a}_2 + \cdots + x_n\mathbf{a}_n
$$

Every output $A\mathbf{x}$ is a linear combination of the columns of $A$. Conversely, you can get any such combination by choosing its coefficients as the input. The set of all outputs is therefore the column space.

**The range of a linear transformation is the column space of its standard matrix.**
:::

### **Testing whether a vector is in the column space** {#判斷向量是否屬於-column-space}

How can we tell whether a vector $\mathbf{u}$ belongs to $\text{Col}(A)$?

$$
\colorbox{lightblue}{$\mathbf{u} \in \text{Col}(A) \iff \text{the equation } A\mathbf{x} = \mathbf{u} \text{ has a solution}$}
$$

You only need to check whether the augmented system $[A \mid \mathbf{u}]$ is consistent.

**Example.** Let $A = \begin{bmatrix} 1 & 2 \\ 3 & 6 \end{bmatrix}$. Decide whether $\mathbf{u} = \begin{bmatrix} 5 \\ 15 \end{bmatrix}$ and $\mathbf{v} = \begin{bmatrix} 1 \\ 2 \end{bmatrix}$ belong to $\text{Col}(A)$.

**Solution for $\mathbf{u}$**

$$
[A \mid \mathbf{u}] = \begin{bmatrix} 1 & 2 & 5 \\ 3 & 6 & 15 \end{bmatrix} \xrightarrow{\text{RREF}} \begin{bmatrix} 1 & 2 & 5 \\ 0 & 0 & 0 \end{bmatrix}
$$

The system is consistent, so $\mathbf{u} \in \text{Col}(A)$.

**Solution for $\mathbf{v}$**

$$
[A \mid \mathbf{v}] = \begin{bmatrix} 1 & 2 & 1 \\ 3 & 6 & 2 \end{bmatrix} \xrightarrow{\text{RREF}} \begin{bmatrix} 1 & 2 & 0 \\ 0 & 0 & 1 \end{bmatrix}
$$

The last row is $[0 \ 0 \mid 1]$, which says $0 = 1$. That contradiction makes the system inconsistent, so $\mathbf{v} \notin \text{Col}(A)$.

<br/>

## **Row space** {#row-space-row-空間}

### **Definition** {#定義-1}

The **row space** of $A$ is the span of its rows. If the rows of $A$ are $\mathbf{r}_1, \mathbf{r}_2, \ldots, \mathbf{r}_m$, regarded as row vectors, then

$$
\text{Row}(A) = \text{Span}\{\mathbf{r}_1, \mathbf{r}_2, \ldots, \mathbf{r}_m\}
$$

Identifying row vectors with their transposes, we can also write $\text{Row}(A) = \text{Col}(A^T)$.

### **Row reduction preserves the row space** {#row-space-的重要性質}

The row space has a useful invariance.

> **Theorem.** Row reduction leaves the row space unchanged.

Thus $A$ and its RREF $R$ have the same row space. The nonzero rows of $R$ form a basis for $\text{Row}(A)$.

<br/>

## **The four fundamental subspaces** {#矩陣的四大基本子空間-the-four-fundamental-subspaces}

Every $m \times n$ matrix $A$ has four fundamental subspaces, whose dimensions are related.

| Subspace | Definition | Ambient space | Dimension |
| :------------------------------------- | :---------------------------------- | :------------- | :------------------- |
| **Column space** $\text{Col}(A)$ | Span of the columns of $A$ | $\mathbb{R}^m$ | $\text{rank}(A)$ |
| **Row space** $\text{Row}(A)$ | Span of the rows of $A$ | $\mathbb{R}^n$ | $\text{rank}(A)$ |
| **Null space** $\text{Null}(A)$ | Solution set of $A\mathbf{x} = \mathbf{0}$ | $\mathbb{R}^n$ | $n - \text{rank}(A)$ |
| **Left null space** $\text{Null}(A^T)$ | Solution set of $A^T\mathbf{y} = \mathbf{0}$ | $\mathbb{R}^m$ | $m - \text{rank}(A)$ |

### **How the dimensions fit together** {#維度關係總整理}

Let $A$ be an $m \times n$ matrix, and write $r = \text{rank}(A)$.

$$
\begin{aligned}
\dim(\text{Col}(A)) &= r \\
\dim(\text{Row}(A)) &= r \\
\dim(\text{Null}(A)) &= n - r \\
\dim(\text{Null}(A^T)) &= m - r
\end{aligned}
$$

In particular, the dimensions add up as follows.

$$
\colorbox{yellow}{$\dim(\text{Col}(A)) + \dim(\text{Null}(A)) = n$}
$$

$$
\colorbox{yellow}{$\dim(\text{Row}(A)) + \dim(\text{Null}(A^T)) = m$}
$$

These are the rank–nullity theorem applied to the matrix and to its transpose.

<br/>

<br/>
