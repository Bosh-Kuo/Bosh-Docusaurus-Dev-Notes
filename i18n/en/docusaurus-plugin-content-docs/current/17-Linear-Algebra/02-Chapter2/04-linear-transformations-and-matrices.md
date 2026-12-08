---
title: Linear Transformations and Matrices
sidebar_label: "2-7 Linear Transformations and Matrices"
description: How to recognize linear transformations, represent them with matrices, and find their range and kernel.
last_update:
  date: 2025-12-21
keywords:
  [
    "Linear Algebra",
    "Linear Transformation",
    "Matrix Transformation",
    "Range",
    "Kernel",
    "Null Space",
    "Standard Matrix",
    "Additivity",
    "Homogeneity",
    "Standard Basis",
    "Column Space",
    "Matrix Representation",
    "Vector Spaces",
  ]
tags: [Linear Algebra]
---

:::note
These notes follow **Elementary Linear Algebra (Pearson New International Edition)**. This page covers **Section 2-7, Linear Transformations and Matrices**.
:::

## **From Functions to Transformations** {#從函數到變換-from-functions-to-transformations}

So far we've mostly treated matrices as tables of numbers. Now we can think of them as tools that act on vectors. **Linear transformations** give us a way to describe that action and see how matrices are connected to functions.

A **function** $T$ from a set $V$ to a set $W$, written $T: V \to W$, assigns each element $\mathbf{v}$ in $V$ exactly one element $T(\mathbf{v})$ in $W$.

When $V$ and $W$ are vector spaces, we use the following terms.

| Term | Meaning |
| :------------------------ | :----------------------------------------------------------- |
| **Transformation** | A function between vector spaces |
| **Operator** | A transformation from a vector space to itself ($T: V \to V$) |
| **Domain** | The set of inputs $V$ |
| **Codomain** | The set $W$ that contains the outputs |
| **Range / image** | The set of outputs the function actually produces, $\{T(\mathbf{v}) \mid \mathbf{v} \in V\}$ |

<br/>

## **Definition of a Linear Transformation** {#線性變換的定義-definition-of-linear-transformation}

In linear algebra, we focus on transformations that preserve the vector-space operations. These are **linear transformations**.

### **Definition** {#定義}

Let $V$ and $W$ be vector spaces over the same field. A transformation $T: V \to W$ is **linear** if and only if it satisfies both of the following for all $\mathbf{u}, \mathbf{v} \in V$ and all scalars $c$.

$$
\boxed{
\begin{aligned}
&\text{(i) Additivity} && T(\mathbf{u} + \mathbf{v}) = T(\mathbf{u}) + T(\mathbf{v}) \\[0.5em]
&\text{(ii) Homogeneity} && T(c\mathbf{u}) = cT(\mathbf{u})
\end{aligned}
}
$$

We can combine these into one equivalent condition.

$$
\colorbox{yellow}{$T(c_1\mathbf{u} + c_2\mathbf{v}) = c_1T(\mathbf{u}) + c_2T(\mathbf{v})$}
$$

More generally, a linear transformation preserves **linear combinations**.

$$
T(c_1\mathbf{v}_1 + c_2\mathbf{v}_2 + \cdots + c_k\mathbf{v}_k) = c_1T(\mathbf{v}_1) + c_2T(\mathbf{v}_2) + \cdots + c_kT(\mathbf{v}_k)
$$

### **A Useful Property** {#重要性質}

A linear transformation must send the zero vector to the zero vector.

$$
\colorbox{yellow}{$T(\mathbf{0}) = \mathbf{0}$}
$$

**Proof.** $T(\mathbf{0}) = T(0 \cdot \mathbf{v}) = 0 \cdot T(\mathbf{v}) = \mathbf{0}$. $\square$

:::tip A quick test for nonlinearity
If $T(\mathbf{0}) \neq \mathbf{0}$, then $T$ **cannot be linear**.

Take $T(x) = 2x + 3$.

- $T(0) = 2(0) + 3 = 3 \neq 0$

The constant term $+3$ moves the origin, so $T(x) = 2x + 3$ **isn't linear**.

A quick way to remember it is **“linear maps fix the origin.”** A nonzero translation rules out linearity. Passing this test alone doesn't prove that a transformation is linear.
:::

<br/>

## **Examples of Linear Transformations** {#線性變換的範例-examples-of-linear-transformations}

### **Example 1 — The Zero Transformation** {#範例-1零變換-zero-transformation}

Define $T_0: V \to W$ by $T_0(\mathbf{v}) = \mathbf{0}$ for every $\mathbf{v} \in V$.

This is linear because both conditions hold for any $\mathbf{u}, \mathbf{v} \in V$ and any scalar $c$.

- $T_0(\mathbf{u} + \mathbf{v}) = \mathbf{0} = \mathbf{0} + \mathbf{0} = T_0(\mathbf{u}) + T_0(\mathbf{v})$ ✓
- $T_0(c\mathbf{u}) = \mathbf{0} = c \cdot \mathbf{0} = cT_0(\mathbf{u})$ ✓

### **Example 2 — The Identity Transformation** {#範例-2恆等變換-identity-transformation}

Define $I: V \to V$ by $I(\mathbf{v}) = \mathbf{v}$ for every $\mathbf{v} \in V$.

This transformation is linear too.

- $I(\mathbf{u} + \mathbf{v}) = \mathbf{u} + \mathbf{v} = I(\mathbf{u}) + I(\mathbf{v})$ ✓
- $I(c\mathbf{u}) = c\mathbf{u} = cI(\mathbf{u})$ ✓

### **Example 3 — Scaling by a Scalar** {#範例-3純量乘法變換}

Define $T_k: V \to V$ by $T_k(\mathbf{v}) = k\mathbf{v}$ for a fixed scalar $k$.

- $T_k(\mathbf{u} + \mathbf{v}) = k(\mathbf{u} + \mathbf{v}) = k\mathbf{u} + k\mathbf{v} = T_k(\mathbf{u}) + T_k(\mathbf{v})$ ✓
- $T_k(c\mathbf{u}) = k(c\mathbf{u}) = c(k\mathbf{u}) = cT_k(\mathbf{u})$ ✓

### **Example 4 — Matrix Transformations** {#範例-4矩陣變換-matrix-transformation}

Given an $m \times n$ matrix $A$, define $T_A: \mathbb{R}^n \to \mathbb{R}^m$ by $T_A(\mathbf{x}) = A\mathbf{x}$.

The properties of matrix multiplication give

- $T_A(\mathbf{u} + \mathbf{v}) = A(\mathbf{u} + \mathbf{v}) = A\mathbf{u} + A\mathbf{v} = T_A(\mathbf{u}) + T_A(\mathbf{v})$ ✓
- $T_A(c\mathbf{u}) = A(c\mathbf{u}) = cA\mathbf{u} = cT_A(\mathbf{u})$ ✓

**This is the most important example in this section.** Every matrix naturally defines a linear transformation.

<br/>

## **The Geometry of Matrix Transformations** {#矩陣變換的幾何意義-geometric-interpretation-of-matrix-transformations}

A linear transformation between real coordinate spaces has a standard matrix $A$. Often we can tell what the transformation does geometrically just by looking at $A$.

Here are some familiar linear transformations of $\mathbb{R}^2$ and their standard matrices.

### **Scaling** {#縮放變換-scaling}

The matrix $A = \begin{bmatrix} s_x & 0 \\ 0 & s_y \end{bmatrix}$ scales the $x$ and $y$ components by $s_x$ and $s_y$, respectively.

![Scaling Transformation](@site/docs/17-Linear-Algebra/02-Chapter2/assets/scaling-transformation.svg)

### **Rotation** {#旋轉變換-rotation}

The matrix $R_\theta = \begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}$ rotates vectors counterclockwise by angle $\theta$ about the origin.

![Rotation Transformation](@site/docs/17-Linear-Algebra/02-Chapter2/assets/rotation-transformation.svg)

### **Reflection** {#反射變換-reflection}

The matrix $\begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}$ reflects vectors across the $x$-axis, flipping them vertically.

![Reflection Transformation](@site/docs/17-Linear-Algebra/02-Chapter2/assets/reflection-transformation.svg)

### **Shear** {#剪切變換-shear}

The matrix $\begin{bmatrix} 1 & k \\ 0 & 1 \end{bmatrix}$ shears in the $x$ direction.

![Shear Transformation](@site/docs/17-Linear-Algebra/02-Chapter2/assets/linear-transformation-geometry.svg)

Watch how the animation changes the unit square. The origin stays fixed, and in this example the grid lines stay straight, parallel, and evenly spaced within each family. In general, linear maps send lines to lines or points. For an invertible map, parallel lines stay parallel and distinct.

<br/>

## **The Standard Matrix** {#標準矩陣-standard-matrix}

### **What Is a Standard Matrix?** {#什麼是標準矩陣}

A transformation $T$ gives us a rule, such as "rotate counterclockwise by 45 degrees." A **matrix** turns that rule into something we can calculate with.

Every linear transformation $T: \mathbb{R}^n \to \mathbb{R}^m$ has a unique matrix $A$ in the standard bases such that

$$
T(\mathbf{x}) = A\mathbf{x}
$$

We call $A$ the **standard matrix** of $T$.

### **How to Build the Standard Matrix** {#如何建構標準矩陣}

To find the standard matrix, ask where the **standard basis vectors** go. The result $T(\mathbf{x})$ is the **image** of $\mathbf{x}$ under $T$.

Here's how it works in $\mathbb{R}^2$.

1. Start with the basis vectors $\mathbf{e}_1 = \begin{bmatrix} 1 \\ 0 \end{bmatrix}$ and $\mathbf{e}_2 = \begin{bmatrix} 0 \\ 1 \end{bmatrix}$.
2. Find their images $T(\mathbf{e}_1)$ and $T(\mathbf{e}_2)$.
3. Put the images into the matrix as **columns**, in the same order.

$$
\colorbox{yellow}{$A = \Big[ T(\mathbf{e}_1) \ \ \big| \ \ T(\mathbf{e}_2) \ \ \big| \ \ \dots \ \ \big| \ \ T(\mathbf{e}_n) \Big]$}
$$

:::tip Why are the basis vectors enough?
How can knowing what happens to $\mathbf{e}_1$ and $\mathbf{e}_2$ tell us what happens to every $\mathbf{x}$?

Any vector $\mathbf{x} = \begin{bmatrix} x_1 \\ x_2 \end{bmatrix}$ can be written as $\mathbf{x} = x_1\mathbf{e}_1 + x_2\mathbf{e}_2$. If $T$ is linear, then

$$
T(\mathbf{x}) = T(x_1\mathbf{e}_1 + x_2\mathbf{e}_2) = x_1 \colorbox{yellow}{$T(\mathbf{e}_1)$} + x_2 \colorbox{yellow}{$T(\mathbf{e}_2)$}
$$

That's exactly how the product $A\mathbf{x}$ works. Once we know the images of the basis vectors, we can work out the image of any vector.
:::

### **Building the Matrix Visually** {#圖解建構過程}

The diagram builds the standard matrix $A$ from the images of the basis vectors.

![Constructing a standard matrix from the images of the basis vectors](@site/docs/17-Linear-Algebra/02-Chapter2/assets/standard-matrix-construction.svg)

:::tip What a column means
**Column $j$** of $A$ is $T(\mathbf{e}_j)$, the image of the $j$th standard basis vector.
:::

### **Worked Examples** {#經典範例集錦-classic-examples}

Let's practice building the standard matrix with a few examples.

#### **Example 1 — Projection** {#範例-1投影變換-projection}

Let $T: \mathbb{R}^2 \to \mathbb{R}^2$ be projection onto the $x$-axis. Find its standard matrix $A$.

**Solution**

1. $\mathbf{e}_1 = (1, 0)$ lies on the $x$-axis, so projection leaves it unchanged. $T(\mathbf{e}_1) = \begin{bmatrix} 1 \\ 0 \end{bmatrix}$.
2. $\mathbf{e}_2 = (0, 1)$ lies on the $y$-axis, so projection sends it to the origin. $T(\mathbf{e}_2) = \begin{bmatrix} 0 \\ 0 \end{bmatrix}$.

$$
A = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}
$$

To project $\mathbf{x} = (3, 5)$, compute $A\mathbf{x} = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}\begin{bmatrix} 3 \\ 5 \end{bmatrix} = \begin{bmatrix} 3 \\ 0 \end{bmatrix}$. The $y$-component disappears, as expected.

---

#### **Example 2 — Finding Other Images When Two Are Known** {#範例-2已知線性轉換在兩個向量上的值求其他向量的像}

Suppose $T: \mathbb{R}^2 \to \mathbb{R}^2$ is linear and we know

$$
T\begin{bmatrix} 1 \\ 1 \end{bmatrix} = \begin{bmatrix} 2 \\ 3 \end{bmatrix}, \qquad T\begin{bmatrix} 1 \\ -1 \end{bmatrix} = \begin{bmatrix} 4 \\ -1 \end{bmatrix}.
$$

Find the images of the following vectors.

1. $T\left(\begin{bmatrix} 3 \\ 3 \end{bmatrix}\right)$
2. $T\left(\begin{bmatrix} 1 \\ 0 \end{bmatrix}\right)$ and $T\left(\begin{bmatrix} 0 \\ 1 \end{bmatrix}\right)$

**Solution**

**(1) Find $T\left(\begin{bmatrix} 3 \\ 3 \end{bmatrix}\right)$**

First notice how the vectors are related.

$$
\begin{bmatrix} 3 \\ 3 \end{bmatrix} = 3\begin{bmatrix} 1 \\ 1 \end{bmatrix}
$$

Since $T$ is linear, it satisfies **homogeneity**, $T(c\mathbf{v}) = cT(\mathbf{v})$. That gives

$$
T\left(\begin{bmatrix} 3 \\ 3 \end{bmatrix}\right) = T\left(3\begin{bmatrix} 1 \\ 1 \end{bmatrix}\right) = 3T\left(\begin{bmatrix} 1 \\ 1 \end{bmatrix}\right) = 3\begin{bmatrix} 2 \\ 3 \end{bmatrix} = \begin{bmatrix} 6 \\ 9 \end{bmatrix}
$$

**(2) Find $T\left(\begin{bmatrix} 1 \\ 0 \end{bmatrix}\right)$**

Write $\begin{bmatrix} 1 \\ 0 \end{bmatrix}$ as a linear combination of the vectors whose images we know.

$$
\begin{bmatrix} 1 \\ 0 \end{bmatrix} = \frac{1}{2}\begin{bmatrix} 1 \\ 1 \end{bmatrix} + \frac{1}{2}\begin{bmatrix} 1 \\ -1 \end{bmatrix}
$$

Then use **additivity** and homogeneity.

$$
T\left(\begin{bmatrix} 1 \\ 0 \end{bmatrix}\right) = \frac{1}{2}T\left(\begin{bmatrix} 1 \\ 1 \end{bmatrix}\right) + \frac{1}{2}T\left(\begin{bmatrix} 1 \\ -1 \end{bmatrix}\right) = \frac{1}{2}\begin{bmatrix} 2 \\ 3 \end{bmatrix} + \frac{1}{2}\begin{bmatrix} 4 \\ -1 \end{bmatrix} = \begin{bmatrix} 3 \\ 1 \end{bmatrix}
$$

**(3) Find $T\left(\begin{bmatrix} 0 \\ 1 \end{bmatrix}\right)$**

Decompose this vector in the same way.

$$
\begin{bmatrix} 0 \\ 1 \end{bmatrix} = \frac{1}{2}\begin{bmatrix} 1 \\ 1 \end{bmatrix} - \frac{1}{2}\begin{bmatrix} 1 \\ -1 \end{bmatrix}
$$

So

$$
T\left(\begin{bmatrix} 0 \\ 1 \end{bmatrix}\right) = \frac{1}{2}T\left(\begin{bmatrix} 1 \\ 1 \end{bmatrix}\right) - \frac{1}{2}T\left(\begin{bmatrix} 1 \\ -1 \end{bmatrix}\right) = \frac{1}{2}\begin{bmatrix} 2 \\ 3 \end{bmatrix} - \frac{1}{2}\begin{bmatrix} 4 \\ -1 \end{bmatrix} = \begin{bmatrix} -1 \\ 2 \end{bmatrix}
$$

---

#### **Example 3 — Using Basis Images to Transform Any Vector** {#範例-3由基底向量求一般向量的線性轉換}

From the previous example, we know

$$
T\left(\begin{bmatrix} 1 \\ 0 \end{bmatrix}\right) = \begin{bmatrix} 3 \\ 1 \end{bmatrix}, \quad T\left(\begin{bmatrix} 0 \\ 1 \end{bmatrix}\right) = \begin{bmatrix} -1 \\ 2 \end{bmatrix}
$$

Find the image of an arbitrary vector $\mathbf{x} = \begin{bmatrix} x_1 \\ x_2 \end{bmatrix}$ under $T$.

**Solution**

Write the vector in the standard basis.

$$
\begin{bmatrix} x_1 \\ x_2 \end{bmatrix} = x_1\begin{bmatrix} 1 \\ 0 \end{bmatrix} + x_2\begin{bmatrix} 0 \\ 1 \end{bmatrix}
$$

By linearity,

$$
\begin{aligned}
T\left(\begin{bmatrix} x_1 \\ x_2 \end{bmatrix}\right) &= x_1 T\left(\begin{bmatrix} 1 \\ 0 \end{bmatrix}\right) + x_2 T\left(\begin{bmatrix} 0 \\ 1 \end{bmatrix}\right) \\[0.5em]
&= x_1\begin{bmatrix} 3 \\ 1 \end{bmatrix} + x_2\begin{bmatrix} -1 \\ 2 \end{bmatrix} \\[0.5em]
&= \begin{bmatrix} 3x_1 - x_2 \\ x_1 + 2x_2 \end{bmatrix}
\end{aligned}
$$

We can also write that as a matrix product.

$$
\colorbox{yellow}{$T(\mathbf{x}) = \begin{bmatrix} 3 & -1 \\ 1 & 2 \end{bmatrix}\begin{bmatrix} x_1 \\ x_2 \end{bmatrix}$}
$$

---

#### **Example 4 — Checking Whether a Transformation Is Linear** {#範例-4驗證一個轉換是否為線性轉換}

Define $T: \mathbb{R}^2 \to \mathbb{R}^2$ by

$$
T\left(\begin{bmatrix} x_1 \\ x_2 \end{bmatrix}\right) = \begin{bmatrix} 2x_1 - x_2 \\ x_1 \end{bmatrix}
$$

Prove that $T$ is linear.

**Solution**

**(1) Check additivity**

Let $\mathbf{u} = \begin{bmatrix} u_1 \\ u_2 \end{bmatrix}$ and $\mathbf{v} = \begin{bmatrix} v_1 \\ v_2 \end{bmatrix}$. First compute

$$
T(\mathbf{u} + \mathbf{v}) = T\left(\begin{bmatrix} u_1 + v_1 \\ u_2 + v_2 \end{bmatrix}\right) = \begin{bmatrix} 2(u_1 + v_1) - (u_2 + v_2) \\ u_1 + v_1 \end{bmatrix}
$$

Now compute the two images separately and add them.

$$
T(\mathbf{u}) + T(\mathbf{v}) = \begin{bmatrix} 2u_1 - u_2 \\ u_1 \end{bmatrix} + \begin{bmatrix} 2v_1 - v_2 \\ v_1 \end{bmatrix} = \begin{bmatrix} 2(u_1 + v_1) - (u_2 + v_2) \\ u_1 + v_1 \end{bmatrix}
$$

The results agree, so $T$ is additive. ✓

**(2) Check homogeneity**

Let $c$ be any scalar.

$$
T(c\mathbf{u}) = T\left(\begin{bmatrix} cu_1 \\ cu_2 \end{bmatrix}\right) = \begin{bmatrix} 2cu_1 - cu_2 \\ cu_1 \end{bmatrix} = c\begin{bmatrix} 2u_1 - u_2 \\ u_1 \end{bmatrix} = cT(\mathbf{u})
$$

This proves homogeneity. ✓

Since $T$ is additive and homogeneous, it is linear.

---

#### **Example 5 — Writing a Linear Transformation as a Matrix** {#範例-5將線性轉換表示為矩陣轉換}

For the transformation in the previous example, find $A$ such that $T(\mathbf{x}) = A\mathbf{x}$.

**Solution**

Read the coefficients directly from the definition.

$$
A = \begin{bmatrix} 2 & -1 \\ 1 & 0 \end{bmatrix}
$$

Multiplying by $A$ gives the same result as applying $T$.

$$
A\begin{bmatrix} x_1 \\ x_2 \end{bmatrix} = \begin{bmatrix} 2x_1 - x_2 \\ x_1 \end{bmatrix} = T\left(\begin{bmatrix} x_1 \\ x_2 \end{bmatrix}\right) \quad \checkmark
$$

:::tip The main theorem
**Every linear transformation from $\mathbb{R}^n$ to $\mathbb{R}^m$ can be represented by a matrix.**
:::

<br/>

## **Range and Kernel** {#值域與核-range-and-kernel}

Two subspaces matter here. The **range** lives in the codomain, and the **kernel** lives in the domain.

![Range and kernel of a linear transformation](@site/docs/17-Linear-Algebra/02-Chapter2/assets/range-and-kernel.svg)

In the diagram for $T: V \to W$, the **kernel** in orange contains everything in $V$ that maps to the **zero vector**. The **range** in green is the part of $W$ that $T$ actually reaches.

### **Range / Image** {#值域-range--image}

The **range** of $T: V \to W$, written $\text{Range}(T)$ or $\text{Im}(T)$, is the set of **all output vectors**.

$$
\text{Range}(T) = \{T(\mathbf{v}) \mid \mathbf{v} \in V\}
$$

In other words, which vectors come out when we try every possible input $\mathbf{x}$?

### **Kernel / Null Space** {#核-kernel--null-space}

The **kernel** of $T: V \to W$, written $\text{Ker}(T)$ or $\text{Null}(T)$, is the set of **all input vectors** that map to the **zero vector**.

$$
\colorbox{yellow}{$\text{Ker}(T) = \{\mathbf{v} \in V \mid T(\mathbf{v}) = \mathbf{0}\}$}
$$

:::tip Think of $T$ as a machine

- The **range** is what the machine can produce.
- The **kernel** is what the machine grinds down to zero.
  :::

**For matrix transformations**

When $T_A(\mathbf{x}) = A\mathbf{x}$, the kernel is the solution set of the homogeneous system $A\mathbf{x} = \mathbf{0}$. This is the **null space** of $A$.

### **How the Range Relates to the Column Space** {#值域與行空間-column-space-的關係}

Why is the range of a matrix transformation exactly the span of the matrix's columns?

Think about how matrix multiplication works. Let $A = [\mathbf{a}_1 \ \mathbf{a}_2 \ \dots \ \mathbf{a}_n]$. Then

$$
A\mathbf{x} = x_1\mathbf{a}_1 + x_2\mathbf{a}_2 + \dots + x_n\mathbf{a}_n
$$

**Every output $T(\mathbf{x})$ is a linear combination of the columns of $A$.**

And every such combination is an output, because you can use its coefficients as the input vector. So the range is the span of the columns.

$$
\colorbox{yellow}{\text{Range}(T) = \text{Span}\{\text{Columns of } A\} = \text{Col}(A)}
$$

:::tip Range and kernel in matrix terms

- The **kernel** is the **null space**. Solve $A\mathbf{x}=\mathbf{0}$.
- The **range** is the **column space**. Take the span of the columns, $\text{Span}(\text{Cols})$.
  :::
