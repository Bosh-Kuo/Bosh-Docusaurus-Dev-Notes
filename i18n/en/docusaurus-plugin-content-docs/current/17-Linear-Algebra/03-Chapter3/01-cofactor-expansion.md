---
title: Cofactor Expansion
sidebar_label: "3-1 Cofactor Expansion"
description: How to compute a determinant by cofactor expansion and interpret it as signed area in two dimensions or signed volume in three.
last_update:
  date: 2025-12-22
keywords:
  [
    "Linear Algebra",
    "Determinant",
    "Cofactor",
    "Minor",
    "Cofactor Expansion",
    "Parallelogram Area",
    "Parallelepiped Volume",
  ]
tags: [Linear Algebra]
---

:::note
This series draws on **Elementary Linear Algebra (Pearson New International Edition)**. This note corresponds to **Ch3-1 Cofactor Expansion**.
:::

## **Definition and notation** {#行列式的定義與符號-definition-and-notation-of-determinant}

The **determinant** is a function that takes a square matrix and returns a scalar. It tells us whether the matrix is invertible, and later we'll see how it describes what a linear transformation does to area and volume.

### **Notation** {#符號表示}

For an $n \times n$ square matrix $A$, either of these notations denotes its determinant.

$$
\det(A) = |A|
$$

If $A = \begin{bmatrix} a_{11} & a_{12} & \cdots & a_{1n} \\ a_{21} & a_{22} & \cdots & a_{2n} \\ \vdots & \vdots & \ddots & \vdots \\ a_{n1} & a_{n2} & \cdots & a_{nn} \end{bmatrix}$, we can also write the determinant with vertical bars around the entries.

$$
\det(A) = \begin{vmatrix} a_{11} & a_{12} & \cdots & a_{1n} \\ a_{21} & a_{22} & \cdots & a_{2n} \\ \vdots & \vdots & \ddots & \vdots \\ a_{n1} & a_{n2} & \cdots & a_{nn} \end{vmatrix}
$$

:::warning Square matrices only
The determinant is defined only for **square matrices**.
:::

### **The determinant of a 2×2 matrix** {#22-矩陣的行列式}

The first nontrivial case is a 2×2 matrix. For $A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$, the determinant is defined as follows.

$$
\colorbox{yellow}{$\det(A) = ad - bc$}
$$

<br/>

## **Minors and cofactors** {#子式與餘因子-minor-and-cofactor}

To compute determinants of larger matrices, we first need two ideas: minors and cofactors.

### **What is a minor?** {#子式的定義-minor}

Let $A$ be an $n \times n$ matrix. We define the **minor** $M_{ij}$ as follows.

:::info Definition
$M_{ij}$ is the determinant of the submatrix left after deleting row $i$ and column $j$ of $A$. The submatrix is $(n-1) \times (n-1)$.
:::

The diagram shows how to get the minor $M_{12}$ of a 3×3 matrix.

![The minor M12](@site/docs/17-Linear-Algebra/03-Chapter3/assets/minor-illustration.svg)

To find $M_{12}$, delete the first row (the shaded horizontal band) and the second column (the shaded vertical band). Take the determinant of the remaining 2×2 matrix.

### **What is a cofactor?** {#餘因子的定義-cofactor}

The **cofactor** $C_{ij}$ is the minor with the appropriate sign.

$$
\colorbox{yellow}{$C_{ij} = (-1)^{i+j} \cdot M_{ij}$}
$$

The factor $(-1)^{i+j}$ determines the sign, giving us a checkerboard pattern.

$$
\begin{bmatrix}
+ & - & + & - & \cdots \\
- & + & - & + & \cdots \\
+ & - & + & - & \cdots \\
- & + & - & + & \cdots \\
\vdots & \vdots & \vdots & \vdots & \ddots
\end{bmatrix}
$$

<br/>

## **The cofactor expansion formula** {#餘因子展開公式-cofactor-expansion-formula}

Minors and cofactors give us a way to define the determinant of any square matrix.

### **Theorem: Expand along any row or column** {#定理沿任意-row-或-column-展開}

For an $n \times n$ matrix $A$, you can expand the determinant along **any row or column**.

**Expansion along row $i$**

$$
\det(A) = a_{i1}C_{i1} + a_{i2}C_{i2} + \cdots + a_{in}C_{in} = \sum_{j=1}^{n} a_{ij}C_{ij}
$$

**Expansion along column $j$**

$$
\det(A) = a_{1j}C_{1j} + a_{2j}C_{2j} + \cdots + a_{nj}C_{nj} = \sum_{i=1}^{n} a_{ij}C_{ij}
$$

The result is the same whichever row or column you choose.

:::info A shortcut
Pick the row or column with the **most zeros**. Those terms vanish, so there are fewer minors to compute.
:::

### **Why cofactor expansion is recursive** {#餘因子展開的遞迴本質}

Expanding an $n \times n$ determinant gives you up to $n$ determinants of size $(n-1) \times (n-1)$. That's a **recursive definition**.

- **Base case.** For a $1 \times 1$ matrix, $\det([a]) = a$.
- **Recursive step.** For an $n \times n$ matrix, expand into subproblems of size $(n-1) \times (n-1)$.

![How cofactor expansion breaks a determinant into smaller determinants](@site/docs/17-Linear-Algebra/03-Chapter3/assets/cofactor-expansion-recursive.svg)

<br/>

## **Computing 3×3 determinants** {#33-行列式的計算-computing-33-determinants}

Let's work through how cofactor expansion applies to a 3×3 matrix.

### **Expand along the first row** {#沿第一個-row-展開}

Let $A = \begin{bmatrix} a_{11} & a_{12} & a_{13} \\ a_{21} & a_{22} & a_{23} \\ a_{31} & a_{32} & a_{33} \end{bmatrix}$. Expanding along the first row gives the following.

$$
\det(A) = a_{11}C_{11} + a_{12}C_{12} + a_{13}C_{13}
$$

Now expand each term.

$$
\begin{aligned}
\det(A) &= a_{11} \cdot (+1) \begin{vmatrix} a_{22} & a_{23} \\ a_{32} & a_{33} \end{vmatrix} + a_{12} \cdot (-1) \begin{vmatrix} a_{21} & a_{23} \\ a_{31} & a_{33} \end{vmatrix} + a_{13} \cdot (+1) \begin{vmatrix} a_{21} & a_{22} \\ a_{31} & a_{32} \end{vmatrix} \\[1em]
&= a_{11}(a_{22}a_{33} - a_{23}a_{32}) - a_{12}(a_{21}a_{33} - a_{23}a_{31}) + a_{13}(a_{21}a_{32} - a_{22}a_{31})
\end{aligned}
$$

### **Worked example** {#範例計算}

Compute $\det\begin{bmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \\ 7 & 8 & 9 \end{bmatrix}$.

**Solution.** Expand along the first row.

$$
\begin{aligned}
\det(A) &= 1 \cdot \begin{vmatrix} 5 & 6 \\ 8 & 9 \end{vmatrix} - 2 \cdot \begin{vmatrix} 4 & 6 \\ 7 & 9 \end{vmatrix} + 3 \cdot \begin{vmatrix} 4 & 5 \\ 7 & 8 \end{vmatrix} \\[0.5em]
&= 1(45 - 48) - 2(36 - 42) + 3(32 - 35) \\[0.5em]
&= 1(-3) - 2(-6) + 3(-3) \\[0.5em]
&= -3 + 12 - 9 \\[0.5em]
&= 0
\end{aligned}
$$

<br/>

## **Sarrus' rule** {#補充sarrus-法則-sarrus-rule}

**Sarrus' rule** is a quick way to remember the terms of a 3×3 determinant. It works **only for 3×3 matrices**.

![The diagonals used in Sarrus' rule](@site/docs/17-Linear-Algebra/03-Chapter3/assets/sarrus-rule.svg)

Here's how it works.

1. Copy the first two columns to the right of the matrix.
2. Multiply the three entries on each downward-right diagonal, then add the three products.
3. Multiply the three entries on each downward-left diagonal, then subtract the three products.

$$
\det(A) = (a_{11}a_{22}a_{33} + a_{12}a_{23}a_{31} + a_{13}a_{21}a_{32}) - (a_{13}a_{22}a_{31} + a_{11}a_{23}a_{32} + a_{12}a_{21}a_{33})
$$

:::warning The shortcut stops at 3×3
Sarrus' rule doesn't extend to 4×4 matrices or larger. Use cofactor expansion or another determinant method instead.
:::

<br/>

## **The geometry of determinants** {#行列式的幾何意義-geometric-interpretation-of-determinants}

The determinant also tells us how a linear transformation scales area or volume.

### **Two dimensions: Signed area of a parallelogram** {#二維空間平行四邊形的有向面積}

Consider the two-dimensional vectors $\mathbf{u} = \begin{bmatrix} a \\ c \end{bmatrix}$ and $\mathbf{v} = \begin{bmatrix} b \\ d \end{bmatrix}$. Together they span a parallelogram.

![A parallelogram and its determinant](@site/docs/17-Linear-Algebra/03-Chapter3/assets/parallelogram-area.svg)

The diagram shows the parallelogram formed by the red vector $\mathbf{u}$ and the blue vector $\mathbf{v}$. Its area is $|\det(A)|$, where $A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$.

#### **Area formula** {#面積公式}

Take the two columns of $A$ as the two sides of the parallelogram.

$$
\colorbox{yellow}{$\text{Parallelogram area} = |ad - bc| = |\det(A)|$}
$$

#### **What the sign tells us** {#有向面積的概念與意義}

The determinant gives **signed area**. Its magnitude is the usual area, while its sign records the orientation of the ordered vectors.

- $\det(A) > 0$. The smaller turn from $\mathbf{u}$ to $\mathbf{v}$ is **counterclockwise**.
- $\det(A) < 0$. The smaller turn from $\mathbf{u}$ to $\mathbf{v}$ is **clockwise**.
- $\det(A) = 0$. The vectors $\mathbf{u}$ and $\mathbf{v}$ are linearly dependent, so the area is zero.

![Positive and negative signed area](@site/docs/17-Linear-Algebra/03-Chapter3/assets/signed-area.svg)

The diagram compares positive and negative determinants. On the left the smaller turn from $\mathbf{u}$ to $\mathbf{v}$ is counterclockwise, while on the right it is clockwise.

### **Three dimensions: Signed volume of a parallelepiped** {#三維空間平行六面體的有向體積}

Consider three vectors $\mathbf{u}, \mathbf{v}, \mathbf{w} \in \mathbb{R}^3$ and form a matrix $A$ with those vectors as its columns.

$$
A = \begin{bmatrix} | & | & | \\ \mathbf{u} & \mathbf{v} & \mathbf{w} \\ | & | & | \end{bmatrix}
$$

Its volume is given by the following formula.

$$
\colorbox{yellow}{$\text{Parallelepiped volume} = |\det(A)|$}
$$

![A parallelepiped and its determinant](@site/docs/17-Linear-Algebra/03-Chapter3/assets/parallelepiped-volume.svg)

The diagram shows the parallelepiped formed by $\mathbf{u}$, $\mathbf{v}$, and $\mathbf{w}$. Its volume is $|\det(A)|$.

#### **Where the volume formula comes from** {#體積公式的直覺解釋}

Remember that $V = \text{base area} \times \text{height}$.

1. **Base area.** The parallelogram spanned by $\mathbf{u}$ and $\mathbf{v}$ has area $\|\mathbf{u} \times \mathbf{v}\|$, the magnitude of their **cross product**.
2. **Height.** If the base has nonzero area, take the length of the projection of $\mathbf{w}$ in the normal direction $\mathbf{u} \times \mathbf{v}$. If the base has zero area, the volume is zero as well.

Multiplying base area by height gives $|(\mathbf{u} \times \mathbf{v}) \cdot \mathbf{w}|$, the absolute value of the **scalar triple product**. This equals $|\det(A)|$.

#### **What signed volume tells us** {#有向體積的意義}

The sign of the determinant records orientation in three dimensions too.

- $\det(A) > 0$. The ordered triple $\mathbf{u} \to \mathbf{v} \to \mathbf{w}$ is **right-handed**.
- $\det(A) < 0$. The ordered triple is **left-handed**. Swapping any two vectors reverses that orientation.
- $\det(A) = 0$. The vectors lie in a common plane and enclose zero volume.

### **The general case: Volume in n dimensions** {#一般化n-維的超體積}

The same geometric interpretation extends to any dimension.

For $n$ vectors in $n$ dimensions, $\mathbf{v}_1, \mathbf{v}_2, \ldots, \mathbf{v}_n$, the signed $n$-dimensional volume of their **parallelotope** is the following determinant.

$$
\text{Signed volume} = \det\begin{bmatrix} | & | & & | \\ \mathbf{v}_1 & \mathbf{v}_2 & \cdots & \mathbf{v}_n \\ | & | & & | \end{bmatrix}
$$

:::info Volume scaling under a linear transformation
If the linear transformation $T: \mathbb{R}^n \to \mathbb{R}^n$ has standard matrix $A$, it scales volume by a factor of $|\det(A)|$.

If $\det(A) = 3$, for instance, the image of a region under $T$ has three times its original volume.
:::

<br/>

## **Determinants and invertibility** {#行列式與可逆性-determinants-and-invertibility}

A determinant gives us a direct test for invertibility.

### **Theorem: The determinant test** {#定理可逆性的行列式判別}

A square matrix $A$ is invertible $\Longleftrightarrow$ $\det(A) \neq 0$.

**Equivalently**, $A$ is singular $\Longleftrightarrow$ $\det(A) = 0$.

### **What that means geometrically** {#幾何解釋}

The two cases are easy to picture.

- $\det(A) \neq 0$. The columns of $A$ are linearly independent and span the full $n$-dimensional space.
- $\det(A) = 0$. The columns of $A$ are linearly dependent. The transformation collapses the space into a lower dimension and loses information, so it can't be inverted.

:::tip One more test for invertibility
We can add a new test to our list of equivalent conditions for invertibility: check whether the determinant is zero. This is especially useful in proofs.
:::

<br/>

## **Determinants of triangular matrices** {#三角矩陣的行列式-determinants-of-triangular-matrices}

For some matrices, the determinant is especially easy to find.

### **Theorem: The determinant of a triangular matrix** {#定理三角矩陣的行列式}

If $A$ is **triangular**, whether upper triangular, lower triangular, or diagonal, its determinant satisfies the formula below.

$$
\colorbox{yellow}{$\det(A) = a_{11} \cdot a_{22} \cdot a_{33} \cdots a_{nn} = \prod_{i=1}^{n} a_{ii}$}
$$

**The determinant is the product of the entries on the main diagonal.**

### **Why the formula works** {#直覺理解}

For an upper triangular matrix, expand along the first column.

$$
A = \begin{bmatrix} a_{11} & * & * & \cdots & * \\ 0 & a_{22} & * & \cdots & * \\ 0 & 0 & a_{33} & \cdots & * \\ \vdots & \vdots & \vdots & \ddots & \vdots \\ 0 & 0 & 0 & \cdots & a_{nn} \end{bmatrix}
$$

Every entry in the first column below $a_{11}$ is zero, so only the first term can contribute. The remaining submatrix is upper triangular too. Repeat the argument and you get the product of all the diagonal entries.

### **Corollary: The determinant of the identity matrix** {#推論單位矩陣的行列式}

$$
\det(I_n) = 1
$$

The identity matrix is diagonal, with a 1 in every diagonal position. Their product is 1.
