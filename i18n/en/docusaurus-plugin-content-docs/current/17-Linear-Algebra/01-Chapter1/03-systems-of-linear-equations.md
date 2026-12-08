---
title: Systems of Linear Equations
sidebar_label: "1-3 Systems of Linear Equations"
description: "How to classify and solve systems of linear equations using augmented matrices, elementary row operations, and reduced row echelon form."
last_update:
  date: 2025-12-14
keywords: ["Linear Algebra", "Systems of Linear Equations", "Augmented Matrix", "Row Echelon Form", "Reduced Row Echelon Form", "Elementary Row Operations", "Consistent", "Inconsistent", "Basic Variables", "Free Variables"]
tags: [Linear Algebra]
---

:::note
These notes follow **Elementary Linear Algebra (Pearson New International Edition)**. This article covers **Section 1.3, Systems of Linear Equations**.
:::

## **Linear equations** {#線性方程式-linear-equation}

### **Definition** {#定義}

A **linear equation** has the following form.

$$
a_1 x_1 + a_2 x_2 + \cdots + a_n x_n = b
$$

- $x_1, x_2, \ldots, x_n$ are the **variables**.
- $a_1, a_2, \ldots, a_n$ are the **coefficients**.
- $b$ is the **constant term**.

Each variable appears only to the first power, and variables are never multiplied by one another.

**Examples**

- $2x + 3y = 5$ ✓ Linear
- $3x + y - z = 2$ ✓ Linear
- $x^2 + y = 1$ ✗ Nonlinear because $x$ is squared.
- $xy + z = 3$ ✗ Nonlinear because $x$ and $y$ are multiplied.

<br/>

## **Systems of linear equations** {#線性方程組-system-of-linear-equations}

### **Definition** {#定義-1}

A **system of linear equations** is a collection of one or more linear equations. In general, we can write a system with $m$ equations in $n$ variables as follows.

$$
\begin{aligned}
a_{11}x_1 + a_{12}x_2 + \cdots + a_{1n}x_n &= b_1 \\
a_{21}x_1 + a_{22}x_2 + \cdots + a_{2n}x_n &= b_2 \\
&\vdots \\
a_{m1}x_1 + a_{m2}x_2 + \cdots + a_{mn}x_n &= b_m
\end{aligned}
$$

### **Solutions and solution sets** {#解-solution-與解集合-solution-set}

A **solution** is a vector $\mathbf{s} = \begin{bmatrix} s_1 \\ s_2 \\ \vdots \\ s_n \end{bmatrix} \in \mathbb{R}^n$ such that substituting $x_i = s_i$ makes every equation true.

The collection of all solutions is the **solution set**.

$$
\text{Solution Set} = \left\{ \begin{bmatrix} x_1 \\ x_2 \\ \vdots \\ x_n \end{bmatrix} \in \mathbb{R}^n \;\middle|\; x_1, x_2, \ldots, x_n \text{ satisfy every equation} \right\}
$$

**Example**

$$
\begin{cases}
0.80x_1 + 0.60x_2 + 0.40x_3 = 5 \\
0.20x_1 + 0.40x_2 + 0.60x_3 = 3
\end{cases}
$$

The vector $\begin{bmatrix} 2 \\ 5 \\ 1 \end{bmatrix}$ is a solution. Substitute its components into both equations to check.

$$
\begin{aligned}
0.80(2) + 0.60(5) + 0.40(1) &= 1.6 + 3.0 + 0.4 = 5 \quad \checkmark \\
0.20(2) + 0.40(5) + 0.60(1) &= 0.4 + 2.0 + 0.6 = 3 \quad \checkmark
\end{aligned}
$$

<br/>

## **How Ax = b relates to a system of equations** {#ax--b-與聯立方程式的關係}

:::tip The two roles of x in Ax = b
In the previous article, we saw that $A\mathbf{x}$ is a linear combination of the columns of $A$, with the entries of $\mathbf{x}$ as the **coefficients**.

In the system $A\mathbf{x} = \mathbf{b}$, we now call $\mathbf{x}$ the **solution** we're trying to find. The two roles can look different at first. Here's how I make sense of them: imagine you have the columns of $A$ and want to build the target vector $\mathbf{b}$ out of them. Which coefficients would you pick? That's what the entries of $\mathbf{x}$ tell you.

- From the linear-combination view, $\mathbf{x}$ contains the coefficients.
- From the system-of-equations view, $\mathbf{x}$ is the solution.

Solving the system means finding the coefficients that produce $\mathbf{b}$.
:::

Write the system in matrix form.

$$
\underbrace{\begin{bmatrix} a_{11} & a_{12} & \cdots & a_{1n} \\ a_{21} & a_{22} & \cdots & a_{2n} \\ \vdots & \vdots & \ddots & \vdots \\ a_{m1} & a_{m2} & \cdots & a_{mn} \end{bmatrix}}_{A} \underbrace{\begin{bmatrix} x_1 \\ x_2 \\ \vdots \\ x_n \end{bmatrix}}_{\mathbf{x}} = \underbrace{\begin{bmatrix} b_1 \\ b_2 \\ \vdots \\ b_m \end{bmatrix}}_{\mathbf{b}}
$$

The familiar equation $A\mathbf{x} = \mathbf{b}$ has three parts.

- $A$ is the $m \times n$ **coefficient matrix**.
- $\mathbf{x}$ is the $n \times 1$ **vector of unknowns**.
- $\mathbf{b}$ is the $m \times 1$ **constant vector** on the right-hand side.

<br/>

## **Consistent and inconsistent systems** {#consistent-與-inconsistent}

### **Definition** {#定義-2}

A system is **consistent** if it has a solution and **inconsistent** otherwise.

| Classification | Definition | Possible outcomes |
| :---: | :--- | :--- |
| **Consistent** | Has at least one solution | One solution or infinitely many solutions |
| **Inconsistent** | Has no solution | No solution |

:::info Consistency and the number of solutions
Calling a system consistent tells you a solution exists. There may be one solution or infinitely many.

- **Consistent with a unique solution.** There is exactly one solution.
- **Consistent with infinitely many solutions.** There are infinitely many solutions.
- **Inconsistent.** The solution set is empty, $\emptyset$.
:::

### **Examples side by side** {#範例比較}

| System | Solution set | Classification |
| :---: | :---: | :---: |
| $\begin{cases} 3x_1 + x_2 = 10 \\ x_1 - 3x_2 = 0 \end{cases}$ | $\left\{ \begin{bmatrix} 3 \\ 1 \end{bmatrix} \right\}$ | Consistent (unique) |
| $\begin{cases} 3x_1 + x_2 = 10 \\ 6x_1 + 2x_2 = 20 \end{cases}$ | $\left\{ \begin{bmatrix} 3 \\ 1 \end{bmatrix} + t \begin{bmatrix} -1 \\ 3 \end{bmatrix} : t \in \mathbb{R} \right\}$ | Consistent (infinitely many) |
| $\begin{cases} 3x_1 + x_2 = 10 \\ 6x_1 + 2x_2 = 0 \end{cases}$ | $\emptyset$ | Inconsistent |

<br/>

## **The geometry of a system in two variables** {#二元一次方程組的幾何意義}

In $\mathbb{R}^2$, an equation $ax + by = c$ describes a **line** when $a$ and $b$ are not both zero. When each equation describes a line, the solutions to the system are the **points the two lines share**.

![Parallel, intersecting, and coincident lines](@site/docs/17-Linear-Algebra/01-Chapter1/assets/systems-of-equations-geometry.svg)

- **No solution.** The lines are parallel and distinct, so they never meet.
- **One solution.** The lines intersect at one point.
- **Infinitely many solutions.** The lines coincide, so every point on the line solves both equations.

<br/>

## **Equivalent systems** {#等價方程組-equivalent-systems}

### **Definition** {#定義-3}

Two systems are **equivalent** if and only if they have **exactly the same solution set**.

**Examples**

| System A | System B | Solution set | Equivalent? |
| :---: | :---: | :---: | :---: |
| $\begin{cases} 3x_1 + x_2 = 10 \\ x_1 - 3x_2 = 0 \end{cases}$ | $\begin{cases} 3x_1 + x_2 = 10 \\ x_1 = 3 \end{cases}$ | $\left\{ \begin{bmatrix} 3 \\ 1 \end{bmatrix} \right\}$ | ✓ Yes |
| $\begin{cases} 3x_1 + x_2 = 10 \\ x_1 - 3x_2 = 0 \end{cases}$ | $\begin{cases} 3x_1 + x_2 = 10 \\ 6x_1 + 2x_2 = 20 \end{cases}$ | Different | ✗ No |

This gives us a way to solve a complicated system. Replace it with an easier equivalent system and solve that one instead.

<br/>

## **Augmented matrices** {#增廣矩陣-augmented-matrix}

### **Definition** {#定義-4}

Joining the coefficient matrix $A$ and the right-hand-side vector $\mathbf{b}$ gives the **augmented matrix**, written $[A \mid \mathbf{b}]$.

$$
[A \mid \mathbf{b}] = \begin{bmatrix} a_{11} & a_{12} & \cdots & a_{1n} & b_1 \\ a_{21} & a_{22} & \cdots & a_{2n} & b_2 \\ \vdots & \vdots & \ddots & \vdots & \vdots \\ a_{m1} & a_{m2} & \cdots & a_{mn} & b_m \end{bmatrix}
$$

It has size $m \times (n+1)$.

**Example**

$$
\begin{cases}
x_1 - 2x_2 - x_3 = 3 \\
3x_1 - 6x_2 - 5x_3 = 3 \\
2x_1 - x_2 + x_3 = 0
\end{cases}
$$

The corresponding augmented matrix is:

$$
[A \mid \mathbf{b}] = \left[\begin{array}{ccc|c} 1 & -2 & -1 & 3 \\ 3 & -6 & -5 & 3 \\ 2 & -1 & 1 & 0 \end{array}\right]
$$

<br/>

## **Elementary row operations** {#基本列運算-elementary-row-operations}

### **Definition** {#定義-5}

There are three **elementary row operations**.

| Type | Operation | Notation |
| :---: | :--- | :---: |
| **Interchange** | Swap two rows. | $R_i \leftrightarrow R_j$ |
| **Scaling** | Multiply a row by a **nonzero** scalar. | $kR_i \to R_i$ ($k \neq 0$) |
| **Row addition** | Add a multiple of one row to another row. | $R_i + kR_j \to R_i$ |

### **Important properties** {#重要性質}

1. **Reversibility.** Every elementary row operation has an inverse.
   - Swap the same rows again.
   - After scaling by $k$, scale by $\frac{1}{k}$.
   - After adding $k$ times a row, add $-k$ times that row.
2. **Equivalence.** Applying an elementary row operation to an augmented matrix gives a system equivalent to the original one.

$$
A\mathbf{x} = \mathbf{b} \quad \xleftrightarrow{\text{elementary row operations}} \quad A'\mathbf{x} = \mathbf{b}'
$$

### **Example: Solving a system with elementary row operations** {#範例使用基本列運算求解方程組}

$$
\begin{cases}
3x_1 + x_2 = 10 \\
x_1 - 3x_2 = 0
\end{cases}
$$

$$
\begin{bmatrix} 3 & 1 & 10 \\ 1 & -3 & 0 \end{bmatrix} \xrightarrow{R_1 \leftrightarrow R_2} \begin{bmatrix} 1 & -3 & 0 \\ 3 & 1 & 10 \end{bmatrix} \xrightarrow{R_2 - 3R_1} \begin{bmatrix} 1 & -3 & 0 \\ 0 & 10 & 10 \end{bmatrix} \xrightarrow{\frac{1}{10}R_2} \begin{bmatrix} 1 & -3 & 0 \\ 0 & 1 & 1 \end{bmatrix}
$$

The last matrix gives $x_2 = 1$. Substitute that into the first equation to get $x_1 = 3$.

<br/>

## **Row echelon form** {#列梯形式-row-echelon-form}

### **Definition** {#定義-6}

A matrix is in **row echelon form (REF)** if it meets three conditions.

1. All zero rows are at the bottom.
2. In each nonzero row, the **leading entry** (the leftmost nonzero entry) lies farther right than the leading entry in the row above.
3. Every entry below a leading entry in its column is $0$.

:::info Leading entries
A **leading entry** is the leftmost nonzero entry in a nonzero row. You'll also see it called a **pivot**.
:::

### **What row echelon form looks like** {#列梯形式的視覺特徵}

The leading entries make a staircase from the upper left to the lower right.

$$
\begin{bmatrix} \boxed{1} & * & * & * & * \\ 0 & \boxed{1} & * & * & * \\ 0 & 0 & 0 & \boxed{1} & * \\ 0 & 0 & 0 & 0 & 0 \end{bmatrix}
$$

A box marks a leading entry. The $1$s are just examples of possible nonzero entries, and $*$ stands for any number.

<br/>

## **Reduced row echelon form** {#簡化列梯形式-reduced-row-echelon-form}

### **Why use RREF?** {#為什麼需要-rref}

Once a matrix is in REF, we can solve it by **back substitution**, starting with the last nonzero row and working upward.

In **reduced row echelon form (RREF)**, you can read off the basic variables without that extra work. The other entries in each leading-entry column are zero, so each basic variable can be written directly in terms of any free variables.

### **Definition** {#定義-7}

A matrix is in RREF if it meets the three conditions for REF and these two additional conditions.

4. A column containing a leading entry has zeros in all other positions.
5. Every leading entry is $1$.

### **REF and RREF side by side** {#ref-vs-rref-比較}

$$
\text{REF: } \begin{bmatrix} 1 & 7 & 2 & -3 & 9 & 4 \\ 0 & 0 & 1 & 4 & 6 & 8 \\ 0 & 0 & 0 & \colorbox{pink}{$2$} & 3 & 5 \\ 0 & 0 & 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 & 0 & 0 \end{bmatrix} \quad \text{RREF: } \begin{bmatrix} 1 & * & 0 & 0 & * \\ 0 & 0 & 1 & 0 & * \\ 0 & 0 & 0 & 1 & * \\ 0 & 0 & 0 & 0 & 0 \end{bmatrix}
$$

The matrix on the left is in REF but not RREF. The third leading entry is $2$ instead of $1$, and there are nonzero entries above leading entries.

### **Uniqueness of RREF** {#rref-的唯一性}

:::tip Theorem 1.4
Every matrix can be transformed into a **unique** reduced row echelon form by finitely many elementary row operations.

Different sequences of row operations may get you there. The final RREF is always the same.
:::

<br/>

## **Basic and free variables** {#basic-variables-與-free-variables}

### **Definition** {#定義-8}

Once the augmented matrix is in RREF, look at the coefficient columns.

- A **basic variable** corresponds to a column containing a leading entry.
- A **free variable** corresponds to a column without a leading entry.

:::tip How I tell basic and free variables apart
1. Reduce the augmented matrix to RREF.
2. Find the leading entries. Each is the leftmost $1$ in a nonzero row.
3. Mark the variables in those pivot columns as **basic**.
4. Mark the remaining variables as **free**.

Only the coefficient columns represent variables. Leave the last column, which contains the right-hand side, out of this check.
:::

### **Example** {#範例}

Consider the following RREF.

$$
\left[\begin{array}{ccccc|c} \boxed{1} & -3 & 0 & 2 & 0 & 7 \\ 0 & 0 & \boxed{1} & 6 & 0 & 9 \\ 0 & 0 & 0 & 0 & \boxed{1} & 2 \\ 0 & 0 & 0 & 0 & 0 & 0 \end{array}\right]
$$

- The leading entries are in columns $1, 3, 5$.
- The **basic variables** are $x_1, x_3, x_5$.
- The **free variables** are $x_2, x_4$.

The corresponding equations are:

$$
\begin{cases}
x_1 - 3x_2 + 2x_4 = 7 \\
x_3 + 6x_4 = 9 \\
x_5 = 2
\end{cases}
$$

Solve each equation for its basic variable.

$$
\begin{cases}
x_1 = 7 + 3x_2 - 2x_4 \\
x_3 = 9 - 6x_4 \\
x_5 = 2
\end{cases}
$$

### **Free variables and the number of solutions** {#free-variables-與解的數量}

First confirm that the system is consistent. Then the number of free variables tells you how many solutions there are.

| Number of free variables | Outcome |
| :---: | :--- |
| $0$ | **One solution.** The equations determine every variable. |
| $\geq 1$ | **Infinitely many solutions.** The free variables can take any real values. |

<br/>

## **The general solution** {#通解-general-solution}

When a system has infinitely many solutions, we can describe them all by using the free variables as **parameters**.

### **Example** {#範例-1}

Continuing the previous example, let $x_2 = s$ and $x_4 = t$, with $s, t \in \mathbb{R}$.

$$
\mathbf{x} = \begin{bmatrix} x_1 \\ x_2 \\ x_3 \\ x_4 \\ x_5 \end{bmatrix} = \begin{bmatrix} 7 + 3s - 2t \\ s \\ 9 - 6t \\ t \\ 2 \end{bmatrix} = \begin{bmatrix} 7 \\ 0 \\ 9 \\ 0 \\ 2 \end{bmatrix} + s \begin{bmatrix} 3 \\ 1 \\ 0 \\ 0 \\ 0 \end{bmatrix} + t \begin{bmatrix} -2 \\ 0 \\ -6 \\ 1 \\ 0 \end{bmatrix}
$$

The general solution is a **particular solution** plus a **linear combination** of direction vectors. The free variables are the coefficients of that combination.

<br/>

## **How to spot an inconsistent system** {#判斷-inconsistent-的方法}

### **The telltale row** {#關鍵特徵}

After reducing the augmented matrix to REF or RREF, look for a row of this form.

$$
\begin{bmatrix} 0 & 0 & \cdots & 0 & c \end{bmatrix} \quad \text{where } c \neq 0
$$

It corresponds to $0 = c$ with $c \neq 0$. That's a contradiction, so the system is **inconsistent**.

### **Example** {#範例-2}

$$
\left[\begin{array}{ccc|c} 1 & 0 & -3 & 0 \\ 0 & 1 & 2 & 0 \\ 0 & 0 & 0 & \colorbox{pink}{$1$} \\ 0 & 0 & 0 & 0 \end{array}\right]
$$

The third row says $0x_1 + 0x_2 + 0x_3 = 1$, or $0 = 1$. That's a contradiction, so the original system has no solution.

<br/>

## **How to solve Ax = b** {#求解-ax--b-的一般步驟}

:::info Theorem 1.4 — A procedure for solving a linear system

1. Write the augmented matrix $[A \mid \mathbf{b}]$.
2. Use elementary row operations to bring it to RREF, $[R \mid \mathbf{c}]$.
3. Check whether a solution exists.
   - A row $[0 \; 0 \; \cdots \; 0 \mid c]$ with $c \neq 0$ means there is **no solution**.
4. If the system is consistent, write the corresponding equations and express the basic variables in terms of the free variables. This gives the general solution.
:::

### **Why the method works** {#為什麼這個方法有效}

Each elementary row operation replaces the original system with an equivalent one.

- **Swapping rows** changes the order of the equations.
- **Multiplying a row by a nonzero scalar** scales both sides of one equation.
- **Adding a multiple of one row to another** combines two equations and can eliminate a variable from one of them.

All three preserve the solution set. The final RREF describes the same solutions as the original system, in a form that's easier to read.

### **Worked example** {#完整範例}

Solve the following system.

$$
\begin{cases}
x_1 - 2x_2 - x_3 = 3 \\
3x_1 - 6x_2 - 5x_3 = 3 \\
2x_1 - x_2 + x_3 = 0
\end{cases}
$$

**Step 1. Write the augmented matrix.**

$$
\left[\begin{array}{ccc|c} 1 & -2 & -1 & 3 \\ 3 & -6 & -5 & 3 \\ 2 & -1 & 1 & 0 \end{array}\right]
$$

**Step 2. Reduce to RREF.**

$$
\xrightarrow{R_2 - 3R_1, \; R_3 - 2R_1} \left[\begin{array}{ccc|c} 1 & -2 & -1 & 3 \\ 0 & 0 & -2 & -6 \\ 0 & 3 & 3 & -6 \end{array}\right] \xrightarrow{R_2 \leftrightarrow R_3} \left[\begin{array}{ccc|c} 1 & -2 & -1 & 3 \\ 0 & 3 & 3 & -6 \\ 0 & 0 & -2 & -6 \end{array}\right]
$$

$$
\xrightarrow{\frac{1}{3}R_2, \; -\frac{1}{2}R_3} \left[\begin{array}{ccc|c} 1 & -2 & -1 & 3 \\ 0 & 1 & 1 & -2 \\ 0 & 0 & 1 & 3 \end{array}\right] \xrightarrow{R_1 + R_3, \; R_2 - R_3} \left[\begin{array}{ccc|c} 1 & -2 & 0 & 6 \\ 0 & 1 & 0 & -5 \\ 0 & 0 & 1 & 3 \end{array}\right]
$$

$$
\xrightarrow{R_1 + 2R_2} \left[\begin{array}{ccc|c} 1 & 0 & 0 & -4 \\ 0 & 1 & 0 & -5 \\ 0 & 0 & 1 & 3 \end{array}\right]
$$

**Step 3. Check for a solution.**

There is no row $[0 \; 0 \; 0 \mid c]$ with $c \neq 0$, so the system is consistent.

**Step 4. Read off the solution.**

$$
\mathbf{x} = \begin{bmatrix} x_1 \\ x_2 \\ x_3 \end{bmatrix} = \begin{bmatrix} -4 \\ -5 \\ 3 \end{bmatrix}
$$

There are no free variables, so this is the **unique solution**.
