---
title: Diagonalization of Matrices
sidebar_label: "5-3 Diagonalization of Matrices"
description: How an eigenvector basis gives the factorization A = PDP⁻¹, how to tell whether a matrix is diagonalizable, and how to compute its powers.
last_update:
  date: 2026-01-04
keywords:
  [
    "Linear Algebra",
    "Diagonalization",
    "Diagonalizable Matrix",
    "Defective Matrix",
    "Eigenvalue",
    "Eigenvector",
    "Algebraic Multiplicity",
    "Geometric Multiplicity",
    "Similar Matrices",
  ]
tags: [Linear Algebra]
---

:::note
This series draws on **Elementary Linear Algebra (Pearson New International Edition)**. This note corresponds to **Ch5-3 Diagonalization of Matrices**.
:::

## **What it means to diagonalize a matrix** {#對角化的定義}

### **Definition** {#基本定義}

Let $A$ be an $n \times n$ square matrix. Suppose there's an **invertible matrix** $P$ and a **diagonal matrix** $D$ such that

$$
\colorbox{yellow}{$A = PDP^{-1}$}
$$

In that case, $A$ is **diagonalizable**.

Equivalently, we can write

$$
P^{-1}AP = D
$$

So $A$ and $D$ are **similar matrices**.

:::note How this relates to matrix representations
You may recognize $A = PDP^{-1}$ from the change-of-basis formula in [Ch4-5 Matrix Representations of Linear Operators](../04-Chapter4/05-matrix-representations-of-linear-operators.md#公式推導t_b--b-1-a-b), $[T]_\mathcal{B} = B^{-1}AB$. They describe the same change of coordinates.

Recall that $[T]_\mathcal{B}$ is the matrix of $T$ in basis $\mathcal{B}$, while $A$ is its standard matrix.

**Diagonalization is a special case.** If we choose a basis $\mathcal{B}$ made of **eigenvectors**, the matrix of $T$ in that basis, $[T]_\mathcal{B}$, is the diagonal matrix $D$.

- The formula $D = P^{-1}AP$ is the same change of basis as $[T]_\mathcal{B} = B^{-1}AB$.
- The basis matrix $B = P$ has the eigenvectors as columns.
- The matrix in the new basis is $[T]_\mathcal{B} = D$, whose diagonal entries are eigenvalues.

To diagonalize an operator is to find an eigenvector basis in which its matrix is diagonal.
:::

### **What goes into P and D** {#對角化的結構}

When $A$ is diagonalizable, $P$ and $D$ have a specific structure.

- **$D$ is diagonal.** Its diagonal entries are the eigenvalues of $A$, written $\lambda_1, \lambda_2, \ldots, \lambda_n$.

$$
D = \begin{bmatrix} \lambda_1 & 0 & \cdots & 0 \\ 0 & \lambda_2 & \cdots & 0 \\ \vdots & \vdots & \ddots & \vdots \\ 0 & 0 & \cdots & \lambda_n \end{bmatrix}
$$

- **The columns of $P$ are the corresponding eigenvectors.** Column $i$ is an eigenvector for $\lambda_i$, denoted $\mathbf{x}_i$.

$$
P = \begin{bmatrix} | & | & & | \\ \mathbf{x}_1 & \mathbf{x}_2 & \cdots & \mathbf{x}_n \\ | & | & & | \end{bmatrix}
$$

![The eigenvectors in P and their eigenvalues in D](@site/docs/17-Linear-Algebra/05-Chapter5/assets/diagonalization-concept.svg)

:::info Keep the order consistent
The eigenvalues in $D$ have to match the order of the eigenvectors in $P$. If the $i$th diagonal entry is $\lambda_i$, the $i$th column of $P$ must be an eigenvector for $\lambda_i$.
:::

<br/>

## **Why A = PDP⁻¹ works** {#為什麼-a--pdp-成立}

### **Derivation** {#推導過程}

Start with $AP = PD$. This is equivalent to $A = PDP^{-1}$ when $P$ is invertible.

Let $P = [\mathbf{x}_1 | \mathbf{x}_2 | \cdots | \mathbf{x}_n]$, where $\mathbf{x}_i$ is an eigenvector for $\lambda_i$. Then

$$
AP = A[\mathbf{x}_1 | \mathbf{x}_2 | \cdots | \mathbf{x}_n] = [A\mathbf{x}_1 | A\mathbf{x}_2 | \cdots | A\mathbf{x}_n]
$$

The eigenvector equation $A\mathbf{x}_i = \lambda_i \mathbf{x}_i$ gives

$$
AP = [\lambda_1\mathbf{x}_1 | \lambda_2\mathbf{x}_2 | \cdots | \lambda_n\mathbf{x}_n]
$$

On the other hand,

$$
PD = [\mathbf{x}_1 | \mathbf{x}_2 | \cdots | \mathbf{x}_n] \begin{bmatrix} \lambda_1 & & \\ & \lambda_2 & \\ & & \ddots & \\ & & & \lambda_n \end{bmatrix} = [\lambda_1\mathbf{x}_1 | \lambda_2\mathbf{x}_2 | \cdots | \lambda_n\mathbf{x}_n]
$$

So $AP = PD$. If $P$ is invertible, meaning the eigenvectors are linearly independent, multiply on the right by $P^{-1}$ to get $A = PDP^{-1}$.

### **When is P invertible?** {#p-可逆的條件}

$P$ is invertible exactly when its $n$ columns, the $n$ eigenvectors, are **linearly independent**.

That's the heart of diagonalization. We need $n$ independent eigenvectors.

<br/>

## **What diagonalization means geometrically** {#對角化的幾何意義}

Can we find a basis made entirely of eigenvectors?

### **Why do we need n linearly independent eigenvectors?** {#為什麼需要-n-個線性獨立的特徵向量}

To form $P$, we put $n$ eigenvectors in its $n$ columns. Those columns have to make $P$ **invertible** so we can compute $P^{-1}$ and write $A=PDP^{-1}$.

What makes $P$ invertible? Its $n$ column vectors must be **linearly independent**.

Geometrically, the $n$ eigenvectors have to span all of $\mathbb{R}^n$. They must form a basis.

![When the eigenvectors do and do not span the space](@site/docs/17-Linear-Algebra/05-Chapter5/assets/eigenvector-basis-transformation.svg)

The figure shows two possibilities.

- **Left, diagonalizable.** The two independent eigenvectors $\mathbf{x}_1, \mathbf{x}_2$ span $\mathbb{R}^2$, so they form a basis and $P$ is invertible.
- **Right, not diagonalizable.** There is only one line of eigenvectors. Scaling its vectors gives more vectors on that line, so they cannot span $\mathbb{R}^2$ or form an invertible $P$.

### **D is the matrix of the operator in its eigenvector basis** {#對角矩陣的幾何意義d-就是-t_b}

In [Ch4-5](../04-Chapter4/05-matrix-representations-of-linear-operators.md), we saw that the same operator $T$ has different matrices in different bases. With standard matrix $A$ and basis $\mathcal{B}$, its matrix is

$$
[T]_\mathcal{B} = P_\mathcal{B}^{-1} A P_\mathcal{B}
$$

If we choose $\mathcal{B}$ to consist of **eigenvectors**, the matrix $[T]_\mathcal{B}$ is diagonal. That's $D$.

$$
\colorbox{yellow}{$D = [T]_\mathcal{B} = P^{-1}AP$}
$$

So $D$ is how the same operator looks in its eigenvector basis.

![A diagonal matrix represents the operator in an eigenvector basis](@site/docs/17-Linear-Algebra/05-Chapter5/assets/diagonal-as-operator-in-eigenbasis.svg)

In the eigenvector basis $\mathcal{B} = \{\mathbf{x}_1, \mathbf{x}_2\}$, the operator $T$ simply scales each basis vector on its own line: $T(\mathbf{x}_1) = \lambda_1 \mathbf{x}_1$ and $T(\mathbf{x}_2) = \lambda_2 \mathbf{x}_2$. That's exactly the action of $D = \text{diag}(\lambda_1, \lambda_2)$.

### **Why the eigenvector basis makes the matrix diagonal** {#為什麼特徵向量基底讓矩陣變成對角}

Look at what happens to the coordinates of one basis vector.

In the eigenvector basis $\mathcal{B} = \{\mathbf{x}_1, \mathbf{x}_2, \ldots, \mathbf{x}_n\}$,

- The vector $\mathbf{x}_1$ has $\mathcal{B}$-coordinates $[\mathbf{x}_1]_\mathcal{B} = \begin{bmatrix} 1 \\ 0 \\ \vdots \\ 0 \end{bmatrix}$, the first coordinate axis.
- Applying the transformation gives $T(\mathbf{x}_1) = A\mathbf{x}_1 = \lambda_1 \mathbf{x}_1$.
- So $[T(\mathbf{x}_1)]_\mathcal{B} = \begin{bmatrix} \lambda_1 \\ 0 \\ \vdots \\ 0 \end{bmatrix}$. Only the first coordinate is scaled, by $\lambda_1$.

The same thing happens to every $\mathbf{x}_i$. The transformation scales coordinate $i$ by $\lambda_i$ and leaves the other coordinates unaffected.

This is what a diagonal matrix does. Each coordinate axis has its own scale factor, with no mixing between axes.

:::tip How I think about diagonalization
I think of eigenvectors as directions the transformation can act on by scaling alone.

If we have enough of these directions, meaning $n$ linearly independent eigenvectors, we can use them as our coordinate axes. In those coordinates, the transformation just scales each axis independently. Its matrix is $D$.

If we cannot find that many independent eigenvectors, there is no basis in which the transformation can be described by scaling each axis independently.
:::

<br/>

## **Using diagonalization to compute matrix powers** {#對角化的應用計算矩陣的次方}

One of the most useful things you can do with diagonalization is compute high powers of a matrix quickly.

### **The formula** {#核心公式}

If $A = PDP^{-1}$, then for a positive integer $k$,

$$
\colorbox{yellow}{$A^k = PD^kP^{-1}$}
$$

**Proof.**

$$
A^k = (PDP^{-1})(PDP^{-1}) \cdots (PDP^{-1}) = PD(P^{-1}P)D(P^{-1}P) \cdots DP^{-1} = PD^kP^{-1}
$$

### **Powers of a diagonal matrix** {#對角矩陣的次方極易計算}

To raise a diagonal matrix to the $k$th power, raise each diagonal entry to the $k$th power.

$$
D^k = \begin{bmatrix} \lambda_1^k & 0 & \cdots & 0 \\ 0 & \lambda_2^k & \cdots & 0 \\ \vdots & \vdots & \ddots & \vdots \\ 0 & 0 & \cdots & \lambda_n^k \end{bmatrix}
$$

![Taking powers of the diagonal entries](@site/docs/17-Linear-Algebra/05-Chapter5/assets/diagonal-matrix-power.svg)

### **Example: Computing A¹⁰⁰** {#範例計算-a}

Let $A = \begin{bmatrix} 7 & 2 \\ -4 & 1 \end{bmatrix}$. Find $A^{100}$.

**Step 1. Find the eigenvalues.**

$$
\det(A - \lambda I) = (7-\lambda)(1-\lambda) + 8 = \lambda^2 - 8\lambda + 15 = (\lambda - 3)(\lambda - 5) = 0
$$

The eigenvalues are $\lambda_1 = 3$ and $\lambda_2 = 5$.

**Step 2. Find the eigenvectors.**

For $\lambda_1 = 3$,

$$
(A - 3I)\mathbf{x} = \begin{bmatrix} 4 & 2 \\ -4 & -2 \end{bmatrix}\mathbf{x} = \mathbf{0} \Rightarrow \mathbf{x}_1 = \begin{bmatrix} 1 \\ -2 \end{bmatrix}
$$

For $\lambda_2 = 5$,

$$
(A - 5I)\mathbf{x} = \begin{bmatrix} 2 & 2 \\ -4 & -4 \end{bmatrix}\mathbf{x} = \mathbf{0} \Rightarrow \mathbf{x}_2 = \begin{bmatrix} 1 \\ -1 \end{bmatrix}
$$

**Step 3. Form P and D.**

Put the eigenvectors in the columns of $P$, then put the corresponding eigenvalues on the diagonal of $D$ in the same order.

- Column 1 is the eigenvector for $\lambda_1 = 3$, namely $\mathbf{x}_1 = \begin{bmatrix} 1 \\ -2 \end{bmatrix}$.
- Column 2 is the eigenvector for $\lambda_2 = 5$, namely $\mathbf{x}_2 = \begin{bmatrix} 1 \\ -1 \end{bmatrix}$.

$$
P = \begin{bmatrix} \mathbf{x}_1 & \mathbf{x}_2 \end{bmatrix} = \begin{bmatrix} 1 & 1 \\ -2 & -1 \end{bmatrix}, \quad D = \begin{bmatrix} \lambda_1 & 0 \\ 0 & \lambda_2 \end{bmatrix} = \begin{bmatrix} 3 & 0 \\ 0 & 5 \end{bmatrix}
$$

**Step 4. Compute P⁻¹.**

$$
P^{-1} = \frac{1}{(1)(-1) - (1)(-2)} \begin{bmatrix} -1 & -1 \\ 2 & 1 \end{bmatrix} = \begin{bmatrix} -1 & -1 \\ 2 & 1 \end{bmatrix}
$$

**Step 5. Compute A¹⁰⁰.**

$$
A^{100} = PD^{100}P^{-1} = \begin{bmatrix} 1 & 1 \\ -2 & -1 \end{bmatrix} \begin{bmatrix} 3^{100} & 0 \\ 0 & 5^{100} \end{bmatrix} \begin{bmatrix} -1 & -1 \\ 2 & 1 \end{bmatrix}
$$

$$
= \begin{bmatrix} 2 \cdot 5^{100} - 3^{100} & 5^{100} - 3^{100} \\ 2 \cdot 3^{100} - 2 \cdot 5^{100} & 2 \cdot 3^{100} - 5^{100} \end{bmatrix}
$$

:::info Where the savings come from
With ordinary dense multiplication, multiplying 100 copies of $A$ costs $O(n^3\cdot100)$ arithmetic operations. For a general exponent $k$, repeated squaring reduces that to $O(n^3\log k)$.

If we already have an eigenbasis, the remaining work is as follows.

- Compute $P^{-1}$ in $O(n^3)$ arithmetic operations, if the inverse isn't already available.
- Compute $D^{100}$ by taking a power of each diagonal entry. For exponent $k$, repeated squaring takes $O(n\log k)$ scalar operations.
- Two matrix multiplications give $PD^{100}P^{-1}$ in $O(n^3)$ arithmetic operations.

Finding the eigenbasis has a cost too. This approach is especially useful if we already know it, want a symbolic formula, or need several powers of the same matrix.
:::

<br/>

## **When is a matrix diagonalizable?** {#可對角化的條件}

There are three ways to check, depending on what we know about the matrix.

### **Sufficient condition: n distinct eigenvalues** {#充分條件n-個相異特徵值}

> **Theorem.** If an $n \times n$ matrix $A$ has $n$ distinct eigenvalues in the field under consideration, then $A$ is diagonalizable over that field.

Eigenvectors belonging to distinct eigenvalues are linearly independent, as we'll prove below. So $n$ distinct eigenvalues give us $n$ independent eigenvectors.

:::warning Distinct eigenvalues are enough
Distinct eigenvalues are enough for diagonalization. Repeated eigenvalues can work too, provided the characteristic polynomial splits over the field and the geometric multiplicities match the algebraic multiplicities.
:::

### **Necessary and sufficient condition: n independent eigenvectors** {#充要條件n-個線性獨立的特徵向量}

> **Theorem.** An $n\times n$ matrix $A$ is diagonalizable exactly when it has $n$ **linearly independent eigenvectors**.

These $n$ eigenvectors form a basis of $\mathbb{R}^n$ when we're working over the real numbers.

:::tip The eigenvectors have to span the whole space
What helped me was thinking of diagonalization as a search for an eigenvector basis. If we can't find enough independent eigenvectors to span $\mathbb{R}^n$, the matrix isn't diagonalizable over the reals.

The number to check is the maximum number of **independent** eigenvectors, which must be $n$.
:::

### **Checking algebraic and geometric multiplicities** {#最嚴謹的判斷代數重根數--幾何重根數}

> **Theorem.** A matrix $A$ is diagonalizable over a field exactly when its characteristic polynomial splits over that field and every eigenvalue $\lambda_i$ has equal algebraic and geometric multiplicities.
> $$\text{am}(\lambda_i) = \text{gm}(\lambda_i) \quad \text{for every eigenvalue}$$

Recall what each multiplicity measures.

- **Algebraic multiplicity $\text{am}(\lambda)$.** How many times $\lambda$ occurs as a root of the characteristic polynomial.
- **Geometric multiplicity $\text{gm}(\lambda)$.** The dimension of the eigenspace $E_\lambda = \text{Null}(A - \lambda I)$.

Since $1 \leq \text{gm}(\lambda) \leq \text{am}(\lambda)$, we can also test diagonalizability directly by counting the dimensions of the eigenspaces.

$$
\colorbox{lightblue}{$\sum_{i=1}^{k} \text{gm}(\lambda_i) = n$}
$$

In other words, the eigenspace dimensions over the chosen field must add up to $n$.

<br/>

## **How to diagonalize a matrix** {#對角化的步驟流程}

![Steps for diagonalizing a matrix](@site/docs/17-Linear-Algebra/05-Chapter5/assets/diagonalization-flowchart.svg)

### **The full procedure** {#完整對角化流程}

Let $A$ be an $n \times n$ matrix.

**Step 1.** Compute the characteristic polynomial $p(\lambda)=\det(A-\lambda I)$. Solve $p(\lambda)=0$ for its distinct roots $\lambda_1,\lambda_2,\ldots,\lambda_k$ in the chosen field, and record their algebraic multiplicities.

**Step 2.** For each eigenvalue $\lambda_i$, solve $(A - \lambda_i I)\mathbf{x} = \mathbf{0}$ to find a basis of the eigenspace $E_{\lambda_i}$.

**Step 3.** Check whether the matrix is diagonalizable.

- If the polynomial splits and $\text{gm}(\lambda_i) = \text{am}(\lambda_i)$ for every eigenvalue, it is diagonalizable.
- If the polynomial does not split or $\text{gm}(\lambda_i) < \text{am}(\lambda_i)$ for some eigenvalue, it is not diagonalizable over that field.

**Step 4.** If it is diagonalizable, build the two matrices.

- Put the basis vectors of all the eigenspaces together to form $P = [\mathbf{x}_1 | \mathbf{x}_2 | \cdots | \mathbf{x}_n]$.
- Put the corresponding eigenvalues on the diagonal of $D$.

Then $A = PDP^{-1}$.

<br/>

## **Defective matrices** {#不可對角化的矩陣虧缺矩陣}

### **Definition** {#定義}

Suppose $A$ has an eigenvalue $\lambda$ for which

$$
\text{gm}(\lambda) < \text{am}(\lambda)
$$

Then $A$ is **defective** and cannot be diagonalized. A characteristic polynomial that doesn't split is a separate reason diagonalization may fail over the chosen field.

### **A classic example** {#經典範例}

Consider the following matrix.

$$
A = \begin{bmatrix} 2 & 1 \\ 0 & 2 \end{bmatrix}
$$

![A defective matrix with just one independent eigenvector](@site/docs/17-Linear-Algebra/05-Chapter5/assets/defective-matrix-example.svg)

Here's how to check it.

1. The characteristic polynomial is $(2-\lambda)^2$. Its only root is $\lambda=2$ with $\text{am}(2)=2$.

2. To find the geometric multiplicity, compute the following.

   $$
   A - 2I = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}
   $$

   Since $\text{rank}(A - 2I) = 1$, we get $\text{gm}(2) = 2 - 1 = 1$.

3. Since $\text{gm}(2) = 1 \neq 2 = \text{am}(2)$, the matrix **cannot be diagonalized**.

:::tip Why this matrix cannot be diagonalized
In this example, $A$ combines scaling with a **shear**.

The matrix $A = \begin{bmatrix} 2 & 1 \\ 0 & 2 \end{bmatrix}$ shears vectors in the direction of the $x$-axis. The $x$-axis is the only eigenvector line, so there is no second independent direction on which the transformation acts by scaling alone.

Without two independent eigenvectors, we cannot express this particular transformation as a diagonal matrix in any basis.
:::

<br/>

## **Eigenvectors for distinct eigenvalues are linearly independent** {#重要定理不同特徵值的特徵向量線性獨立}

### **The theorem** {#定理陳述}

> Let $\lambda_1, \lambda_2, \ldots, \lambda_k$ be $k$ distinct eigenvalues of $A$, with corresponding eigenvectors $\mathbf{x}_1, \mathbf{x}_2, \ldots, \mathbf{x}_k$. Then $\mathbf{x}_1, \mathbf{x}_2, \ldots, \mathbf{x}_k$ are **linearly independent**.

### **Proof by induction** {#證明數學歸納法}

**Base case.** For $k = 1$, the single vector is independent because $\mathbf{x}_1 \neq \mathbf{0}$.

**Inductive step.** Assume the claim for $k-1$ distinct eigenvalues. Now consider $k$.

Suppose some coefficients satisfy the following equation.

$$
c_1\mathbf{x}_1 + c_2\mathbf{x}_2 + \cdots + c_k\mathbf{x}_k = \mathbf{0} \quad \text{...(1)}
$$

Apply $A$ to both sides.

$$
c_1\lambda_1\mathbf{x}_1 + c_2\lambda_2\mathbf{x}_2 + \cdots + c_k\lambda_k\mathbf{x}_k = \mathbf{0} \quad \text{...(2)}
$$

Multiply (1) by $\lambda_k$ and subtract it from (2).

$$
c_1(\lambda_1 - \lambda_k)\mathbf{x}_1 + c_2(\lambda_2 - \lambda_k)\mathbf{x}_2 + \cdots + c_{k-1}(\lambda_{k-1} - \lambda_k)\mathbf{x}_{k-1} = \mathbf{0}
$$

By the induction hypothesis, $\mathbf{x}_1, \ldots, \mathbf{x}_{k-1}$ are linearly independent. Since $\lambda_i \neq \lambda_k$ for $i < k$, we have

$$
c_1(\lambda_1 - \lambda_k) = c_2(\lambda_2 - \lambda_k) = \cdots = c_{k-1}(\lambda_{k-1} - \lambda_k) = 0
$$

Therefore $c_1 = c_2 = \cdots = c_{k-1} = 0$.

Substituting back into (1) gives $c_k\mathbf{x}_k = \mathbf{0}$. Since $\mathbf{x}_k \neq \mathbf{0}$, we get $c_k = 0$.

All coefficients are zero, so $\mathbf{x}_1, \mathbf{x}_2, \ldots, \mathbf{x}_k$ are linearly independent. $\square$

### **Corollary** {#推論}

An $n \times n$ matrix with $n$ distinct eigenvalues is diagonalizable.

<br/>

## **A full diagonalization example** {#範例完整對角化流程}

### **Diagonalizing a 3×3 matrix** {#範例對角化-33-矩陣}

Diagonalize $A = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 1 \\ 0 & 0 & 2 \end{bmatrix}$.

**Step 1. Find the eigenvalues.**

Since $A$ is upper triangular, read the eigenvalues off its diagonal.

$$
\lambda_1 = 1 \text{ (double root)}, \quad \lambda_2 = 2 \text{ (simple root)}
$$

Thus $\text{am}(1) = 2$ and $\text{am}(2) = 1$.

**Step 2. Find the eigenvectors.**

For each eigenvalue $\lambda$, solve the homogeneous system $(A - \lambda I)\mathbf{x} = \mathbf{0}$.

**For $\lambda = 1$**

**2.1 Compute $A - \lambda I$.**

$$
A - I = \begin{bmatrix} 1-1 & 0 & 0 \\ 0 & 1-1 & 1 \\ 0 & 0 & 2-1 \end{bmatrix} = \begin{bmatrix} 0 & 0 & 0 \\ 0 & 0 & 1 \\ 0 & 0 & 1 \end{bmatrix}
$$

**2.2 Reduce to RREF.**

$$
\begin{bmatrix} 0 & 0 & 0 \\ 0 & 0 & 1 \\ 0 & 0 & 1 \end{bmatrix} \xrightarrow{R_3 - R_2} \begin{bmatrix} 0 & 0 & 0 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{bmatrix} \xrightarrow{\text{swap rows 1 and 2}} \begin{bmatrix} 0 & 0 & 1 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix}
$$

**2.3 Read off the equations.**

Each row of the RREF gives an equation. Attach the zero right-hand side to $\begin{bmatrix} 0 & 0 & 1 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix}$ to read the system.

- Row 1, $[0, 0, 1 | 0]$, gives $0 \cdot x_1 + 0 \cdot x_2 + 1 \cdot x_3 = 0$, so $x_3 = 0$.
- Rows 2 and 3 are both $[0, 0, 0 | 0]$. They give $0 = 0$, which imposes no constraint.

The only constraint is $x_3 = 0$. The variables $x_1$ and $x_2$ are free.

**2.4 Identify the free variables and write the general solution.**

Here's what we can read from the RREF.

- **Pivot column.** A pivot column contains a leading 1. Only column 3 does here.
- **Free variables.** The variables for nonpivot columns are $x_1, x_2$, and we can choose their values freely.

With $x_1, x_2$ free and $x_3 = 0$ fixed, the general solution is

$$
\mathbf{x} = \begin{bmatrix} x_1 \\ x_2 \\ 0 \end{bmatrix} \quad \text{for any } x_1, x_2 \in \mathbb{R}
$$

**2.5 Separate the free variables to find a basis.**

We know there are two free variables, $x_1, x_2$, so the solution space has dimension 2.

But the dimension alone won't give us the columns of $P$. The general solution $\begin{bmatrix} x_1 \\ x_2 \\ 0 \end{bmatrix}$ describes an entire set of vectors. We need to pick specific vectors that form a basis.

Write the general solution as a linear combination of fixed vectors, with one free variable as the coefficient of each.

$$
\mathbf{x} = \begin{bmatrix} x_1 \\ x_2 \\ 0 \end{bmatrix} = \begin{bmatrix} x_1 \\ 0 \\ 0 \end{bmatrix} + \begin{bmatrix} 0 \\ x_2 \\ 0 \end{bmatrix} = x_1 \begin{bmatrix} 1 \\ 0 \\ 0 \end{bmatrix} + x_2 \begin{bmatrix} 0 \\ 1 \\ 0 \end{bmatrix}
$$

We can now read off a basis of $E_1$: $\begin{bmatrix} 1 \\ 0 \\ 0 \end{bmatrix}$ and $\begin{bmatrix} 0 \\ 1 \\ 0 \end{bmatrix}$. These are the vectors to put in $P$.

A basis for $E_1$ is $\mathbf{v}_1 = \begin{bmatrix} 1 \\ 0 \\ 0 \end{bmatrix}$ and $\mathbf{v}_2 = \begin{bmatrix} 0 \\ 1 \\ 0 \end{bmatrix}$.

$\text{gm}(1) = 2 = \text{am}(1)$ ✓

:::tip Why does solving for eigenvectors give a plane?
It's easy to expect a single eigenvector as the answer. Solving $(A - \lambda I)\mathbf{x} = \mathbf{0}$ gives a **subspace**, the eigenspace $E_\lambda$.

Here, the eigenspace for $\lambda = 1$ is $E_1$, a **two-dimensional plane** spanned by $\mathbf{v}_1, \mathbf{v}_2$. Every nonzero vector in that plane is an eigenvector for $\lambda = 1$.

The eigenspace dimension, or geometric multiplicity, tells us how much space the eigenvectors span.

- Dimension 1 means the eigenvectors lie on one line.
- Dimension 2 means they span a plane.
- Dimension $k$ means they span a subspace of dimension $k$.
  :::

---

**For $\lambda = 2$**

**2.1 Compute $A - 2I$.**

$$
A - 2I = \begin{bmatrix} 1-2 & 0 & 0 \\ 0 & 1-2 & 1 \\ 0 & 0 & 2-2 \end{bmatrix} = \begin{bmatrix} -1 & 0 & 0 \\ 0 & -1 & 1 \\ 0 & 0 & 0 \end{bmatrix}
$$

**2.2 Reduce to RREF.**

$$
\begin{bmatrix} -1 & 0 & 0 \\ 0 & -1 & 1 \\ 0 & 0 & 0 \end{bmatrix} \xrightarrow{-R_1, -R_2} \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & -1 \\ 0 & 0 & 0 \end{bmatrix}
$$

**2.3 Read off the equations.**

- Row 1, $[1, 0, 0 | 0]$, gives $x_1 = 0$.
- Row 2, $[0, 1, -1 | 0]$, gives $x_2 - x_3 = 0$, so $x_2 = x_3$.
- Row 3, $[0, 0, 0 | 0]$, gives the identity $0 = 0$.

**2.4 Identify the free variable and write the general solution.**

- Columns 1 and 2 contain pivots.
- $x_3$ is free because column 3 has no pivot.

Since $x_3$ is free, let $x_3=t$ for any real $t$.

- $x_2 = x_3 = t$
- $x_1 = 0$

The general solution is

$$
\mathbf{x} = \begin{bmatrix} 0 \\ t \\ t \end{bmatrix} \quad \text{for any } t \in \mathbb{R}
$$

**2.5 Read off a basis vector.**

$$
\mathbf{x} = \begin{bmatrix} 0 \\ t \\ t \end{bmatrix} = t \begin{bmatrix} 0 \\ 1 \\ 1 \end{bmatrix}
$$

The solution space is the **line spanned by $\begin{bmatrix} 0 \\ 1 \\ 1 \end{bmatrix}$**.

A basis for $E_2$ is $\mathbf{v}_3 = \begin{bmatrix} 0 \\ 1 \\ 1 \end{bmatrix}$.

$\text{gm}(2) = 1 = \text{am}(2)$ ✓

**Step 3. Form P and D.**

The characteristic polynomial splits over the reals, and $\text{gm} = \text{am}$ for each eigenvalue. So the matrix is diagonalizable.

Put the eigenvectors in the columns of $P$ and the matching eigenvalues on the diagonal of $D$.

$$
P = \begin{bmatrix} | & | & | \\ \mathbf{v}_1 & \mathbf{v}_2 & \mathbf{v}_3 \\ | & | & | \end{bmatrix} = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 1 \\ 0 & 0 & 1 \end{bmatrix}, \quad D = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 2 \end{bmatrix}
$$

The vectors $\mathbf{v}_1, \mathbf{v}_2$ belong to $\lambda = 1$, and $\mathbf{v}_3$ belongs to $\lambda = 2$.

Then $A = PDP^{-1}$.

<br/>
