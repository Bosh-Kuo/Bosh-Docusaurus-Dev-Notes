---
title: Reshaping Commit History with Interactive Git Rebase
sidebar_label: "[Git] Interactive Git Rebase"
description: How to use git rebase -i to edit, reorder, and combine commits, with examples of what can happen when you rewrite commits on a shared branch.
last_update:
  date: 2024-05-12
keywords:
  - Developer Tools
  - Git
  - Git Rebase
tags:
  - Developer Tools
  - Git
---

## **What Git rebase is for** {#git-rebase-的用途}

Most people know **`git rebase`** as a way to replay one branch's commits on top of another. It also has a handy **interactive mode** that lets you go through a series of commits and decide what to do with each one.

1. Change a commit message.
2. Combine commits.
3. Reorder commits.
4. Drop commits you no longer need.

Let's walk through what interactive rebase can do.

## **Starting an interactive rebase** {#啟動互動模式}

The basic command looks like this.

```bash
git rebase -i <base commit>
```

**`<base commit>`** tells Git where the range starts. The range includes everything after `<base commit>` through `HEAD`, excluding the base commit itself.

:::tip
What if you want to edit the very first commit? This form can't reach it because it excludes the base commit itself. To include the root commit in the interactive rebase, run `git rebase -i --root`.
:::

Say my history looks like this, with **HEAD** at **D**. If I run `git rebase -i A`, I can rearrange **B** through **D**. If I move **HEAD** to **C** and run the same command, I can rearrange **B** through **C**.

```mermaid
gitGraph
    commit id: "A"
    commit id: "B"
    commit id: "C"
    commit id: "D"
```

:::note
Commit IDs are SHA-1 strings that can look like gibberish, so it's hard to tell which commit an ID refers to at a glance. I usually use `HEAD~` and `HEAD^` to refer to a position relative to `HEAD`. On a history without merge commits, the two work the same way. See [What HEAD~ and HEAD^ mean when going back through Git history](https://blog.csdn.net/albertsh/article/details/106448035).
:::

## **Interactive rebase commands** {#互動模式指令}

### **pick** {#pick}

**`pick`** is the basic operation. It keeps the commit as it is when Git replays it. If I only want to change the messages or order of a few commits in a series, I leave **pick** next to the ones I want to keep as they are.

### **reword** {#reword}

**`reword`** lets you change a commit's message without changing its contents.

### **edit** {#edit}

**`edit`** pauses the rebase at that commit so you can change its contents. You can edit, add, or delete files, for example. When you're done, run `git commit --amend` to update the commit, then resume the rebase. This comes in handy when you spot a mistake or realize you left something out of a commit.

### **squash** {#squash}

**`squash`** folds one or more commits into the preceding commit. It's useful for tidying up several small changes. Git combines the selected commits with the previous one and prompts you to edit the resulting commit message.

### **fixup** {#fixup}

**`fixup`** is a variation on **squash**. It also folds a commit into the previous one, but it keeps the previous commit's message and skips the editor. This is handy when a commit simply fixes a mistake in the previous one and doesn't need a message of its own.

### **drop** {#drop}

**`drop`** removes a commit from the rewritten history. Use it when you realize a commit was a mistake or you no longer need its changes.

## **What to watch for when rewriting history** {#使用-git-rebase-互動模式的風險與注意事項}

Except for **pick**, the commands above change the commits they act on. If you've already pushed a commit, or another branch depends on it, rewriting it can affect anyone working on those branches. The commits you can safely rewrite are the ones you haven't pushed and that other branches don't depend on.

Two kinds of conflicts can catch you by surprise when you rewrite commits.

1. **Setting up a conflict down the road.**
2. **Hitting a conflict with a later commit during the rebase.**

### **Surprise 1. Setting up a conflict down the road** {#意外情況製造潛在衝突}

Take the commit history in the diagram below.

Each commit in this example adds a text file following the same pattern. Commit A adds `A.txt`, with the single letter `A` as its contents and `add A` as its commit message. The same rule applies from A through F.

```mermaid
gitGraph
    commit id: "A"
    commit id: "B"
    branch feature
    checkout feature
    commit id: "E"
    commit id: "F"
    checkout main
    commit id: "C"
    commit id: "D"
```

Now I run `git rebase -i HEAD~3` and select **commit B** to edit.

```
edit B add B
pick C add C
pick D add D
```

Say I change the contents of `B.txt` in commit B to this.

```
B => edit B
```

I run `git commit --amend` to save that change. Here's what the history looks like after the rebase.

Both `main` and `feature` still have a commit with the message `add B`. On `main`, `B.txt` contains **`B => edit B`**. On `feature`, it still contains **`B`**. The hashes of commits **B** through **D** on `main` have also changed.

That's because **`feature`** still depends on the original commit B. When I rewrite B on **`main`**, Git leaves the original history that `feature` points to in place and creates new commits on `main` starting at B. When I first made `feature`, I expected both branches to have the same `B.txt`. Now they have different versions, which could cause a conflict when I merge `feature` back into `main`.

```mermaid
gitGraph
    commit id: "A"
    commit id: "B'" tag: "message: add B"
    branch feature
    checkout feature
    commit id: "B" tag: "message: add B"
    commit id: "E"
    commit id: "F"
    checkout main
    commit id: "C'"
    commit id: "D'"
```

### **Surprise 2. Hitting a conflict with a later commit** {#意外情況直接與後面的-commit-發生衝突}

Using the same history, let's look at what happens when a change to an earlier commit conflicts directly with a later one.

Again, I run `git rebase -i HEAD~3` and select **commit B** to edit.

```
edit B add B
pick C add C
pick D add D
```

This time, say I add `D.txt` in **B**, even though **D** originally added it, and give it the contents `new D`. Both commits now touch the same line in `D.txt`. Once I've saved my changes with `git commit --amend` and resumed the rebase, Git can't resolve the difference on its own. I have to resolve the conflict manually and keep in mind any branches that still depend on the original commit **B**.

## **References** {#reference}

- **[Rebase](https://git-tutorial.readthedocs.io/zh/latest/rebase.html#id3)**
- **[Interactive rebase](https://zlargon.gitbooks.io/git-tutorial/content/patch/rebase_interactive.html)**
- **[Tidying up commits with interactive Git rebase](https://www.gss.com.tw/blog/%E4%BD%BF%E7%94%A8-git-rebase-interactive-%E6%A8%A1%E5%BC%8F%E6%95%B4%E7%90%86-commit)**
