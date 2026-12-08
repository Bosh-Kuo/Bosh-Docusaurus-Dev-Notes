---
title: Eigenvalues and Eigenvectors
sidebar_label: "5-1 Eigenvalues and Eigenvectors"
description: What eigenvalues and eigenvectors mean geometrically, how to find them using the characteristic polynomial, and how they fit together in an eigenspace.
last_update:
  date: 2026-01-03
keywords:
  [
    "Linear Algebra",
    "Eigenvalue",
    "Eigenvector",
    "Eigenspace",
    "Characteristic Polynomial",
    "Characteristic Equation",
    "Linear Transformation",
  ]
tags: [Linear Algebra]
---

:::note
This series draws on **Elementary Linear Algebra (Pearson New International Edition)**. This note corresponds to **Ch5-1 Eigenvalues and Eigenvectors**.
:::

## **Directions a transformation preserves** {#前言變換中不變的方向}

A linear transformation can pull vectors in all sorts of directions, changing both their lengths and where they point. Some vectors behave differently. They stay on the line they span, whether they keep their direction, reverse it, or collapse to zero.

These vectors are **eigenvectors**, and the scale factors are their **eigenvalues**.

It's a simple idea that gets at how a matrix behaves. That's why it's so useful across physics, engineering, and data science.

<br/>

## **Definitions of eigenvalues and eigenvectors** {#特徵值與特徵向量的定義}

### **The defining equation** {#基本定義}

Let $A$ be an $n \times n$ square matrix. Suppose there is a **nonzero vector** $\mathbf{x}$ and a scalar $\lambda$ such that

$$
\boxed{A\mathbf{x} = \lambda\mathbf{x}}
$$

Then $\lambda$ is an **eigenvalue** of $A$, and $\mathbf{x}$ is an **eigenvector** associated with $\lambda$.

:::warning Eigenvectors are nonzero
An eigenvector **must be nonzero**. For every scalar $\lambda$, the zero vector $\mathbf{0}$ satisfies $A\mathbf{0} = \lambda\mathbf{0} = \mathbf{0}$. That equation tells us nothing about the scale factor.
:::

### **What the equation means geometrically** {#幾何意義}

For an eigenvector, the image under $T(\mathbf{x}) = A\mathbf{x}$ is a scalar multiple of the original vector. In real space, it stays on the same line through the origin.

In the diagram, the vectors $\mathbf{v}_1, \mathbf{v}_2$ change length and direction. The eigenvector $\mathbf{x}$ is scaled along its own line.

![An eigenvector stays on its own line under the transformation](@site/docs/17-Linear-Algebra/05-Chapter5/assets/eigenvector-intuition.svg)

<br/>

## **One eigenvalue per eigenvector** {#特徵值的唯一性}

A matrix $A$ can have **several distinct eigenvalues**, but any given eigenvector $\mathbf{x}$ belongs to **only one** of them.

![An eigenvector determines a unique eigenvalue](@site/docs/17-Linear-Algebra/05-Chapter5/assets/eigenvalue-uniqueness.svg)

### **Why the eigenvalue is unique for a given vector** {#為什麼特徵值對於特定向量是唯一的}

Suppose $\mathbf{x}$ is an eigenvector for both $\lambda_1$ and $\lambda_2$. Then

$$
A\mathbf{x} = \lambda_1 \mathbf{x} \quad \text{and} \quad A\mathbf{x} = \lambda_2 \mathbf{x}
$$

So $\lambda_1 \mathbf{x} = \lambda_2 \mathbf{x}$, or equivalently $(\lambda_1 - \lambda_2)\mathbf{x} = \mathbf{0}$.

Since $\mathbf{x} \neq \mathbf{0}$, it follows that $\lambda_1 = \lambda_2$.

:::tip Think of a fixed output
Once we apply the transformation to $\mathbf{x}$, the matrix $A$ gives us one output, $A\mathbf{x}$. Since $A\mathbf{x} = \lambda \mathbf{x}$ says that output is a multiple of $\mathbf{x}$, there can be only one scale factor $\lambda$.
:::

### **One eigenvalue can have infinitely many eigenvectors** {#反過來一個特徵值可對應無限多個特徵向量}

The reverse relationship is different. Over the real or complex numbers, a single eigenvalue has **infinitely many** eigenvectors.

If $\mathbf{x}$ is an eigenvector for $\lambda$, then for any nonzero scalar $c$, the vector $c\mathbf{x}$ is an eigenvector for the same $\lambda$.

$$
A(c\mathbf{x}) = c(A\mathbf{x}) = c(\lambda\mathbf{x}) = \lambda(c\mathbf{x})
$$

Every nonzero vector on that line has the same eigenvalue. When the eigenspace is one-dimensional, we can describe all its eigenvectors by giving one representative and taking its nonzero scalar multiples.

<br/>

## **What a real eigenvalue does to its eigenvector** {#特徵值的正負與幾何意義}

For a real eigenvalue $\lambda$, the sign and magnitude tell us what happens along the eigenvector's line.

![How positive and negative eigenvalues affect a vector](@site/docs/17-Linear-Algebra/05-Chapter5/assets/negative-eigenvalue.svg)

| Eigenvalue | Geometric effect |
| :---------------- | :------------------------------------- |
| $\lambda > 1$ | The vector stretches along its original direction. |
| $0 < \lambda < 1$ | The vector shrinks along its original direction. |
| $\lambda < 0$ | The vector reverses direction. Its length is multiplied by $\lvert\lambda\rvert$. |
| $\lambda = 1$ | The vector stays the same. |
| $\lambda = 0$ | The entire direction collapses to the zero vector. |

<br/>

## **Finding eigenvalues with the characteristic polynomial** {#如何求特徵值特徵多項式}

### **From the definition to an equation** {#從定義到方程式}

To find the eigenvalues of $A$, start with the definition.

$$
A\mathbf{x} = \lambda\mathbf{x}
$$

Write the right side using the identity matrix: $A\mathbf{x} = \lambda I\mathbf{x}$, where $I$ is the identity. Then move everything to the left.

$$
A\mathbf{x} - \lambda I\mathbf{x} = \mathbf{0}
$$

$$
\colorbox{yellow}{$(A - \lambda I)\mathbf{x} = \mathbf{0}$}
$$

This is a **homogeneous linear system**. We need a **nontrivial solution**, meaning $\mathbf{x} \neq \mathbf{0}$.

### **When does a nontrivial solution exist?** {#非平凡解存在的條件}

The homogeneous system $(A - \lambda I)\mathbf{x} = \mathbf{0}$ has a nontrivial solution exactly when

$$
\colorbox{yellow}{$\det(A - \lambda I) = 0$}
$$

If $\det(A - \lambda I) \neq 0$, then $(A - \lambda I)$ is invertible and the system has only the trivial solution $\mathbf{x} = \mathbf{0}$.

In other words, the columns of $(A - \lambda I)$ must be **linearly dependent** for a nonzero solution to exist. For a refresher, see [Section 1.7, Linear Dependence and Linear Independence](../01-Chapter1/06-linear-dependence-independence.md).

![Deriving the characteristic polynomial from the eigenvector equation](@site/docs/17-Linear-Algebra/05-Chapter5/assets/characteristic-polynomial.svg)

### **The characteristic polynomial and characteristic equation** {#特徵多項式與特徵方程式}

Expanding $\det(A - \lambda I)$ gives a polynomial in $\lambda$ called the **characteristic polynomial**.

$$
p(\lambda) = \det(A - \lambda I)
$$

For an $n \times n$ matrix, $p(\lambda)$ has degree $n$.

Setting $p(\lambda) = 0$ gives the **characteristic equation**.

$$
\colorbox{lightblue}{$\det(A - \lambda I) = 0$}
$$

Its roots in the field we're working over are the **eigenvalues** of $A$.

:::note Counting roots
By the **fundamental theorem of algebra**, a polynomial of degree $n$ has exactly $n$ complex roots when counted with multiplicity.

**Counting with multiplicity** means counting a repeated root once for each time its factor occurs. For example, $(\lambda - 2)^3 = 0$ has the triple root $\lambda = 2$, so that root counts three times. An $n \times n$ matrix therefore has as many complex eigenvalues as its dimension when counted this way.

The number of **distinct real eigenvalues** can be less than $n$ for two reasons.

1. **Nonreal roots.** Some roots may be complex and nonreal. For example, $\lambda^2+1=0$ has roots $\pm i$.
2. **Repeated roots.** A repeated root counts just once when we're counting distinct eigenvalues.
   :::

<br/>

## **Worked examples** {#範例計算特徵值與特徵向量}

### **Example 1: A 2×2 matrix** {#範例-122-矩陣}

Find the eigenvalues and eigenvectors of $A = \begin{bmatrix} 4 & 2 \\ 3 & 3 \end{bmatrix}$.

**Step 1. Set up the characteristic equation.**

$$
A - \lambda I = \begin{bmatrix} 4 & 2 \\ 3 & 3 \end{bmatrix} - \lambda \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix} = \begin{bmatrix} 4-\lambda & 2 \\ 3 & 3-\lambda \end{bmatrix}
$$

**Step 2. Compute the determinant and set it to zero.**

$$
\det(A - \lambda I) = (4-\lambda)(3-\lambda) - (2)(3) = 0
$$

$$
12 - 4\lambda - 3\lambda + \lambda^2 - 6 = 0
$$

$$
\lambda^2 - 7\lambda + 6 = 0
$$

$$
(\lambda - 1)(\lambda - 6) = 0
$$

**Eigenvalues:** $\boxed{\lambda_1 = 1}$ and $\boxed{\lambda_2 = 6}$.

**Step 3. Find the eigenvectors for each eigenvalue.**

**For $\lambda_1 = 1$**

$$
(A - 1 \cdot I)\mathbf{x} = \begin{bmatrix} 3 & 2 \\ 3 & 2 \end{bmatrix}\mathbf{x} = \mathbf{0}
$$

The equations reduce to $3x_1 + 2x_2 = 0$, or $x_1 = -\frac{2}{3}x_2$.

Take $x_2 = 3$. Then $x_1 = -2$.

**An eigenvector:** $\mathbf{x}_1 = \begin{bmatrix} -2 \\ 3 \end{bmatrix}$, or any nonzero scalar multiple of it.

**For $\lambda_2 = 6$**

$$
(A - 6 \cdot I)\mathbf{x} = \begin{bmatrix} -2 & 2 \\ 3 & -3 \end{bmatrix}\mathbf{x} = \mathbf{0}
$$

The equations reduce to $-2x_1 + 2x_2 = 0$, so $x_1 = x_2$.

Take $x_1 = x_2 = 1$.

**An eigenvector:** $\mathbf{x}_2 = \begin{bmatrix} 1 \\ 1 \end{bmatrix}$.

### **Example 2: Verifying an eigenvalue and finding its eigenvectors** {#範例-2驗證特徵值與特徵向量}

Check whether $\lambda = 4$ is an eigenvalue of $A = \begin{bmatrix} 1 & 3 \\ 2 & 2 \end{bmatrix}$, then find a corresponding eigenvector.

Compute $\det(A - 4I)$ and check whether it's zero.

$$
A - 4I = \begin{bmatrix} 1-4 & 3 \\ 2 & 2-4 \end{bmatrix} = \begin{bmatrix} -3 & 3 \\ 2 & -2 \end{bmatrix}
$$

$$
\det(A - 4I) = (-3)(-2) - (3)(2) = 6 - 6 = 0 \quad \checkmark
$$

So $\lambda = 4$ is indeed an eigenvalue.

To find an eigenvector, solve $(A - 4I)\mathbf{x} = \mathbf{0}$.

$$
\begin{bmatrix} -3 & 3 \\ 2 & -2 \end{bmatrix}\mathbf{x} = \mathbf{0}
$$

We get $-3x_1 + 3x_2 = 0$, hence $x_1 = x_2$.

**An eigenvector:** $\mathbf{x} = \begin{bmatrix} 1 \\ 1 \end{bmatrix}$, or any nonzero scalar multiple of it.

<br/>

## **Eigenspaces** {#特徵空間-eigenspace}

### **Definition** {#定義}

For an eigenvalue $\lambda$ of $A$, its **eigenspace** $E_\lambda$ consists of all the eigenvectors with eigenvalue $\lambda$, together with the zero vector.

$$
\colorbox{yellow}{$E_\lambda = \{\mathbf{x} \in \mathbb{R}^n \mid (A - \lambda I)\mathbf{x} = \mathbf{0}\}$}
$$

### **Eigenspace = Null Space**

By definition, the eigenspace $E_\lambda$ is exactly the **null space** of $(A - \lambda I)$.

$$
\colorbox{lightblue}{$E_\lambda = \text{Null}(A - \lambda I)$}
$$

![A one-dimensional eigenspace through the origin](@site/docs/17-Linear-Algebra/05-Chapter5/assets/eigenspace-illustration.svg)

:::tip The eigenspace really is a space
To find eigenvectors, we're solving $(A - \lambda I)\mathbf{x} = \mathbf{0}$.
The solution set is the **null space** of $A-\lambda I$, which is also the **eigenspace** for $\lambda$. Only its nonzero members are eigenvectors.

This is a **subspace**, with a dimension of its own.

- If the null space is a **line** (dimension 1), every nonzero vector on the line is an eigenvector.
- If it's a **plane** (dimension 2), every nonzero vector in the plane is an eigenvector.

That explains why there are many choices. Linear combinations of vectors in the same eigenspace stay in that space, and any nonzero result is still an eigenvector.
:::

### **Eigenspace dimension and geometric multiplicity** {#eigenspace-的維度與幾何重複度}

The dimension of the eigenspace, which is the dimension of $\text{Null}(A - \lambda I)$, is the **geometric multiplicity** of the eigenvalue. We write it as $\text{gm}(\lambda)$.

By the rank–nullity theorem,

$$
\text{gm}(\lambda) = \dim(E_\lambda) = \text{nullity}(A - \lambda I) = n - \text{rank}(A - \lambda I)
$$

**What geometric multiplicity tells us**

It gives the maximum number of **linearly independent** eigenvectors for $\lambda$.

- If $\text{gm}(\lambda) = 1$, every eigenvector for $\lambda$ lies on the same line. They are scalar multiples of each other.
- If $\text{gm}(\lambda) = 2$, we can find two linearly independent eigenvectors that span a plane.

This matters for **diagonalization**. When the characteristic polynomial splits over the field we're working in, the matrix is diagonalizable exactly when each eigenvalue's geometric multiplicity equals its **algebraic multiplicity**, the number of times it occurs as a root.

:::note A refresher on the null space
For more on the null space, see [Ch2-8 Composition and Invertibility of Linear Transformations](../02-Chapter2/05-composition-invertibility.md).
:::

<br/>

## **Eigenvalues of special matrices** {#特殊矩陣的特徵值}

### **Triangular matrices** {#三角矩陣的特徵值}

For an upper or lower **triangular matrix**, its eigenvalues are its **diagonal entries**.

$$
A = \begin{bmatrix} a_{11} & * & * \\ 0 & a_{22} & * \\ 0 & 0 & a_{33} \end{bmatrix}
\quad \Rightarrow \quad
\text{The eigenvalues are } a_{11}, a_{22}, a_{33}
$$

**Why it works**

$$
A - \lambda I = \begin{bmatrix} a_{11}-\lambda & * & * \\ 0 & a_{22}-\lambda & * \\ 0 & 0 & a_{33}-\lambda \end{bmatrix}
$$

The determinant of a triangular matrix is the product of its diagonal entries.

$$
\det(A - \lambda I) = (a_{11}-\lambda)(a_{22}-\lambda)(a_{33}-\lambda) = 0
$$

The eigenvalues are therefore $\lambda = a_{11}, a_{22}, a_{33}$.

### **Diagonal matrices** {#對角矩陣的特徵值}

A **diagonal matrix** is a square matrix whose entries outside the main diagonal are all zero. It's a special kind of triangular matrix, so its eigenvalues are also its diagonal entries.

For example, take this $3 \times 3$ diagonal matrix.

$$
D = \begin{bmatrix} 2 & 0 & 0 \\ 0 & 5 & 0 \\ 0 & 0 & -3 \end{bmatrix}
$$

Its eigenvalues are $\lambda_1 = 2$, $\lambda_2 = 5$, and $\lambda_3 = -3$.

The **standard basis vectors** $\mathbf{e}_1, \mathbf{e}_2, \ldots, \mathbf{e}_n$ are corresponding eigenvectors.

Let's check that the standard basis vector $\mathbf{e}_1 = \begin{bmatrix} 1 \\ 0 \\ 0 \end{bmatrix}$ is an eigenvector for $\lambda_1 = 2$.

$$
D\mathbf{e}_1 = \begin{bmatrix} 2 & 0 & 0 \\ 0 & 5 & 0 \\ 0 & 0 & -3 \end{bmatrix} \begin{bmatrix} 1 \\ 0 \\ 0 \end{bmatrix} = \begin{bmatrix} 2 \\ 0 \\ 0 \end{bmatrix} = 2\begin{bmatrix} 1 \\ 0 \\ 0 \end{bmatrix} = 2\mathbf{e}_1
$$

It satisfies $D\mathbf{e}_1 = \lambda_1 \mathbf{e}_1$. In the same way, $\mathbf{e}_2$ goes with $\lambda_2 = 5$ and $\mathbf{e}_3$ goes with $\lambda_3 = -3$.

Multiplying a diagonal matrix by the $i$th standard basis vector picks out its $i$th diagonal entry as the scale factor.

<br/>

## **What happens to eigenvalues when we change the matrix?** {#特徵值與矩陣性質的關係}

Once we know the eigenvalues of $A$, we can find the eigenvalues of related matrices.

| Matrix | Eigenvalue for the same eigenvector |
| :--------------------- | :------------------ |
| $A$                    | $\lambda$           |
| $A^k$, for a positive integer $k$ | $\lambda^k$ |
| $A^{-1}$, if $A$ is invertible | $\frac{1}{\lambda}$ |
| $A + cI$               | $\lambda + c$       |
| $cA$                   | $c\lambda$          |

**Proof for $A^k$**

If $A\mathbf{x} = \lambda\mathbf{x}$, then

$$
A^2\mathbf{x} = A(A\mathbf{x}) = A(\lambda\mathbf{x}) = \lambda(A\mathbf{x}) = \lambda(\lambda\mathbf{x}) = \lambda^2\mathbf{x}
$$

Continuing the same way gives $A^k\mathbf{x} = \lambda^k\mathbf{x}$.

:::info The original eigenvectors still work
Every eigenvector of $A$ remains an eigenvector of the matrices in the table with the scale factor shown. A power can have additional eigenvectors. For example, squaring a diagonal matrix with entries $1$ and $-1$ gives the identity, for which every nonzero vector is an eigenvector.

A matrix is invertible exactly when 0 is not an eigenvalue. A nonzero vector sent to zero is precisely what prevents invertibility.
:::

<br/>

## **Eigenvalues, determinants, and trace** {#補充特徵值與行列式跡的關係}

Let $A$ be an $n \times n$ matrix with complex eigenvalues $\lambda_1, \lambda_2, \ldots, \lambda_n$, counted with multiplicity. They give us two useful identities.

### **Determinant** {#行列式-determinant}

$$
\colorbox{yellow}{$\det(A) = \lambda_1 \cdot \lambda_2 \cdots \lambda_n$}
$$

The determinant is the **product** of all the eigenvalues.

**Derivation.**

The characteristic polynomial is $p(\lambda) = \det(A - \lambda I)$. Its roots are the eigenvalues $\lambda_1, \lambda_2, \ldots, \lambda_n$, so it factors as follows.

$$
p(\lambda) = \det(A - \lambda I) = (-1)^n (\lambda - \lambda_1)(\lambda - \lambda_2) \cdots (\lambda - \lambda_n)
$$

Now set $\lambda = 0$.

$$
p(0) = \det(A - 0 \cdot I) = \det(A)
$$

Plugging $\lambda = 0$ into the factored form also gives

$$
p(0) = (-1)^n (0 - \lambda_1)(0 - \lambda_2) \cdots (0 - \lambda_n) = (-1)^n \cdot (-\lambda_1)(-\lambda_2) \cdots (-\lambda_n)
$$

$$
= (-1)^n \cdot (-1)^n \cdot \lambda_1 \lambda_2 \cdots \lambda_n = \lambda_1 \lambda_2 \cdots \lambda_n
$$

Therefore $\det(A) = \lambda_1 \cdot \lambda_2 \cdots \lambda_n$.

**Corollary.** $A$ is invertible exactly when $\det(A)\neq 0$, or equivalently when all eigenvalues are nonzero.

### **Trace** {#跡-trace}

$$
\colorbox{yellow}{$\text{tr}(A) = a_{11} + a_{22} + \cdots + a_{nn} = \lambda_1 + \lambda_2 + \cdots + \lambda_n$}
$$

The trace, the sum of the diagonal entries, is also the **sum** of all the eigenvalues.

**Derivation.**

The characteristic polynomial $p(\lambda) = \det(A - \lambda I)$ has degree $n$. For $n \geq 2$, its expansion has the following form. For $n=1$, the trace identity follows directly from the single entry.

$$
p(\lambda) = (-1)^n \lambda^n + (-1)^{n-1} (\text{tr}A) \lambda^{n-1} + \cdots + \det(A)
$$

Collect the terms of degree $n-1$ in $\det(A-\lambda I)$. Only the diagonal product contributes: select one diagonal entry from $(a_{11}-\lambda)(a_{22}-\lambda)\cdots(a_{nn}-\lambda)$ and take $-\lambda$ from every other factor.

Now look at the factored form.

$$
p(\lambda) = (-1)^n (\lambda - \lambda_1)(\lambda - \lambda_2) \cdots (\lambda - \lambda_n)
$$

Expanding that form gives the coefficient of $\lambda^{n-1}$ as $(-1)^n \cdot (-1) \cdot (\lambda_1 + \lambda_2 + \cdots + \lambda_n) = (-1)^{n-1}(\lambda_1 + \lambda_2 + \cdots + \lambda_n)$.

Equate the coefficients of $\lambda^{n-1}$ to get

$$
\text{tr}(A) = \lambda_1 + \lambda_2 + \cdots + \lambda_n
$$

:::tip A quick calculation for 2×2 matrices
For a $2 \times 2$ matrix $A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$, the two invariants are

- $\lambda_1 + \lambda_2 = \text{tr}(A) = a + d$
- $\lambda_1 \cdot \lambda_2 = \det(A) = ad - bc$

We can write the characteristic polynomial directly as

$$
\lambda^2 - (\text{tr}A)\lambda + \det(A) = 0
$$

:::
