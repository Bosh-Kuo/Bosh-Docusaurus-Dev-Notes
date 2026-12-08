---
title: Dimensions of the Subspaces of a Matrix
sidebar_label: "4-3 Dimensions of Matrix Subspaces"
description: "Find bases for the row space, column space, and null space of a matrix, and see why the row and column dimensions both equal the rank."
last_update:
  date: 2025-12-27
keywords:
  [
    "Linear Algebra",
    "Row Space",
    "Column Space",
    "Null Space",
    "Rank",
    "Nullity",
    "Dimension",
    "Fundamental Subspaces",
    "Row Rank",
    "Column Rank",
  ]
tags: [Linear Algebra]
---

:::note
These notes draw on **Elementary Linear Algebra (Pearson New International Edition)**. This article covers **Chapter 4-3, The Dimension of Subspaces Associated with a Matrix**.
:::

## **The fundamental subspaces of a matrix** {#矩陣相關的基本子空間-fundamental-subspaces-of-a-matrix}

Several important subspaces come from any matrix $A$. Let $A$ be an $m \times n$ matrix with $m$ rows and $n$ columns.

:::info Review: the subspace definitions
For the full definitions of the row space, column space, and null space, see [Chapter 4-1, Subspaces](./01-subspaces.md).
:::

### **Row space** {#row-space-row-空間}

The **row space** of $A$ is the subspace spanned by its rows.

$$
\text{Row}(A) = \text{Span}\{\text{row}_1(A), \text{row}_2(A), \ldots, \text{row}_m(A)\}
$$

Each row has $n$ components, so the row space is a subspace of $\mathbb{R}^n$.

### **Column space** {#column-space-column-空間}

The **column space** of $A$ is the subspace spanned by its columns.

$$
\text{Col}(A) = \text{Span}\{\text{col}_1(A), \text{col}_2(A), \ldots, \text{col}_n(A)\}
$$

Each column has $m$ components, so the column space is a subspace of $\mathbb{R}^m$.

### **Null space** {#null-space-零空間}

The **null space** is the set of all vectors that satisfy $A\mathbf{x} = \mathbf{0}$.

$$
\text{Null}(A) = \{\mathbf{x} \in \mathbb{R}^n : A\mathbf{x} = \mathbf{0}\}
$$

Since $\mathbf{x}$ has $n$ components, the null space is a subspace of $\mathbb{R}^n$.

### **The four subspaces at a glance** {#四大基本子空間總覽}

Here is how the dimensions of the four fundamental subspaces are related for an $m \times n$ matrix $A$.

| Subspace | Ambient space | Dimension |
| :----------------- | :------------- | :--------------------------------------------------------------- |
| $\text{Col}(A)$    | $\mathbb{R}^m$ | $\text{rank}(A)$                                                 |
| $\text{Null}(A)$   | $\mathbb{R}^n$ | $\text{nullity}(A) = n - \text{rank}(A)$                         |
| $\text{Row}(A)$    | $\mathbb{R}^n$ | $\text{rank}(A)$                                                 |
| $\text{Null}(A^T)$ | $\mathbb{R}^m$ | $m - \text{rank}(A)$ since $\text{rank}(A) = \text{rank}(A^T)$ |

:::info Review: rank and nullity
For the definitions and the rank–nullity theorem, see [Chapter 1-4, Gaussian elimination](../01-Chapter1/04-gaussian-elimination.md#秩-rank-與零度-nullity).
:::

<br/>

## **Finding bases for the row and column spaces** {#求-row-space-與-column-space-的基底}

### **A basis for the row space** {#row-space-的基底}

To find a basis for the row space, use **row echelon form (REF)** or **reduced row echelon form (RREF)**.

> **Theorem.** A matrix $A$ and a row echelon form $R$ obtained from it have the same row space.
> $$\text{Row}(A) = \text{Row}(R)$$

:::tip Why elementary row operations preserve the row space

Consider the three elementary row operations.

1. **Row interchange** ($R_i \leftrightarrow R_j$). Swapping rows changes their order but leaves the spanning vectors and their span the same.

2. **Row scaling** ($R_i \to cR_i$ with $c \neq 0$). Multiplying a row by a nonzero scalar preserves its span, since $\text{Span}\{\mathbf{v}\} = \text{Span}\{c\mathbf{v}\}$ when $c \neq 0$. It therefore preserves the span of all the rows.

3. **Row addition** ($R_i \to R_i + cR_j$). Suppose the original rows are $\mathbf{r}_1, \ldots, \mathbf{r}_m$. After the operation the rows are $\mathbf{r}_1, \ldots, \mathbf{r}_i + c\mathbf{r}_j, \ldots, \mathbf{r}_m$.
   - **The old rows span the new row.** The new row $\mathbf{r}_i + c\mathbf{r}_j$ is a linear combination of the original rows.
   - **The new rows span the old row.** The identity $\mathbf{r}_i = (\mathbf{r}_i + c\mathbf{r}_j) - c\mathbf{r}_j$ expresses the old row in terms of the new ones.
   - The two sets of rows therefore have the same span.

Take the **nonzero rows** of any row echelon form to get a basis for the row space.
:::

**Example.** Let $A = \begin{bmatrix} 1 & 2 & -1 & 3 \\ 2 & 4 & 0 & 2 \\ 1 & 2 & 1 & -1 \end{bmatrix}$.

Reduce it to RREF.

$$
A \xrightarrow{\text{RREF}} \begin{bmatrix} 1 & 2 & 0 & 1 \\ 0 & 0 & 1 & -2 \\ 0 & 0 & 0 & 0 \end{bmatrix}
$$

A basis for the row space is $\left\{ \begin{bmatrix} 1 \\ 2 \\ 0 \\ 1 \end{bmatrix}, \begin{bmatrix} 0 \\ 0 \\ 1 \\ -2 \end{bmatrix} \right\}$, with the rows written as column vectors.

Thus $\dim(\text{Row}(A)) = 2$.

### **A basis for the column space** {#column-space-的基底}

Use the **pivot columns** to find a basis for the column space.

> **Theorem.** If $A \xrightarrow{\text{RREF}} R$, the columns of $A$ corresponding to the **pivot columns** of $R$ form a basis for $\text{Col}(A)$.

:::warning Use the original columns
Take the columns from the **original matrix $A$**. Row reduction can change the column space.

Read the pivot positions from the RREF and take the corresponding vectors from the original matrix.
:::

**Example, continued.**

The RREF has pivots in columns 1 and 3.

The corresponding columns of $A$ give the basis $\left\{ \begin{bmatrix} 1 \\ 2 \\ 1 \end{bmatrix}, \begin{bmatrix} -1 \\ 0 \\ 1 \end{bmatrix} \right\}$ for the column space.

Thus $\dim(\text{Col}(A)) = 2$.

### **Example. Does a set of vectors form a basis for the null space?** {#範例判斷向量集合是否為-null-space-的基底}

Let $A = \begin{bmatrix} 1 & 3 & 2 & 1 & 0 \\ 2 & 6 & 5 & 0 & 4 \\ 1 & 3 & 3 & -1 & 4 \\ 5 & 15 & 12 & 1 & 8 \end{bmatrix}$ and $B = \left\{ \begin{bmatrix} -3 \\ 1 \\ 0 \\ 0 \\ 0 \end{bmatrix}, \begin{bmatrix} -5 \\ 0 \\ 2 \\ 1 \\ 0 \end{bmatrix}, \begin{bmatrix} 8 \\ 0 \\ -4 \\ 0 \\ 1 \end{bmatrix} \right\}$.

Decide whether $B$ is a basis for $\text{Null}(A)$.

**Solution**

To check whether $B$ is a basis for $\text{Null}(A)$, answer two questions.

1. Are all the vectors in $B$ members of $\text{Null}(A)$?
2. Does the number of vectors in $B$ equal $\dim(\text{Null}(A))$, and is $B$ linearly independent?

**Step 1. Compute $\text{nullity}(A)$.**

Reduce $A$ to RREF.

$$
A \xrightarrow{\text{RREF}} R = \begin{bmatrix} 1 & 3 & 0 & 5 & -8 \\ 0 & 0 & 1 & -2 & 4 \\ 0 & 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 & 0 \end{bmatrix}
$$

- The pivot columns are 1 and 3, so $\text{rank}(A) = 2$.
- The matrix $A$ has $n = 5$ columns.
- $\text{nullity}(A) = n - \text{rank}(A) = 5 - 2 = 3$

**Step 2. Verify that $B \subseteq \text{Null}(A)$.**

Check that each vector $\mathbf{v}$ in $B$ satisfies $A\mathbf{v} = \mathbf{0}$. You can verify this directly by multiplying.

**Step 3. Decide whether $B$ is a basis.**

Put the pieces together.

- The set $B$ has three vectors, which agrees with $\dim(\text{Null}(A)) = 3$.
- $B \subseteq \text{Null}(A)$
- The vectors in $B$ are linearly independent. Each has a nonzero component in a position where the other two have zero.

> Recall the [shortcut for checking a basis](./02-basis-and-dimension.md#基底的定義-definition-of-basis). Once the number of vectors matches the dimension, it is enough to show either that the vectors are linearly independent or that $B$ spans $\text{Null}(A)$.

**Conclusion.** The set $B$ is a basis for $\text{Null}(A)$.

<br/>

## **How the row and column dimensions are related** {#row-space-與-column-space-的維度關係}

In the earlier example, $\dim(\text{Row}(A)) = \dim(\text{Col}(A)) = 2$. The two dimensions agree for every matrix.

### **Row Rank = Column Rank**

> **Theorem.** For any matrix $A$, the row space and the column space have equal dimension.
>
> $$\colorbox{yellow}{$\dim(\text{Row}(A)) = \dim(\text{Col}(A)) = \text{rank}(A)$}$$

**Proof sketch**

Let $R$ be the RREF of $A$ and suppose it has $r$ pivots.

1. **Rows.** The matrix $R$ has $r$ nonzero rows. Since $\text{Row}(A) = \text{Row}(R)$, we have $\dim(\text{Row}(A)) = r$.
2. **Columns.** The matrix $R$ has $r$ pivot columns. Their counterparts in $A$ form a basis for the column space, so $\dim(\text{Col}(A)) = r$.

Therefore $\dim(\text{Row}(A)) = \dim(\text{Col}(A)) = r = \text{rank}(A)$. ∎

If we identify row vectors with their transposes, the row space of $A^T$ is the column space of $A$, and the column space of $A^T$ is the row space of $A$. This gives $\text{rank}(A) = \text{rank}(A^T)$. In other words, **transposing preserves rank**.

<br/>

## **How the row and column spaces differ** {#row-space-與-column-space-的關鍵差異}

:::tip Equal dimension can describe different spaces
The equation $\dim(\text{Row}(A)) = \dim(\text{Col}(A)) = \text{rank}(A)$ tells us how large the spaces are. They can still consist of different vectors.

For an $m \times n$ matrix $A$:

- The **row space** sits inside $\mathbb{R}^n$ because each row has $n$ components.
- The **column space** sits inside $\mathbb{R}^m$ because each column has $m$ components.

When $m \neq n$, the ambient spaces even have different dimensions.

For example, suppose $A$ is a $3 \times 5$ matrix.

- Row Space $\subseteq \mathbb{R}^5$
- Column Space $\subseteq \mathbb{R}^3$

If the rank is two, both subspaces are two-dimensional. One sits inside $\mathbb{R}^5$ and the other sits inside $\mathbb{R}^3$.
:::

The figure illustrates this for a $3 \times 4$ matrix. Its row space and column space have the same dimension but live in different ambient spaces.

![The row and column spaces of a rectangular matrix in their respective ambient spaces](@site/docs/17-Linear-Algebra/04-Chapter4/assets/row-col-space-different-ambient.svg)

<br/>

## **Putting it all together** {#範例綜合應用}

### **Find the dimensions and bases of the matrix subspaces** {#完整分析矩陣的子空間維度}

Let $A = \begin{bmatrix} 1 & 2 & 0 & 1 \\ 2 & 4 & 1 & 0 \\ 0 & 0 & 1 & -2 \end{bmatrix}$.

**Step 1. Find the RREF.**

$$
A \xrightarrow{\text{RREF}} \begin{bmatrix} 1 & 2 & 0 & 1 \\ 0 & 0 & 1 & -2 \\ 0 & 0 & 0 & 0 \end{bmatrix}
$$

**Step 2. Read off the rank.**

There are two pivots, at positions (1, 1) and (2, 3).

$$\text{rank}(A) = 2$$

**Step 3. Compute the nullity.**

The matrix has $n = 4$ columns. Apply the rank–nullity theorem.

$$\text{nullity}(A) = n - \text{rank}(A) = 4 - 2 = 2$$

**Step 4. Find a basis for the row space.**

Take the nonzero rows of the RREF.

$$\text{Basis for the row space} = \left\{ \begin{bmatrix} 1 \\ 2 \\ 0 \\ 1 \end{bmatrix}, \begin{bmatrix} 0 \\ 0 \\ 1 \\ -2 \end{bmatrix} \right\}$$

**Step 5. Find a basis for the column space.**

Take columns 1 and 3 of the original matrix $A$, corresponding to the pivot columns.

$$\text{Basis for the column space} = \left\{ \begin{bmatrix} 1 \\ 2 \\ 0 \end{bmatrix}, \begin{bmatrix} 0 \\ 1 \\ 1 \end{bmatrix} \right\}$$

**Step 6. Find a basis for the null space.**

Use the RREF to solve $A\mathbf{x} = \mathbf{0}$ with free variables $x_2 = s$ and $x_4 = t$.

$$
\mathbf{x} = \begin{bmatrix} -2s - t \\ s \\ 2t \\ t \end{bmatrix} = s\begin{bmatrix} -2 \\ 1 \\ 0 \\ 0 \end{bmatrix} + t\begin{bmatrix} -1 \\ 0 \\ 2 \\ 1 \end{bmatrix}
$$

$$\text{Basis for the null space} = \left\{ \begin{bmatrix} -2 \\ 1 \\ 0 \\ 0 \end{bmatrix}, \begin{bmatrix} -1 \\ 0 \\ 2 \\ 1 \end{bmatrix} \right\}$$

**Check.** $\dim(\text{Row}(A)) = \dim(\text{Col}(A)) = \text{rank}(A) = 2$ ✓

<br/>
