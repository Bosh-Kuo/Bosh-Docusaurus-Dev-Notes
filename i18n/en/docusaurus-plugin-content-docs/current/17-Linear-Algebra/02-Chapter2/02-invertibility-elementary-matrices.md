---
title: Invertibility and Elementary Matrices
sidebar_label: "2-3 Invertibility and Elementary Matrices"
description: How elementary matrices represent row operations, why they are invertible, and how their product captures the reduction PA = R.
last_update:
  date: 2025-12-21
keywords:
  [
    "Linear Algebra",
    "Elementary Matrix",
    "Elementary Row Operations",
    "Row Equivalence",
    "RREF",
    "Invertibility",
    "Matrix Multiplication",
    "Matrix Inverse",
    "Row Reduction",
  ]
tags: [Linear Algebra]
---

:::note
These notes follow **Elementary Linear Algebra (Pearson New International Edition)**. This page covers **Section 2-3, Invertibility and Elementary Matrices**.
:::

## **Elementary Row Operations** {#基本列運算-elementary-row-operations}

When solving a system of linear equations, we often use **elementary row operations** to reduce its augmented matrix to reduced row echelon form (RREF). There are three types.

### **The Three Elementary Row Operations** {#三種基本列運算}

| Type | Operation | Notation | What it does |
| :--: | :----------------------- | :-----------------------: | :-------------------------------- |
| I | Row interchange | $R_i \leftrightarrow R_j$ | Swap rows $i$ and $j$. |
| II | Row scaling | $kR_i \to R_i$ | Multiply row $i$ by a nonzero scalar $k$. |
| III | Row replacement | $R_i + kR_j \to R_i$ | Add $k$ times row $j$ to row $i$, with $i \neq j$. |

All three operations are **reversible**. Another operation of the same type undoes each one.

:::info Thinking about row operations
Each row operation corresponds to a step we can take directly on the equations without changing their solutions.

- **Row interchange** swaps the order of two equations.
- **Row scaling** multiplies both sides of an equation by the same nonzero scalar.
- **Row replacement** adds a multiple of one equation to another.

So the reduced augmented matrix represents a system with the same solution set as the original one.
:::

<br/>

## **Elementary Matrices** {#基本矩陣-elementary-matrices}

The idea this section hinges on is that **every elementary row operation can be written as matrix multiplication**.

### **Definition** {#定義}

An **elementary matrix** is the result of applying **one** elementary row operation to the identity matrix $I_n$.

$$
\colorbox{yellow}{$E = \text{(apply one elementary row operation to } I_n \text{)}$}
$$

### **The Three Types of Elementary Matrices** {#三種基本矩陣}

Each type of row operation gives us a type of elementary matrix.

**Type I — Row interchange**

Apply $R_1 \leftrightarrow R_2$ to $I_3$.

$$
E_1 = \begin{bmatrix} 0 & 1 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 1 \end{bmatrix}
$$

**Type II — Row scaling**

Apply $3R_2 \to R_2$ to $I_3$.

$$
E_2 = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 3 & 0 \\ 0 & 0 & 1 \end{bmatrix}
$$

**Type III — Row replacement**

Apply $R_1 + 4R_3 \to R_1$ to $I_3$.

$$
E_3 = \begin{bmatrix} 1 & 0 & 4 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}
$$

<br/>

## **How Elementary Matrices Represent Row Operations** {#基本矩陣與列運算的對應-correspondence-between-elementary-matrices-and-row-operations}

### **The Main Theorem** {#核心定理}

:::tip Left-Multiply = Row Operation

Multiplying $A$ **on the left** by the elementary matrix $E$ applies the **corresponding row operation** to $A$. That gives us one way to describe and keep track of all three types of row operations.
:::

**Theorem.** Let $E$ be the elementary matrix obtained by applying an elementary row operation $\mathcal{R}$ to $I_n$, and let $A$ be any $n \times m$ matrix. Then

$$
EA = \text{(the result of applying } \mathcal{R} \text{ to } A \text{)}
$$

**Worked check**

Let $A = \begin{bmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \\ 7 & 8 & 9 \end{bmatrix}$. Applying $R_1 \leftrightarrow R_2$ to $A$ gives $\begin{bmatrix} 4 & 5 & 6 \\ 1 & 2 & 3 \\ 7 & 8 & 9 \end{bmatrix}$.

Now check whether $E_1 A$ gives the same result.

$$
E_1 A = \begin{bmatrix} 0 & 1 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 1 \end{bmatrix} \begin{bmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \\ 7 & 8 & 9 \end{bmatrix} = \begin{bmatrix} 4 & 5 & 6 \\ 1 & 2 & 3 \\ 7 & 8 & 9 \end{bmatrix} \;\checkmark
$$

![An elementary matrix applying a row operation by left multiplication](@site/docs/17-Linear-Algebra/02-Chapter2/assets/elementary-matrix-operation.svg)

The animation shows how multiplying by $E$ on the left applies the row operation to $A$.

<br/>

## **Invertibility of Elementary Matrices** {#基本矩陣的可逆性-invertibility-of-elementary-matrices}

### **Theorem — Every Elementary Matrix Is Invertible** {#定理基本矩陣皆可逆}

Every elementary matrix is invertible. Its inverse is the elementary matrix for the operation that undoes it, which is of the same type.

| Elementary matrix $E$ | Row operation | Reverse operation | Inverse $E^{-1}$ |
| :----------: | :-----------------------: | :-----------------------: | :-------------------------: |
|    Type I    | $R_i \leftrightarrow R_j$ | $R_i \leftrightarrow R_j$ |        $E^{-1} = E$         |
| Type II | $kR_i \to R_i$ | $\frac{1}{k}R_i \to R_i$ | Replace $k$ with $\frac{1}{k}$. |
| Type III | $R_i + kR_j \to R_i$ | $R_i - kR_j \to R_i$ | Replace $k$ with $-k$. |

**Examples**

$$
E_2 = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 3 & 0 \\ 0 & 0 & 1 \end{bmatrix} \implies E_2^{-1} = \begin{bmatrix} 1 & 0 & 0 \\ 0 & \frac{1}{3} & 0 \\ 0 & 0 & 1 \end{bmatrix}
$$

$$
E_3 = \begin{bmatrix} 1 & 0 & 4 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix} \implies E_3^{-1} = \begin{bmatrix} 1 & 0 & -4 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}
$$

:::note A property of row-interchange matrices
A Type I elementary matrix is **self-inverse**, so $E^{-1} = E$. Swapping the same two rows twice puts them back where they started.

These matrices are a special case of **permutation matrices**.
:::

<br/>

## **Row Equivalence and Products of Elementary Matrices** {#列等價與基本矩陣乘積-row-equivalence-and-products-of-elementary-matrices}

### **Definition of Row Equivalence** {#定義列等價-row-equivalence}

Matrices $A$ and $B$ are **row equivalent**, written $A \sim B$, if we can obtain $B$ from $A$ by applying finitely many elementary row operations.

### **The Main Theorem — PA = R** {#核心定理pa--r}

:::tip The part I try to remember
Here's what I think is the most important result in this section.

**One invertible matrix $P$ can capture the combined effect of all the row operations.**

Suppose $k$ row operations reduce $A$ to its RREF $R$. If the operations correspond to $E_1, E_2, \ldots, E_k$, respectively, then

$$
\colorbox{yellow}{$E_k E_{k-1} \cdots E_2 E_1 A = R$}
$$

Set $P = E_k E_{k-1} \cdots E_2 E_1$. Then $P$ is invertible and

$$
\colorbox{yellow}{$PA = R$}
$$

In other words, reducing $A$ to RREF amounts to multiplying it on the left by a single invertible matrix $P$.
:::

Think of $P$ as the running product of the row operations. Each new operation adds a factor on the left. Each $E_i$ is invertible, so their product $P$ is invertible, too.

![A sequence of elementary row operations represented by PA = R](@site/docs/17-Linear-Algebra/02-Chapter2/assets/pa-equals-r.svg)

The diagram takes $A$ through the row operations $E_1, E_2, \ldots, E_k$ to its RREF $R$. Left multiplication by $P$ does the same thing in one product.
