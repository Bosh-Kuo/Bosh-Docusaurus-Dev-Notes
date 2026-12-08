---
title: Matrix Representations of Linear Operators
sidebar_label: "4-5 Matrix Representations of Linear Operators"
description: "Represent a linear operator in a chosen basis, derive the change-of-basis formula, and see why similar matrices describe the same transformation."
last_update:
  date: 2025-12-28
keywords:
  [
    "Linear Algebra",
    "Linear Operator",
    "Matrix Representation",
    "Change of Basis",
    "Similar Matrices",
    "Linear Transformations",
    "Linear Maps",
    "Standard Matrix",
    "Basis Matrix",
    "Similarity",
  ]
tags: [Linear Algebra]
---

:::note
These notes draw on **Elementary Linear Algebra (Pearson New International Edition)**. This article covers **Chapter 4-5, Matrix Representations of Linear Operators**.
:::

## **Linear operators** {#線性算子-linear-operator}

### **Definition** {#定義}

A linear transformation has a special name when its domain and codomain are the same vector space.

> A **linear operator** is a linear transformation $T: V \to V$ from a vector space $V$ back to $V$ itself.

Here are some familiar examples.

| Operator | What it does | Example |
| --------------------- | -------------------------- | --------------------------------------- |
| **Rotation** | Turns each vector through an angle about the origin | A rotation in $\mathbb{R}^2$ through $\theta$ degrees |
| **Reflection** | Reflects a vector across a line or plane | Reflection across the $x$-axis |
| **Scaling** | Stretches or shrinks vectors | Doubling every vector |
| **Shear** | Slants the space along a chosen direction | A shear in the $x$ direction |
| **Projection** | Sends vectors onto a subspace | Projection onto a plane |

:::info An operator acts within one space
The name **linear operator** emphasizes that the transformation takes vectors from a space and sends them back into that same space.

Since the input and output belong to the same space, it makes sense to apply the operator repeatedly, as in $T^2 = T \circ T$, and to talk about its eigenvalues and eigenvectors.
:::

<br/>

## **How can we represent a linear operator with a matrix?** {#核心問題如何用矩陣表示線性算子}

### **Review of the standard matrix** {#回顧標準矩陣}

Using standard coordinates for both the input and the output, we can represent every linear transformation $T: \mathbb{R}^n \to \mathbb{R}^m$ by an $m \times n$ matrix $A$.

$$
T(\mathbf{x}) = A\mathbf{x}
$$

This is the **standard matrix** of $T$. Its columns are $T(\mathbf{e}_1), T(\mathbf{e}_2), \ldots, T(\mathbf{e}_n)$, the images of the standard basis vectors $\{\mathbf{e}_1, \ldots, \mathbf{e}_n\}$.

### **What if we choose a different basis?** {#新問題}

> If we choose a **nonstandard basis** $\mathcal{B}$, which matrix represents the operator $T$?

A vector can have different coordinate columns in different bases. In the same way, **the same operator can have different matrix representations**.

We write $[T]_\mathcal{B}$ for the matrix of the operator relative to $\mathcal{B}$.

<br/>

## **Building [T]\_B in three steps** {#建構-t_b-的三步驟}

Let's find the matrix of an operator in a chosen basis by working through a concrete example.

### **Example. Reflection** {#範例反射變換}

Let $T: \mathbb{R}^2 \to \mathbb{R}^2$ be reflection across the line $y = x$.

The standard matrix of $T$ is

$$
A = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}
$$

You can check this on the standard basis: $T\begin{bmatrix} 1 \\ 0 \end{bmatrix} = \begin{bmatrix} 0 \\ 1 \end{bmatrix}$ and $T\begin{bmatrix} 0 \\ 1 \end{bmatrix} = \begin{bmatrix} 1 \\ 0 \end{bmatrix}$.

Let $\mathcal{B} = \left\{ \mathbf{b}_1 = \begin{bmatrix} 1 \\ 1 \end{bmatrix}, \mathbf{b}_2 = \begin{bmatrix} 1 \\ -1 \end{bmatrix} \right\}$ be another basis of $\mathbb{R}^2$.

**Goal.** Find $[T]_\mathcal{B}$.

The figure illustrates the geometry of the reflection and the results of the three calculation steps.

![Reflection across y = x and its matrix in a basis aligned with the reflection](@site/docs/17-Linear-Algebra/04-Chapter4/assets/reflection-example.svg)

### **Step 1. Apply the operator in standard coordinates** {#step-1在原座標系做變換}

First, compute the images of the basis vectors $\mathbf{b}_1, \mathbf{b}_2$ under $T$. Both the inputs and the outputs here are in **standard coordinates**.

$$
T(\mathbf{b}_1) = A \mathbf{b}_1 = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix} \begin{bmatrix} 1 \\ 1 \end{bmatrix} = \begin{bmatrix} 1 \\ 1 \end{bmatrix}
$$

$$
T(\mathbf{b}_2) = A \mathbf{b}_2 = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix} \begin{bmatrix} 1 \\ -1 \end{bmatrix} = \begin{bmatrix} -1 \\ 1 \end{bmatrix}
$$

**Geometric interpretation**

- The vector $\mathbf{b}_1 = \begin{bmatrix} 1 \\ 1 \end{bmatrix}$ lies on $y=x$, so reflection leaves it fixed: $T(\mathbf{b}_1) = \mathbf{b}_1$.
- The vector $\mathbf{b}_2 = \begin{bmatrix} 1 \\ -1 \end{bmatrix}$ is perpendicular to $y=x$, so reflection reverses it: $T(\mathbf{b}_2) = -\mathbf{b}_2$.

### **Step 2. Convert T(b_i) to B coordinates** {#step-2把-tb_i-轉成-b-座標}

Now write $T(\mathbf{b}_1)$ and $T(\mathbf{b}_2)$ in $\mathcal{B}$ coordinates.

Recall the [formula for a coordinate vector](./04-coordinate-systems.md#理論公式).

$$
\colorbox{yellow}{$[\mathbf{v}]_\mathcal{B} = P_\mathcal{B}^{-1} \mathbf{v}$}
$$

The matrix $P_\mathcal{B} = [\mathbf{b}_1 \ \mathbf{b}_2] = \begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix}$ is the **basis matrix**.

**Compute $P_\mathcal{B}^{-1}$.**

$$
P_\mathcal{B}^{-1} = \frac{1}{(1)(-1) - (1)(1)} \begin{bmatrix} -1 & -1 \\ -1 & 1 \end{bmatrix} = \frac{1}{-2} \begin{bmatrix} -1 & -1 \\ -1 & 1 \end{bmatrix} = \begin{bmatrix} 1/2 & 1/2 \\ 1/2 & -1/2 \end{bmatrix}
$$

**Convert $T(\mathbf{b}_1)$ and $T(\mathbf{b}_2)$ to $\mathcal{B}$ coordinates.**

$$
[T(\mathbf{b}_1)]_\mathcal{B} = P_\mathcal{B}^{-1} T(\mathbf{b}_1) = \begin{bmatrix} 1/2 & 1/2 \\ 1/2 & -1/2 \end{bmatrix} \begin{bmatrix} 1 \\ 1 \end{bmatrix} = \begin{bmatrix} 1 \\ 0 \end{bmatrix}
$$

$$
[T(\mathbf{b}_2)]_\mathcal{B} = P_\mathcal{B}^{-1} T(\mathbf{b}_2) = \begin{bmatrix} 1/2 & 1/2 \\ 1/2 & -1/2 \end{bmatrix} \begin{bmatrix} -1 \\ 1 \end{bmatrix} = \begin{bmatrix} 0 \\ -1 \end{bmatrix}
$$

**Check the results.**

- The coordinate vector $[T(\mathbf{b}_1)]_\mathcal{B} = \begin{bmatrix} 1 \\ 0 \end{bmatrix}$ says that $T(\mathbf{b}_1) = 1 \cdot \mathbf{b}_1 + 0 \cdot \mathbf{b}_2 = \mathbf{b}_1$. ✓
- The coordinate vector $[T(\mathbf{b}_2)]_\mathcal{B} = \begin{bmatrix} 0 \\ -1 \end{bmatrix}$ says that $T(\mathbf{b}_2) = 0 \cdot \mathbf{b}_1 + (-1) \cdot \mathbf{b}_2 = -\mathbf{b}_2$. ✓

### **Step 3. Assemble the matrix [T]\_B** {#step-3排成矩陣-t_b}

Put the resulting coordinate vectors into the **columns** of $[T]_\mathcal{B}$.

$$
\boxed{[T]_\mathcal{B} = \begin{bmatrix} [T(\mathbf{b}_1)]_\mathcal{B} & [T(\mathbf{b}_2)]_\mathcal{B} \end{bmatrix} = \begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}}
$$

:::tip A simpler way to see reflection
Here's the nice part. In the basis $\mathcal{B}$, the reflection matrix turns out to be **diagonal**.

This form is easier to read than the standard matrix $A = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$.

The diagonal entries $1$ and $-1$ tell us what the operator does to each basis direction.

- It leaves the $\mathbf{b}_1$ direction fixed by multiplying by 1.
- It reverses the $\mathbf{b}_2$ direction by multiplying by −1.

The right basis makes the action of the operator easier to see.
:::

<br/>

## **The general procedure for computing [T]\_B** {#歸納公式如何計算-t_b}

The example gives us a general procedure for computing $[T]_\mathcal{B}$.

### **The three-step procedure** {#三步驟方法}

Let $T: \mathbb{R}^n \to \mathbb{R}^n$ be a linear operator, let $\mathcal{B} = \{\mathbf{b}_1, \ldots, \mathbf{b}_n\}$ be an ordered basis, and let $A$ be the standard matrix of $T$.

| Step | Operation | Purpose |
| ---------- | --------------------------------------------------------------------------------------------------------------------------------- | ----------------------------- |
| **Step 1** | Compute $T(\mathbf{b}_i) = A \mathbf{b}_i$ | Apply the operator in standard coordinates |
| **Step 2** | Compute $[T(\mathbf{b}_i)]_\mathcal{B} = P_\mathcal{B}^{-1} T(\mathbf{b}_i)$ | Convert the result to $\mathcal{B}$ coordinates |
| **Step 3** | Assemble $[T]_\mathcal{B} = \begin{bmatrix} [T(\mathbf{b}_1)]_\mathcal{B} & \cdots & [T(\mathbf{b}_n)]_\mathcal{B} \end{bmatrix}$ | Use the coordinate vectors as columns |

<br/>

## **Using [T]\_B** {#如何使用-t_b}

We built $[T]_\mathcal{B}$ from the images of the basis vectors.

Now let's use $[T]_\mathcal{B}$ to transform any vector.

### **The coordinate formula** {#核心公式}

Once you have $[T]_\mathcal{B}$, you can compute the $\mathcal{B}$ coordinates of $T(\mathbf{v})$ for **any vector** $\mathbf{v} \in V$.

$$
\colorbox{yellow}{$[T(\mathbf{v})]_\mathcal{B} = [T]_\mathcal{B} \cdot [\mathbf{v}]_\mathcal{B}$}
$$

### **What the notation means** {#符號釐清}

| Symbol | Meaning | Type |
| ----------------------------- | ----------------------------------------------------- | ------------------------------------- |
| $[T]_\mathcal{B}$ | The **matrix representation** of $T$ relative to $\mathcal{B}$ | $n \times n$ matrix that applies the operator |
| $[\mathbf{v}]_\mathcal{B}$ | The **coordinate vector** of $\mathbf{v}$ in $\mathcal{B}$ | $n \times 1$ vector (input) |
| $[T(\mathbf{v})]_\mathcal{B}$ | The **coordinate vector** of $T(\mathbf{v})$ in $\mathcal{B}$ | $n \times 1$ vector (output) |

In plain terms, the $\mathcal{B}$ coordinates of $T(\mathbf{v})$ come from multiplying the $\mathcal{B}$ matrix of $T$ by the $\mathcal{B}$ coordinates of $\mathbf{v}$.

:::info What [T]\_B does
The matrix $[T]_\mathcal{B}$ lets you **apply $T$ directly in $\mathcal{B}$ coordinates**.

- Input $[\mathbf{v}]_\mathcal{B}$ is the vector $\mathbf{v}$ written in $\mathcal{B}$ coordinates.
- Output $[T(\mathbf{v})]_\mathcal{B}$ is the vector $T(\mathbf{v})$ written in $\mathcal{B}$ coordinates.
- Multiplication by $[T]_\mathcal{B}$ takes you from input to output.

The whole calculation stays in $\mathcal{B}$ coordinates, so there's no need to convert to standard coordinates.
:::

<br/>

## **Deriving [T]\_B = B^(-1) A B** {#公式推導t_b--b-1-a-b}

### **Look at the columns** {#觀察計算過程}

In the example, each column came from the following calculation.

$$
[T(\mathbf{b}_i)]_\mathcal{B} = P_\mathcal{B}^{-1} \cdot T(\mathbf{b}_i) = P_\mathcal{B}^{-1} \cdot A \cdot \mathbf{b}_i
$$

Now combine the result for every index $i$. Collect the basis vectors in the matrix $P_\mathcal{B}$.

$$
[T]_\mathcal{B} = \begin{bmatrix} [T(\mathbf{b}_1)]_\mathcal{B} & \cdots & [T(\mathbf{b}_n)]_\mathcal{B} \end{bmatrix} = P_\mathcal{B}^{-1} A \begin{bmatrix} \mathbf{b}_1 & \cdots & \mathbf{b}_n \end{bmatrix}
$$

Since $\begin{bmatrix} \mathbf{b}_1 & \cdots & \mathbf{b}_n \end{bmatrix} = P_\mathcal{B}$, this gives

$$
\boxed{[T]_\mathcal{B} = P_\mathcal{B}^{-1} A P_\mathcal{B}}
$$

If we use the shorter notation $B = P_\mathcal{B}$, the formula becomes

$$
\colorbox{yellow}{$[T]_\mathcal{B} = B^{-1} A B$}
$$

### **Check the formula on the reflection example** {#驗證範例的公式}

Use these matrices to check the result we found earlier.

$$
B = P_\mathcal{B} = \begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix}, \quad
B^{-1} = \begin{bmatrix} 1/2 & 1/2 \\ 1/2 & -1/2 \end{bmatrix}, \quad
A = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}
$$

$$
[T]_\mathcal{B} = B^{-1} A B = \begin{bmatrix} 1/2 & 1/2 \\ 1/2 & -1/2 \end{bmatrix} \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix} \begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix}
$$

First compute $AB$.

$$
AB = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix} \begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix} = \begin{bmatrix} 1 & -1 \\ 1 & 1 \end{bmatrix}
$$

Then compute $B^{-1}(AB)$.

$$
B^{-1} A B = \begin{bmatrix} 1/2 & 1/2 \\ 1/2 & -1/2 \end{bmatrix} \begin{bmatrix} 1 & -1 \\ 1 & 1 \end{bmatrix} = \begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix} \quad \checkmark
$$

The result agrees with the three-step procedure.

### **Recovering the standard matrix** {#反向公式}

Starting from $[T]_\mathcal{B} = B^{-1} A B$, we can also rearrange the formula.

$$
A = B \cdot [T]_\mathcal{B} \cdot B^{-1}
$$

Given the matrix $[T]_\mathcal{B}$ in a particular basis, you can recover the standard matrix $A$.

<br/>

## **Similar matrices** {#相似矩陣-similar-matrices}

### **Definition** {#定義-1}

Let $A$ and $B$ be square matrices of the same size. Suppose an invertible matrix $P$ satisfies

$$
B = P^{-1} A P
$$

Then $A$ and $B$ are **similar**, written $A \sim B$.

### **The geometry of similarity** {#相似矩陣的幾何意義}

The change-of-basis formula explains what similarity means geometrically.

> **Similar matrices represent the same linear operator in different bases.**

- The matrix $A$ is the standard matrix of $T$.
- The matrix $[T]_\mathcal{B} = B^{-1}AB$ represents $T$ relative to the basis $\mathcal{B}$.
- The two matrices are similar because they describe **the same transformation** from the perspective of different bases.

### **Properties of similar matrices** {#相似矩陣的性質}

Since similar matrices describe the same operator, they share several algebraic properties.

| Property | What stays the same |
| -------------- | ----------------------------------- |
| **Determinant** | $\det(A) = \det(B)$ |
| **Trace** | $\text{tr}(A) = \text{tr}(B)$ |
| **Rank** | $\text{rank}(A) = \text{rank}(B)$ |
| **Eigenvalues** | $A$ and $B$ have the same eigenvalues |
| **Invertibility** | $A$ is invertible $\Leftrightarrow$ $B$ is invertible |

:::info A preview of diagonalization
A central problem in linear algebra is finding a basis that makes an operator's matrix as simple as possible.

The goal of **diagonalization** is to find a basis in which $[T]_\mathcal{B}$ is diagonal.

In the reflection example, we happened to choose a basis that makes $[T]_\mathcal{B}$ diagonal.
:::

<br/>

## **The images of the basis vectors determine the operator** {#知道基底的輸出就知道整個變換}

The formula $[T]_\mathcal{B} = B^{-1}AB$ raises another question.

:::tip How much information determines a linear map?
Suppose $T$ is **unknown** and all we know is where $T$ sends a few vectors.

$$
T(\mathbf{b}_1) = \mathbf{u}_1, \quad T(\mathbf{b}_2) = \mathbf{u}_2, \quad T(\mathbf{b}_3) = \mathbf{u}_3
$$

Can we determine $T$ completely?

**Yes**, provided the input vectors span the space. The simplest case is when they form a basis.

> The vectors $\{\mathbf{b}_1, \mathbf{b}_2, \mathbf{b}_3\}$ form a **basis**.

**Why does this work?**

Think of the basis as the skeleton of the space. Once you know where those vectors go, linearity tells you where every other vector goes.

In detail, any vector $\mathbf{v}$ can be written as the linear combination $\mathbf{v} = c_1\mathbf{b}_1 + c_2\mathbf{b}_2 + c_3\mathbf{b}_3$.

Since $T$ is linear,

$$
T(\mathbf{v}) = c_1 T(\mathbf{b}_1) + c_2 T(\mathbf{b}_2) + c_3 T(\mathbf{b}_3) = c_1 \mathbf{u}_1 + c_2 \mathbf{u}_2 + c_3 \mathbf{u}_3
$$

Once we know where $T$ sends the basis vectors, we've pinned down $T$ completely.
:::

### **Example. Recover a matrix from the images of basis vectors** {#範例從基底的輸出反求變換矩陣}

Let $T: \mathbb{R}^2 \to \mathbb{R}^2$ be an **unknown** linear operator and $\mathcal{B} = \left\{ \mathbf{b}_1 = \begin{bmatrix} 1 \\ 2 \end{bmatrix}, \mathbf{b}_2 = \begin{bmatrix} 3 \\ 5 \end{bmatrix} \right\}$ be a basis of $\mathbb{R}^2$.

We know the following images.

$$
T(\mathbf{b}_1) = \begin{bmatrix} 2 \\ 1 \end{bmatrix}, \quad T(\mathbf{b}_2) = \begin{bmatrix} 0 \\ 3 \end{bmatrix}
$$

**Goal.** Find the standard matrix $A$ of $T$.

**Solution**

**Step 1. Find $[T]_\mathcal{B}$.**

Convert $T(\mathbf{b}_1)$ and $T(\mathbf{b}_2)$ to $\mathcal{B}$ coordinates.

$$
B = P_\mathcal{B} = \begin{bmatrix} 1 & 3 \\ 2 & 5 \end{bmatrix}
$$

Compute $B^{-1}$ with the inverse formula for a $2 \times 2$ matrix.

$$
B^{-1} = \frac{1}{(1)(5) - (3)(2)} \begin{bmatrix} 5 & -3 \\ -2 & 1 \end{bmatrix} = \frac{1}{-1} \begin{bmatrix} 5 & -3 \\ -2 & 1 \end{bmatrix} = \begin{bmatrix} -5 & 3 \\ 2 & -1 \end{bmatrix}
$$

$$
[T(\mathbf{b}_1)]_\mathcal{B} = B^{-1} T(\mathbf{b}_1) = \begin{bmatrix} -5 & 3 \\ 2 & -1 \end{bmatrix} \begin{bmatrix} 2 \\ 1 \end{bmatrix} = \begin{bmatrix} -7 \\ 3 \end{bmatrix}
$$

$$
[T(\mathbf{b}_2)]_\mathcal{B} = B^{-1} T(\mathbf{b}_2) = \begin{bmatrix} -5 & 3 \\ 2 & -1 \end{bmatrix} \begin{bmatrix} 0 \\ 3 \end{bmatrix} = \begin{bmatrix} 9 \\ -3 \end{bmatrix}
$$

Put the coordinate columns together.

$$
[T]_\mathcal{B} = \begin{bmatrix} -7 & 9 \\ 3 & -3 \end{bmatrix}
$$

**Step 2. Recover the standard matrix A.**

$$
A = B \cdot [T]_\mathcal{B} \cdot B^{-1}
$$

First compute $B \cdot [T]_\mathcal{B}$.

$$
B \cdot [T]_\mathcal{B} = \begin{bmatrix} 1 & 3 \\ 2 & 5 \end{bmatrix} \begin{bmatrix} -7 & 9 \\ 3 & -3 \end{bmatrix} = \begin{bmatrix} -7+9 & 9-9 \\ -14+15 & 18-15 \end{bmatrix} = \begin{bmatrix} 2 & 0 \\ 1 & 3 \end{bmatrix}
$$

Then multiply on the right by $B^{-1}$.

$$
A = \begin{bmatrix} 2 & 0 \\ 1 & 3 \end{bmatrix} \begin{bmatrix} -5 & 3 \\ 2 & -1 \end{bmatrix} = \begin{bmatrix} -10 & 6 \\ 1 & 0 \end{bmatrix}
$$

**Check.** Verify $A \mathbf{b}_1 = T(\mathbf{b}_1)$.

$$
A \mathbf{b}_1 = \begin{bmatrix} -10 & 6 \\ 1 & 0 \end{bmatrix} \begin{bmatrix} 1 \\ 2 \end{bmatrix} = \begin{bmatrix} -10 + 12 \\ 1 + 0 \end{bmatrix} = \begin{bmatrix} 2 \\ 1 \end{bmatrix} = T(\mathbf{b}_1) \quad \checkmark
$$

<br/>

## **Example. Compute [T]\_B in a nonstandard basis** {#範例計算-t_b非標準基底}

Let $T: \mathbb{R}^3 \to \mathbb{R}^3$ be a linear operator with the following standard matrix.

$$
A = \begin{bmatrix} 1 & 2 & 0 \\ 0 & 1 & 1 \\ 1 & 0 & 1 \end{bmatrix}
$$

Use the basis $\mathcal{B} = \left\{ \mathbf{b}_1 = \begin{bmatrix} 1 \\ 0 \\ 0 \end{bmatrix}, \mathbf{b}_2 = \begin{bmatrix} 1 \\ 1 \\ 0 \end{bmatrix}, \mathbf{b}_3 = \begin{bmatrix} 1 \\ 1 \\ 1 \end{bmatrix} \right\}$.

Find $[T]_\mathcal{B}$.

**Solution**

Apply the formula $[T]_\mathcal{B} = B^{-1} A B$.

**Step 1. Write the basis matrix B.**

$$
B = \begin{bmatrix} 1 & 1 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & 1 \end{bmatrix}
$$

**Step 2. Find the inverse of B.**

The matrix $B$ is upper triangular. You can invert it by row reduction or spot the inverse directly.

$$
B^{-1} = \begin{bmatrix} 1 & -1 & 0 \\ 0 & 1 & -1 \\ 0 & 0 & 1 \end{bmatrix}
$$

You can check that $B B^{-1} = I$.

**Step 3. Compute AB.**

$$
AB = \begin{bmatrix} 1 & 2 & 0 \\ 0 & 1 & 1 \\ 1 & 0 & 1 \end{bmatrix} \begin{bmatrix} 1 & 1 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & 1 \end{bmatrix} = \begin{bmatrix} 1 & 3 & 3 \\ 0 & 1 & 2 \\ 1 & 1 & 2 \end{bmatrix}
$$

**Step 4. Compute B^{-1}(AB).**

$$
[T]_\mathcal{B} = B^{-1} A B = \begin{bmatrix} 1 & -1 & 0 \\ 0 & 1 & -1 \\ 0 & 0 & 1 \end{bmatrix} \begin{bmatrix} 1 & 3 & 3 \\ 0 & 1 & 2 \\ 1 & 1 & 2 \end{bmatrix}
$$

$$
= \begin{bmatrix} 1-0 & 3-1 & 3-2 \\ 0-1 & 1-1 & 2-2 \\ 1 & 1 & 2 \end{bmatrix} = \begin{bmatrix} 1 & 2 & 1 \\ -1 & 0 & 0 \\ 1 & 1 & 2 \end{bmatrix}
$$

<br/>
