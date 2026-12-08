---
title: The Characteristic Polynomial
sidebar_label: "5-2 The Characteristic Polynomial"
description: What the characteristic polynomial tells us about a matrix, from the multiplicities of its eigenvalues to the properties it shares with similar matrices.
last_update:
  date: 2026-01-03
keywords:
  [
    "Linear Algebra",
    "Characteristic Polynomial",
    "Algebraic Multiplicity",
    "Geometric Multiplicity",
    "Similar Matrices",
    "Eigenvalue",
    "Eigenspace",
    "Diagonalization",
  ]
tags: [Linear Algebra]
---

:::note
This series draws on **Elementary Linear Algebra (Pearson New International Edition)**. This note corresponds to **Ch5-2 The Characteristic Polynomial**.
:::

## **A closer look at the characteristic polynomial** {#前言深入特徵多項式的結構}

In the previous section we used $p(\lambda) = \det(A - \lambda I)$ to find a matrix's eigenvalues. This time we'll look more closely at the polynomial itself and introduce two ideas: **algebraic multiplicity** and **geometric multiplicity**.

<br/>

## **The form of the characteristic polynomial** {#特徵多項式的形式}

### **Coefficients and degree** {#基本結構}

For an $n \times n$ matrix $A$, the characteristic polynomial has degree $n$.

$$
p(\lambda) = \det(A - \lambda I)
$$

For $n \geq 2$, its expansion has the following form.

$$
\colorbox{yellow}{$p(\lambda) = (-1)^n \lambda^n + (-1)^{n-1}(\text{tr}A)\lambda^{n-1} + \cdots + \det(A)$}
$$

Three coefficients are particularly useful.

- The **leading coefficient** is $(-1)^n$.
- The coefficient of the **next highest power** is $(-1)^{n-1}\operatorname{tr}(A)$, where the trace is the sum of the diagonal entries.
- The **constant term** is the determinant of the matrix.

### **Factored form** {#因式分解形式}

By the **fundamental theorem of algebra**, a polynomial of degree $n$ factors over the complex numbers into $n$ linear factors, up to its leading coefficient.

$$
p(\lambda) = (-1)^n (\lambda - \lambda_1)(\lambda - \lambda_2) \cdots (\lambda - \lambda_n)
$$

Here $\lambda_1, \lambda_2, \ldots, \lambda_n$ are the roots of the characteristic polynomial, with repetitions allowed.

If some roots repeat, we can collect their factors.

$$
\colorbox{lightblue}{$p(\lambda) = (-1)^n (\lambda - \lambda_1)^{m_1} (\lambda - \lambda_2)^{m_2} \cdots (\lambda - \lambda_k)^{m_k}$}
$$

Now $\lambda_1, \lambda_2, \ldots, \lambda_k$ are **distinct** eigenvalues and $m_1 + m_2 + \cdots + m_k = n$.

<br/>

## **Algebraic multiplicity** {#代數重根數-algebraic-multiplicity}

### **Definition** {#定義}

The **algebraic multiplicity** of $\lambda_i$, written $\text{am}(\lambda_i)$, is the number of times the factor $(\lambda - \lambda_i)$ appears in the characteristic polynomial. In other words, it is the multiplicity of that root.

$$
\colorbox{yellow}{$\text{am}(\lambda_i) = m_i \quad \text{(multiplicity as a root)}$}
$$

### **Example: Finding algebraic multiplicity** {#範例計算代數重根數}

Suppose a matrix $A$ has the following characteristic polynomial.

$$
p(\lambda) = -(\lambda - 3)^2 (\lambda + 1)(\lambda - 5)
$$

The matrix has three distinct eigenvalues.

- $\lambda_1 = 3$ with algebraic multiplicity $\text{am}(3) = 2$.
- $\lambda_2 = -1$ with algebraic multiplicity $\text{am}(-1) = 1$.
- $\lambda_3 = 5$ with algebraic multiplicity $\text{am}(5) = 1$.

The multiplicities add up to $2 + 1 + 1 = 4$, so the matrix is $4 \times 4$.

![Algebraic multiplicity in a factored characteristic polynomial](@site/docs/17-Linear-Algebra/05-Chapter5/assets/algebraic-multiplicity.svg)

<br/>

## **Geometric multiplicity** {#幾何重根數-geometric-multiplicity}

### **Definition** {#定義-1}

The **geometric multiplicity** of $\lambda_i$, written $\text{gm}(\lambda_i)$, is the **dimension** of its eigenspace $E_{\lambda_i}$.

$$
\colorbox{yellow}{$\text{gm}(\lambda_i) = \dim(E_{\lambda_i}) = \dim(\text{Null}(A - \lambda_i I))$}
$$

Geometric multiplicity tells us the maximum number of **linearly independent** eigenvectors we can find for $\lambda_i$.

### **Finding geometric multiplicity** {#幾何重根數的計算}

To find $\text{gm}(\lambda)$, follow these steps.

1. Compute $(A - \lambda I)$.
2. Row reduce $(A - \lambda I)$ to reduced row echelon form (RREF).
3. Compute $\text{nullity}(A - \lambda I) = n - \text{rank}(A - \lambda I)$.

### **Example: Finding geometric multiplicity** {#範例計算幾何重根數}

Let $A = \begin{bmatrix} 5 & 0 & 0 \\ 0 & 5 & 0 \\ 1 & 4 & -3 \end{bmatrix}$, and suppose $\lambda = 5$ is a known eigenvalue of $A$.

Compute $A - 5I$.

$$
A - 5I = \begin{bmatrix} 0 & 0 & 0 \\ 0 & 0 & 0 \\ 1 & 4 & -8 \end{bmatrix}
$$

There is one nonzero row, so the rank is 1.

$$
\text{gm}(5) = \text{nullity}(A - 5I) = 3 - 1 = 2
$$

We can therefore find **two linearly independent eigenvectors** for $\lambda = 5$.

<br/>

## **How algebraic and geometric multiplicity are related** {#代數重根數與幾何重根數的關係}

### **The key inequality** {#核心不等式}

For any eigenvalue $\lambda$, its algebraic and geometric multiplicities satisfy the following inequality.

$$
\colorbox{yellow}{$1 \leq \text{gm}(\lambda) \leq \text{am}(\lambda)$}
$$

There are three things to read from it.

1. **At least one.** Since $\lambda$ is an eigenvalue, it has at least one nonzero eigenvector, so $\text{gm}(\lambda) \geq 1$.
2. **At most the algebraic multiplicity.** Geometric multiplicity cannot exceed algebraic multiplicity.
3. **Possibly smaller.** $\text{gm}(\lambda)$ can be strictly less than $\text{am}(\lambda)$.

![Geometric multiplicity is bounded by algebraic multiplicity](@site/docs/17-Linear-Algebra/05-Chapter5/assets/am-gm-relationship.svg)

:::tip An intuition for the two multiplicities

**Why must $\text{am}(\lambda) = 1$ imply $\text{gm}(\lambda)=1$?**

Substitute $\text{am}(\lambda)=1$ into $1\leq\text{gm}(\lambda)\leq\text{am}(\lambda)$ to get

$$
1 \leq \text{gm}(\lambda) \leq 1
$$

Both bounds are 1, so $\text{gm}(\lambda)$ has to be 1. **A simple eigenvalue has a one-dimensional eigenspace**, which is a line.

**Why doesn't $\text{am}(\lambda) = k$ always mean that $\text{gm}(\lambda)$ equals $k$?**

The inequality gives us an upper bound, but the two numbers measure different things.

- Algebraic multiplicity counts repetitions of a root of a polynomial.
- Geometric multiplicity is the dimension of a null space, which comes from solving a system of linear equations.

You can see the gap in a **defective matrix** whose characteristic polynomial splits over the field: at least one eigenvalue has $\text{gm}(\lambda) < \text{am}(\lambda)$.
:::

### **Example: Geometric multiplicity smaller than algebraic multiplicity** {#範例幾何重根數小於代數重根數}

Consider this matrix.

$$
A = \begin{bmatrix} 2 & 1 \\ 0 & 2 \end{bmatrix}
$$

**Step 1. Compute the characteristic polynomial.**

$$
\det(A - \lambda I) = \det \begin{bmatrix} 2 - \lambda & 1 \\ 0 & 2 - \lambda \end{bmatrix} = (2 - \lambda)^2 = 0
$$

The only eigenvalue is $\lambda = 2$, and $\text{am}(2) = 2$ because it is a double root.

**Step 2. Compute the geometric multiplicity.**

$$
A - 2I = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}
$$

This matrix has rank 1, so we get the following.

$$
\text{gm}(2) = 2 - 1 = 1
$$

Thus $\text{gm}(2) = 1 < 2 = \text{am}(2)$.

Even though $\lambda = 2$ is a double root, we can find only **one** linearly independent eigenvector. Its eigenspace is a line.

:::info What this means for diagonalization
This matrix can't be diagonalized. We need two linearly independent eigenvectors to form a basis and have only one. This is an example of a **defective matrix**.

The next section covers the conditions for diagonalization and how to use it.
:::

<br/>

## **Similar matrices** {#相似矩陣-similar-matrices}

### **Definition** {#定義-2}

Let $A$ and $B$ be $n \times n$ matrices. Suppose an invertible matrix $P$ satisfies the following equation.

$$
\colorbox{yellow}{$B = P^{-1}AP$}
$$

Then $A$ and $B$ are **similar**, written $A \sim B$.

:::note A refresher on similarity
For the basic definition and its geometric meaning, see [Ch4-5 Matrix Representations of Linear Operators](../04-Chapter4/05-matrix-representations-of-linear-operators.md#相似矩陣-similar-matrices).
:::

### **What similarity means geometrically** {#相似性的幾何意義}

Similar matrices represent the **same linear operator in different bases**.

Consider a linear operator $T: V \to V$.

- Its matrix in basis $\beta$ is $[T]_\beta = A$.
- Its matrix in basis $\gamma$ is $[T]_\gamma = B$.

Then $A$ and $B$ are similar, with $P$ the **change of basis matrix** that takes $\gamma$-coordinates to $\beta$-coordinates.

![The same linear operator represented in two bases](@site/docs/17-Linear-Algebra/05-Chapter5/assets/similar-matrices-geometry.svg)

### **Properties of similarity** {#相似關係的性質}

Similarity, written $\sim$, is an **equivalence relation**.

1. **Reflexive.** $A \sim A$ by taking $P = I$.
2. **Symmetric.** If $A \sim B$, then $B \sim A$.
3. **Transitive.** If $A \sim B$ and $B \sim C$, then $A \sim C$.

<br/>

## **Similarity invariants** {#相似矩陣的不變量-similarity-invariants}

### **Theorem: Similar matrices have the same characteristic polynomial** {#核心定理相似矩陣有相同的特徵多項式}

> **Theorem.** If $A \sim B$, then $A$ and $B$ have the **same characteristic polynomial**.

**Proof.**

Let $B = P^{-1}AP$. Then

$$
\begin{aligned}
\det(B - \lambda I) &= \det(P^{-1}AP - \lambda I) \\
&= \det(P^{-1}AP - \lambda P^{-1}IP) \\
&= \det(P^{-1}(A - \lambda I)P) \\
&= \det(P^{-1}) \cdot \det(A - \lambda I) \cdot \det(P) \\
&= \frac{1}{\det(P)} \cdot \det(A - \lambda I) \cdot \det(P) \\
&= \det(A - \lambda I)
\end{aligned}
$$

Thus $A$ and $B$ have the same characteristic polynomial. $\square$

### **What similarity preserves** {#不變量的連鎖效應}

Some invariants follow from the common characteristic polynomial. Rank is also invariant, because multiplication on either side by an invertible matrix preserves rank.

| Invariant | What stays the same |
| :----------------------- | :------------------------------------------------------------------------- |
| **Eigenvalues** | The roots of the characteristic polynomial are the same. |
| **Algebraic multiplicities** | Each root has the same multiplicity. |
| **Determinant** | $\det(A) = \det(B) = \lambda_1 \lambda_2 \cdots \lambda_n$ |
| **Trace** | $\text{tr}(A) = \text{tr}(B) = \lambda_1 + \lambda_2 + \cdots + \lambda_n$ |
| **Rank** | $\text{rank}(A) = \text{rank}(B)$ |
| **Invertibility** | $A$ is invertible $\Leftrightarrow$ $B$ is invertible. |

:::tip Why invariants matter

Think of similar matrices as two photos of the same person. A different angle (a different basis) changes how the person looks, while traits such as height and weight stay the same.

These invariants are properties of the operator itself. They survive a change of coordinates, which is one reason eigenvalues are so useful.
:::

### **The same characteristic polynomial doesn't guarantee similarity** {#注意相同特徵多項式不保證相似}

The converse fails. Two matrices can share a characteristic polynomial without being similar.

**Counterexample.**

$$
A = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix} \quad \text{and} \quad B = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}
$$

Both have characteristic polynomial $\lambda^2$, yet

- $A \neq P^{-1}BP$ for every invertible $P$.

Since $B = O$ is the zero matrix and $P^{-1}OP = O$, $A$ cannot be similar to $B$.
