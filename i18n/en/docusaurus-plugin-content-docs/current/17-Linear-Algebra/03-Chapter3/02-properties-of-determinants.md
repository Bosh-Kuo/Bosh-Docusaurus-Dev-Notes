---
title: Properties of Determinants
sidebar_label: "3-2 Properties of Determinants"
description: How row operations change determinants, how determinants behave under transposition and multiplication, and what they tell you about invertibility.
last_update:
  date: 2025-12-23
keywords:
  [
    "Linear Algebra",
    "Determinant Properties",
    "Row Operations",
    "Invertibility",
    "Transpose Determinant",
    "Multiplicative Property",
    "Invertible Matrices",
    "Transpose",
  ]
tags: [Linear Algebra]
---

:::note
This series draws on **Elementary Linear Algebra (Pearson New International Edition)**. This note corresponds to **Ch3-2 Properties of Determinants**.
:::

## **How row operations affect the determinant** {#row-operations-對行列式的影響-effect-of-row-operations}

Row operations can turn a matrix into triangular form, where its determinant is much faster to compute. The trick is keeping track of how each kind of row operation affects the result.

### **The three elementary row operations** {#三種-row-operations-的影響法則}

Let $A$ be an $n \times n$ matrix.

1.  **Row interchange**
    If $B$ is obtained from $A$ by swapping two rows, then
    $$
    \colorbox{lightpink}{$\det(B) = -\det(A)$}
    $$
2.  **Row scaling**
    If $B$ is obtained from $A$ by multiplying one row by a scalar $k$, then
    $$
    \colorbox{lightgreen}{$\det(B) = k \cdot \det(A)$}
    $$
3.  **Row replacement**
    If $B$ is obtained from $A$ by adding a multiple of one row to another, then
    $$
    \colorbox{lightblue}{$\det(B) = \det(A)$}
    $$

### **What happens geometrically** {#幾何直覺與視覺化}

In two dimensions the determinant gives the signed area of the parallelogram spanned by the row vectors. Its absolute value gives ordinary area, or volume in higher dimensions.

![How row operations affect area](@site/docs/17-Linear-Algebra/03-Chapter3/assets/row-operations-effect.svg)

- **Shear (row replacement).** Adding a multiple of one row to another shears the shape. In the animation, the shape changes but its base and height stay the same, so its **area stays the same**.
- **Scaling.** Multiplying a row by $k$ multiplies the signed area by $k$ and the ordinary area by $|k|$.
- **Swap.** Exchanging the two row vectors reverses their **orientation**, flipping the sign of the determinant.

<br/>

## **Key algebraic properties** {#更多重要代數性質-key-algebraic-properties}

Determinants also behave predictably when you transpose a matrix or multiply two matrices.

### **Determinant of a transpose** {#轉置矩陣的行列式-determinant-of-transpose}

For any square matrix $A$, the determinant of its transpose equals the original determinant.

$$
\colorbox{yellow}{$\det(A^T) = \det(A)$}
$$

So **every determinant rule for rows also applies to columns**. Swapping two columns, for example, flips the sign.

![The area before and after transposing a matrix](@site/docs/17-Linear-Algebra/03-Chapter3/assets/transpose-determinant.svg)

Transposing interchanges rows and columns by reflecting the entries across the main diagonal. In the diagram, the two pairs of vectors can look different, but they span parallelograms with the same area.

### **Determinant of a product** {#相乘矩陣的行列式-multiplicative-property}

For square matrices $A$ and $B$ of the same size,

$$
\colorbox{yellow}{$\det(AB) = \det(A) \cdot \det(B)$}
$$

:::warning Addition works differently
Determinants are multiplicative. In general, though, $\det(A+B) \neq \det(A) + \det(B)$.
:::

![Area scaling under a composition of linear transformations](@site/docs/17-Linear-Algebra/03-Chapter3/assets/determinant-multiplicative-property.svg)

In the diagram, $B$ first scales signed area by $\det(B)$, then $A$ scales it by $\det(A)$. The combined signed scaling factor is their product.

<br/>

## **Determinants and invertibility** {#行列式與可逆矩陣-determinants-and-invertibility}

One of the main uses of a determinant is telling you whether a matrix has an inverse.

### **The invertibility test** {#可逆性的判別準則}

A square matrix $A$ is **invertible** exactly when its determinant is nonzero.

$$
\colorbox{orange}{$A \text{ is invertible} \iff \det(A) \neq 0$}
$$

Here's what that says about the corresponding transformation.

- If $\det(A) = 0$, the transformation collapses at least one dimension, for example by mapping a three-dimensional space into a plane. It has no inverse.
- If $\det(A) \neq 0$, the transformation preserves the full dimension of the space.

### **Situations that force a zero determinant** {#特殊零行列式情況}

The determinant of $A$ is $0$ if any of these conditions hold.

- A row or column is all zeros.
- Two rows or columns are identical.
- Two rows or columns are proportional.

:::tip A faster way to compute determinants
We used cofactor expansion in the previous section, but try brute-forcing a $5 \times 5$ determinant by hand and it gets old fast.

Try combining these steps.

1. **Row replacement.** Add multiples of rows to other rows to zero out as many entries as you can without changing the determinant.
2. **Triangular form.** Once the matrix is triangular, its determinant is the product of its main diagonal entries.
3. **Swaps.** Flip the sign once for each row swap. An even number of swaps leaves the sign unchanged.

:::
