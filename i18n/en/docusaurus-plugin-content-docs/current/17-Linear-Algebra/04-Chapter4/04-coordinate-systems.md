---
title: Coordinate Systems
sidebar_label: "4-4 Coordinate Systems"
description: "Describe the same vector in different bases, compute its coordinate vector, and build a matrix that converts between coordinate systems."
last_update:
  date: 2025-12-28
keywords:
  [
    "Linear Algebra",
    "Coordinate Systems",
    "Coordinate Vector",
    "Change of Basis",
    "Change of Coordinates Matrix",
    "Basis",
    "Coordinates",
    "Coordinate Map",
    "Ordered Basis",
    "Basis Matrix",
    "Transition Matrix",
    "Linear Isomorphism",
  ]
tags: [Linear Algebra]
---

:::note
These notes draw on **Elementary Linear Algebra (Pearson New International Edition)**. This article covers **Chapter 4-4, Coordinate Systems**.
:::

## **The geometry of coordinate systems** {#座標系統的幾何意義}

### **The same vector can have different coordinates** {#同一向量不同座標}

One of the useful ideas in linear algebra is that **the vector is a fixed geometric object**. Its coordinates depend on the basis you choose.

Think of a location on a map. The place stays put even if you describe it in different ways.

- Latitude and longitude: (25.0330, 121.5654)
- Street address: No. 7, Sec. 5, Xinyi Road, Xinyi District, Taipei
- Relative position: $(0, 0)$ with Taipei 101 as the origin

A vector $\mathbf{v}$ works the same way. Its geometric position stays fixed, while the **coordinates** describing it can change with the basis.

The figure shows the same vector $\mathbf{v}$ in two bases.

![The same vector expressed in two different bases](@site/docs/17-Linear-Algebra/04-Chapter4/assets/coordinate-transformation.svg)

### **A well-chosen coordinate system simplifies the problem** {#選對座標系統讓問題變簡單}

The right coordinate system can make a complicated problem much easier to work with.

**A classic example: the equation of an ellipse**

Consider an ellipse that is tilted relative to the standard axes. In standard coordinates $(x, y)$, its equation might look like this.

$$
ax^2 + bxy + cy^2 = 1
$$

The $xy$ cross term makes the equation harder to work with.

Now choose a **rotated coordinate system** $(x', y')$ whose axes line up with the principal axes of the ellipse. The equation becomes

$$
\frac{(x')^2}{a^2} + \frac{(y')^2}{b^2} = 1
$$

The cross term is gone. This is the standard form of an ellipse, where $a$ and $b$ are the lengths of its semiaxes. They play a different role from the coefficients in the first equation.

The figure compares the two equations for the same ellipse.

![An ellipse described in standard and rotated coordinates](@site/docs/17-Linear-Algebra/04-Chapter4/assets/ellipse-coordinate-systems.svg)

:::tip Why the choice of basis matters
The equations for the same vector, subspace, or linear transformation can look quite different in different coordinate systems. A good choice of basis can make them much simpler.

That's what we're doing when we diagonalize a matrix, use principal component analysis (PCA), or change bases to solve a differential equation. We're looking for a basis that makes the problem simpler.
:::

<br/>

## **Coordinate vectors** {#座標向量-coordinate-vector}

### **Definition** {#定義}

Let $\mathcal{B} = \{\mathbf{b}_1, \mathbf{b}_2, \ldots, \mathbf{b}_n\}$ be an ordered basis of a real vector space $V$. Every vector $\mathbf{v}$ in $V$ has a unique expansion

$$
\mathbf{v} = c_1\mathbf{b}_1 + c_2\mathbf{b}_2 + \cdots + c_n\mathbf{b}_n
$$

The unique coefficients $(c_1, c_2, \ldots, c_n)$ form the **coordinate vector of $\mathbf{v}$ relative to $\mathcal{B}$**, which we write as follows.

$$
\boxed{[\mathbf{v}]_\mathcal{B} = \begin{bmatrix} c_1 \\ c_2 \\ \vdots \\ c_n \end{bmatrix}}
$$

Here is the geometric interpretation.

![Coefficients along basis directions form a coordinate vector](@site/docs/17-Linear-Algebra/04-Chapter4/assets/coordinate-vector-definition.svg)

:::info How to picture it
Think of the directions in $\mathcal{B} = \{\mathbf{b}_1, \mathbf{b}_2, \ldots, \mathbf{b}_n\}$ as a new set of coordinate axes.

- $\mathbf{v}$ is the vector itself. The figure shows it in the standard coordinates of $\mathbb{R}^n$.
- $[\mathbf{v}]_\mathcal{B}$ records the coefficients of the same vector in the new basis $\mathcal{B}$.

The coordinate vector $[\mathbf{v}]_\mathcal{B}$ tells you how far to go along $\mathbf{b}_1$ (the coefficient $c_1$), along $\mathbf{b}_2$ (the coefficient $c_2$), and so on to reach $\mathbf{v}$.
:::

<br/>

## **Computing a coordinate vector** {#計算座標向量}

In $V = \mathbb{R}^n$, suppose you know the vector $\mathbf{v}$ and the basis $\mathcal{B} = \{\mathbf{b}_1, \mathbf{b}_2, \ldots, \mathbf{b}_n\}$. To find $[\mathbf{v}]_\mathcal{B}$, solve

$$
c_1\mathbf{b}_1 + c_2\mathbf{b}_2 + \cdots + c_n\mathbf{b}_n = \mathbf{v}
$$

Put the basis vectors in the columns of a matrix.

$$
P_\mathcal{B} = [\mathbf{b}_1 \ \mathbf{b}_2 \ \cdots \ \mathbf{b}_n]
$$

The original equation becomes a matrix equation.

$$
P_\mathcal{B} \begin{bmatrix} c_1 \\ c_2 \\ \vdots \\ c_n \end{bmatrix} = \mathbf{v}
$$

### **The formula** {#理論公式}

The matrix $P_\mathcal{B}$ is invertible because $\mathcal{B}$ is a basis of the whole space. Thus

$$
\colorbox{yellow}{$[\mathbf{v}]_\mathcal{B} = P_\mathcal{B}^{-1}\mathbf{v}$}
$$

### **How to compute the coordinates** {#實際計算方法}

There are two common ways to solve the system.

1. **With numerical software.** Solve the linear system directly in MATLAB or NumPy without first computing $P_\mathcal{B}^{-1}$.
2. **By hand.** Row reduce the augmented matrix $[P_\mathcal{B} \ | \ \mathbf{v}]$ to RREF.
   - This avoids having to calculate the inverse explicitly.
   - You could use the same row operations to find the inverse. Here you only need to apply them to one right-hand side.

### **Example 1. Compute a coordinate vector** {#範例-1計算座標向量}

Let $\mathcal{B} = \left\{ \mathbf{b}_1 = \begin{bmatrix} 1 \\ 0 \end{bmatrix}, \mathbf{b}_2 = \begin{bmatrix} 1 \\ 2 \end{bmatrix} \right\}$ be a basis of $\mathbb{R}^2$.

Find the coordinate vector $[\mathbf{v}]_\mathcal{B}$ of $\mathbf{v} = \begin{bmatrix} 4 \\ 6 \end{bmatrix}$ relative to $\mathcal{B}$.

**Solution**

We'll use the formula $[\mathbf{v}]_\mathcal{B} = P_\mathcal{B}^{-1}\mathbf{v}$ with the following basis matrix.

$$
P_\mathcal{B} = [\mathbf{b}_1 \ \mathbf{b}_2] = \begin{bmatrix} 1 & 1 \\ 0 & 2 \end{bmatrix}
$$

**Step 1. Compute $P_\mathcal{B}^{-1}$.**

For an invertible $2 \times 2$ matrix $\begin{bmatrix} a & b \\ c & d \end{bmatrix}$, the inverse is $\frac{1}{ad-bc}\begin{bmatrix} d & -b \\ -c & a \end{bmatrix}$.

$$
P_\mathcal{B}^{-1} = \frac{1}{(1)(2)-(1)(0)}\begin{bmatrix} 2 & -1 \\ 0 & 1 \end{bmatrix} = \frac{1}{2}\begin{bmatrix} 2 & -1 \\ 0 & 1 \end{bmatrix} = \begin{bmatrix} 1 & -1/2 \\ 0 & 1/2 \end{bmatrix}
$$

**Step 2. Compute $[\mathbf{v}]_\mathcal{B} = P_\mathcal{B}^{-1}\mathbf{v}$.**

$$
[\mathbf{v}]_\mathcal{B} = \begin{bmatrix} 1 & -1/2 \\ 0 & 1/2 \end{bmatrix} \begin{bmatrix} 4 \\ 6 \end{bmatrix} = \begin{bmatrix} 4 - 3 \\ 0 + 3 \end{bmatrix} = \begin{bmatrix} 1 \\ 3 \end{bmatrix}
$$

The resulting coordinate vector is

$$
[\mathbf{v}]_\mathcal{B} = \begin{bmatrix} 1 \\ 3 \end{bmatrix}
$$

**Check.** $1 \cdot \begin{bmatrix} 1 \\ 0 \end{bmatrix} + 3 \cdot \begin{bmatrix} 1 \\ 2 \end{bmatrix} = \begin{bmatrix} 1 \\ 0 \end{bmatrix} + \begin{bmatrix} 3 \\ 6 \end{bmatrix} = \begin{bmatrix} 4 \\ 6 \end{bmatrix}$ ✓

The figure shows how $\mathbf{v}$ splits into $1$ times $\mathbf{b}_1$ plus $3$ times $\mathbf{b}_2$.

![A vector decomposed into one copy of the first basis vector and three of the second](@site/docs/17-Linear-Algebra/04-Chapter4/assets/example-coordinate-vector.svg)

<br/>

## **The coordinate map** {#座標映射-coordinate-mapping}

### **Definition and basic properties** {#座標映射的定義與性質}

Let $\mathcal{B}$ be an ordered basis for an $n$-dimensional real vector space $V$. Define the **coordinate map** by

$$
\phi_\mathcal{B}: V \to \mathbb{R}^n, \quad \mathbf{v} \mapsto [\mathbf{v}]_\mathcal{B}
$$

This map sends each vector in $V$ to its coordinate vector in $\mathbb{R}^n$.

:::tip The coordinate map is a bijection

The map has two key properties.

1. **One-to-one (injective).** Different vectors have different coordinate vectors.
   - Review the [one-to-one definition in Chapter 2-8](../02-Chapter2/05-composition-invertibility.md#一對一-one-to-one--injective).
2. **Onto (surjective).** Every coordinate vector comes from some vector in the space.
   - Review the [onto definition in Chapter 2-8](../02-Chapter2/05-composition-invertibility.md#映成-onto--surjective).

Together, these properties make the coordinate map a **bijection** between $V$ and $\mathbb{R}^n$.

That lets us translate a problem in the abstract vector space $V$ into one in the familiar space $\mathbb{R}^n$.
:::

### **The coordinate map preserves linear structure** {#座標映射保持線性結構}

The coordinate map also **preserves vector addition and scalar multiplication**.

$$
\begin{aligned}
[\mathbf{u} + \mathbf{v}]_\mathcal{B} &= [\mathbf{u}]_\mathcal{B} + [\mathbf{v}]_\mathcal{B} \\[6pt]
[c\mathbf{u}]_\mathcal{B} &= c[\mathbf{u}]_\mathcal{B}
\end{aligned}
$$

**Proof.** Let $[\mathbf{u}]_\mathcal{B} = \begin{bmatrix} u_1 \\ \vdots \\ u_n \end{bmatrix}$ and $[\mathbf{v}]_\mathcal{B} = \begin{bmatrix} v_1 \\ \vdots \\ v_n \end{bmatrix}$. Then

$$
\mathbf{u} = u_1\mathbf{b}_1 + \cdots + u_n\mathbf{b}_n, \quad \mathbf{v} = v_1\mathbf{b}_1 + \cdots + v_n\mathbf{b}_n
$$

Add the two expansions.

$$
\mathbf{u} + \mathbf{v} = (u_1 + v_1)\mathbf{b}_1 + \cdots + (u_n + v_n)\mathbf{b}_n
$$

Their sum has the following coordinate vector.

$$
[\mathbf{u} + \mathbf{v}]_\mathcal{B} = \begin{bmatrix} u_1 + v_1 \\ \vdots \\ u_n + v_n \end{bmatrix} = [\mathbf{u}]_\mathcal{B} + [\mathbf{v}]_\mathcal{B}
$$

The proof for scalar multiplication is similar. ∎

Since the coordinate map is linear and bijective, it is an **isomorphism**. It preserves the vector space structure.

The figure illustrates the correspondence between $V$ and $\mathbb{R}^n$.

![A coordinate map pairing vectors with their coordinate columns](@site/docs/17-Linear-Algebra/04-Chapter4/assets/coordinate-mapping.svg)

<br/>

## **The change-of-coordinates matrix** {#基底轉換矩陣-change-of-coordinates-matrix}

### **The setup** {#問題背景}

Suppose the same vector space $V$ has two bases.

- Basis $\mathcal{B} = \{\mathbf{b}_1, \ldots, \mathbf{b}_n\}$
- Basis $\mathcal{C} = \{\mathbf{c}_1, \ldots, \mathbf{c}_n\}$

A vector $\mathbf{v}$ in $V$ has coordinate columns $[\mathbf{v}]_\mathcal{B}$ and $[\mathbf{v}]_\mathcal{C}$ in the two bases. Their entries can differ.

> How can we compute $[\mathbf{v}]_\mathcal{C}$ from $[\mathbf{v}]_\mathcal{B}$?

### **Definition** {#定義-1}

There is a unique matrix $\underset{\mathcal{C} \leftarrow \mathcal{B}}{P}$ such that the following equation holds for every vector in the space.

$$
\boxed{[\mathbf{v}]_\mathcal{C} = \underset{\mathcal{C} \leftarrow \mathcal{B}}{P} \cdot [\mathbf{v}]_\mathcal{B}}
$$

This is the **change-of-coordinates matrix from $\mathcal{B}$ to $\mathcal{C}$**. It converts $\mathcal{B}$ coordinates to $\mathcal{C}$ coordinates.

:::tip Reading the notation
Read the subscript $\mathcal{C} \leftarrow \mathcal{B}$ on $\underset{\mathcal{C} \leftarrow \mathcal{B}}{P}$ as a conversion from $\mathcal{B}$ coordinates to $\mathcal{C}$ coordinates.

The arrow points to the destination basis.
:::

### **How to find the change-of-coordinates matrix** {#如何計算基底轉換矩陣}

The columns of $\underset{\mathcal{C} \leftarrow \mathcal{B}}{P}$ are the vectors of the basis $\mathcal{B}$, written in $\mathcal{C}$ coordinates.

$$
\underset{\mathcal{C} \leftarrow \mathcal{B}}{P} = \begin{bmatrix} [\mathbf{b}_1]_\mathcal{C} & [\mathbf{b}_2]_\mathcal{C} & \cdots & [\mathbf{b}_n]_\mathcal{C} \end{bmatrix}
$$

To convert from $\mathcal{B}$ coordinates to $\mathcal{C}$ coordinates, you need to know what each basis vector from $\mathcal{B}$ looks like in $\mathcal{C}$.

### **Example 2. Compute a change-of-coordinates matrix** {#範例-2計算基底轉換矩陣}

Let $\mathcal{B} = \left\{ \mathbf{b}_1 = \begin{bmatrix} 1 \\ 1 \end{bmatrix}, \mathbf{b}_2 = \begin{bmatrix} 1 \\ -1 \end{bmatrix} \right\}$ and $\mathcal{C} = \left\{ \mathbf{c}_1 = \begin{bmatrix} 1 \\ 0 \end{bmatrix}, \mathbf{c}_2 = \begin{bmatrix} 0 \\ 1 \end{bmatrix} \right\}$ be two bases of $\mathbb{R}^2$.

Notice that $\mathcal{C}$ is the standard basis.

Find $\underset{\mathcal{C} \leftarrow \mathcal{B}}{P}$.

**Solution**

Since $\mathcal{C}$ is the standard basis, $[\mathbf{v}]_\mathcal{C} = \mathbf{v}$. The standard coordinate column is the vector's usual component form.

Thus

$$
[\mathbf{b}_1]_\mathcal{C} = \mathbf{b}_1 = \begin{bmatrix} 1 \\ 1 \end{bmatrix}, \quad [\mathbf{b}_2]_\mathcal{C} = \mathbf{b}_2 = \begin{bmatrix} 1 \\ -1 \end{bmatrix}
$$

Putting those columns together gives the matrix.

$$
\underset{\mathcal{C} \leftarrow \mathcal{B}}{P} = \begin{bmatrix} [\mathbf{b}_1]_\mathcal{C} & [\mathbf{b}_2]_\mathcal{C} \end{bmatrix} = \begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix}
$$

**Check.** Suppose $[\mathbf{v}]_\mathcal{B} = \begin{bmatrix} 2 \\ 3 \end{bmatrix}$. Expanding it in the basis gives

$$
\mathbf{v} = 2\mathbf{b}_1 + 3\mathbf{b}_2 = 2\begin{bmatrix} 1 \\ 1 \end{bmatrix} + 3\begin{bmatrix} 1 \\ -1 \end{bmatrix} = \begin{bmatrix} 5 \\ -1 \end{bmatrix}
$$

We get the same result using the change-of-coordinates matrix.

$$
[\mathbf{v}]_\mathcal{C} = \underset{\mathcal{C} \leftarrow \mathcal{B}}{P} \cdot [\mathbf{v}]_\mathcal{B} = \begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix} \begin{bmatrix} 2 \\ 3 \end{bmatrix} = \begin{bmatrix} 5 \\ -1 \end{bmatrix} \quad \checkmark
$$

<br/>

## **Properties of change-of-coordinates matrices** {#基底轉換矩陣的性質}

### **Property 1. The matrix is invertible** {#性質-1轉換矩陣必可逆}

The change-of-coordinates matrix $\underset{\mathcal{C} \leftarrow \mathcal{B}}{P}$ is **invertible**.

**Why?** Each coordinate map is a bijection, so converting between the two sets of coordinates is a bijection as well. Its matrix must be invertible.

Think of it this way. Once you can convert from $\mathcal{B}$ coordinates to $\mathcal{C}$ coordinates, you can go back the other way.

### **Property 2. The inverse reverses the conversion** {#性質-2反向轉換}

The matrix that converts from $\mathcal{C}$ coordinates back to $\mathcal{B}$ coordinates is the inverse of the original matrix.

$$
\colorbox{yellow}{$\underset{\mathcal{B} \leftarrow \mathcal{C}}{P} = \left(\underset{\mathcal{C} \leftarrow \mathcal{B}}{P}\right)^{-1}$}
$$

To see why, suppose $[\mathbf{v}]_\mathcal{C} = \underset{\mathcal{C} \leftarrow \mathcal{B}}{P} \cdot [\mathbf{v}]_\mathcal{B}$. Then

$$
[\mathbf{v}]_\mathcal{B} = \left(\underset{\mathcal{C} \leftarrow \mathcal{B}}{P}\right)^{-1} \cdot [\mathbf{v}]_\mathcal{C}
$$

This is exactly the conversion from $\mathcal{C}$ back to $\mathcal{B}$.

### **Property 3. Coordinate changes compose** {#性質-3連鎖轉換}

For three bases $\mathcal{B}, \mathcal{C}, \mathcal{D}$, we have

$$
\underset{\mathcal{D} \leftarrow \mathcal{B}}{P} = \underset{\mathcal{D} \leftarrow \mathcal{C}}{P} \cdot \underset{\mathcal{C} \leftarrow \mathcal{B}}{P}
$$

This is consistent with the associativity of matrix multiplication. Read the product from right to left. It first converts from $\mathcal{B}$ to $\mathcal{C}$, then from $\mathcal{C}$ to $\mathcal{D}$.

### **Example 3. Find the reverse conversion** {#範例-3計算反向轉換矩陣}

Use the bases in Example 2 to compute $\underset{\mathcal{B} \leftarrow \mathcal{C}}{P}$.

**Solution**

$$
\underset{\mathcal{B} \leftarrow \mathcal{C}}{P} = \left(\underset{\mathcal{C} \leftarrow \mathcal{B}}{P}\right)^{-1} = \begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix}^{-1}
$$

For an invertible $2 \times 2$ matrix $\begin{bmatrix} a & b \\ c & d \end{bmatrix}$, the inverse is $\frac{1}{ad-bc}\begin{bmatrix} d & -b \\ -c & a \end{bmatrix}$.

$$
\underset{\mathcal{B} \leftarrow \mathcal{C}}{P} = \frac{1}{(1)(-1)-(1)(1)}\begin{bmatrix} -1 & -1 \\ -1 & 1 \end{bmatrix} = \frac{1}{-2}\begin{bmatrix} -1 & -1 \\ -1 & 1 \end{bmatrix} = \begin{bmatrix} 1/2 & 1/2 \\ 1/2 & -1/2 \end{bmatrix}
$$

**Check.** Suppose $[\mathbf{v}]_\mathcal{C} = \begin{bmatrix} 5 \\ -1 \end{bmatrix}$. The reverse conversion gives

$$
[\mathbf{v}]_\mathcal{B} = \underset{\mathcal{B} \leftarrow \mathcal{C}}{P} \cdot [\mathbf{v}]_\mathcal{C} = \begin{bmatrix} 1/2 & 1/2 \\ 1/2 & -1/2 \end{bmatrix} \begin{bmatrix} 5 \\ -1 \end{bmatrix} = \begin{bmatrix} 2 \\ 3 \end{bmatrix} \quad \checkmark
$$

<br/>

## **A practical way to compute the matrix in R^n** {#在-rn-空間中的實用計算方法}

When $V = \mathbb{R}^n$, there is a convenient formula for converting from $\mathcal{B}$ to $\mathcal{C}$. The inverse converts from $\mathcal{C}$ back to $\mathcal{B}$.

Let $P_\mathcal{B}$ and $P_\mathcal{C}$ be the matrices formed by putting the vectors of $\mathcal{B}$ and $\mathcal{C}$ in their columns.

$$
P_\mathcal{B} = [\mathbf{b}_1 \ \mathbf{b}_2 \ \cdots \ \mathbf{b}_n], \quad P_\mathcal{C} = [\mathbf{c}_1 \ \mathbf{c}_2 \ \cdots \ \mathbf{c}_n]
$$

Then the change-of-coordinates matrix is

$$
\underset{\mathcal{C} \leftarrow \mathcal{B}}{P} = P_\mathcal{C}^{-1} P_\mathcal{B}
$$

### **Deriving the formula** {#轉換公式的推導}

By the definition of a coordinate vector,

$$
\mathbf{v} = P_\mathcal{B} [\mathbf{v}]_\mathcal{B} = P_\mathcal{C} [\mathbf{v}]_\mathcal{C}
$$

The two expressions represent the same vector, so

$$
P_\mathcal{C} [\mathbf{v}]_\mathcal{C} = P_\mathcal{B} [\mathbf{v}]_\mathcal{B}
$$

Multiply both sides on the left by $P_\mathcal{C}^{-1}$.

$$
[\mathbf{v}]_\mathcal{C} = P_\mathcal{C}^{-1} P_\mathcal{B} [\mathbf{v}]_\mathcal{B}
$$

It follows that $\underset{\mathcal{C} \leftarrow \mathcal{B}}{P} = P_\mathcal{C}^{-1} P_\mathcal{B}$.

### **Computing the matrix by row reduction** {#使用-row-reduction-計算}

Row reduction gives the same answer without computing the inverse explicitly.

$$
\left[ P_\mathcal{C} \ | \ P_\mathcal{B} \right] \xrightarrow{\text{RREF}} \left[ I \ | \ \underset{\mathcal{C} \leftarrow \mathcal{B}}{P} \right]
$$

Reducing the left half of $[P_\mathcal{C} \ | \ P_\mathcal{B}]$ to the identity has the same effect as multiplying the entire augmented matrix on the left by $P_\mathcal{C}^{-1}$. The right half then becomes $P_\mathcal{C}^{-1} P_\mathcal{B}$, the desired matrix.

### **Example 4. Use row reduction to find the matrix** {#範例-4使用-row-reduction-計算}

Let $\mathcal{B} = \left\{ \begin{bmatrix} 1 \\ 2 \end{bmatrix}, \begin{bmatrix} 3 \\ 5 \end{bmatrix} \right\}$ and $\mathcal{C} = \left\{ \begin{bmatrix} 1 \\ 1 \end{bmatrix}, \begin{bmatrix} 1 \\ 2 \end{bmatrix} \right\}$.

Find $\underset{\mathcal{C} \leftarrow \mathcal{B}}{P}$.

**Solution**

$$
P_\mathcal{B} = \begin{bmatrix} 1 & 3 \\ 2 & 5 \end{bmatrix}, \quad P_\mathcal{C} = \begin{bmatrix} 1 & 1 \\ 1 & 2 \end{bmatrix}
$$

Set up the augmented matrix and row reduce it.

$$
\left[ P_\mathcal{C} \ | \ P_\mathcal{B} \right] = \left[\begin{array}{cc|cc} 1 & 1 & 1 & 3 \\ 1 & 2 & 2 & 5 \end{array}\right]
$$

$$
\xrightarrow{R_2 - R_1}
\left[\begin{array}{cc|cc} 1 & 1 & 1 & 3 \\ 0 & 1 & 1 & 2 \end{array}\right]
\xrightarrow{R_1 - R_2}
\left[\begin{array}{cc|cc} 1 & 0 & 0 & 1 \\ 0 & 1 & 1 & 2 \end{array}\right]
$$

Read the result off the right half.

$$
\underset{\mathcal{C} \leftarrow \mathcal{B}}{P} = \begin{bmatrix} 0 & 1 \\ 1 & 2 \end{bmatrix}
$$

<br/>
