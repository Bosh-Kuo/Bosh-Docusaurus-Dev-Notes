---
title: Working on Multiple Branches at Once with Git Worktree
sidebar_label: "[Git] Git Worktree"
description: How I use Git worktree to avoid the problems that come up when switching branches.
last_update:
  date: 2023-11-08
keywords:
  - Developer Tools
  - Git
  - Git Worktree
tags:
  - Developer Tools
  - Git
---

## **What can go wrong when switching branches** {#git-工作流程中常見的切換分支問題}

Git is how teams of all sizes keep track of code changes, merge new features, and keep the codebase stable as more people work on it. As a project grows, teams usually agree on a Git workflow so everyone collaborates the same way. If you've worked on a team that uses Git, you've probably seen this **Git Flow** diagram.

<img src= "https://res.cloudinary.com/djtoo8orh/image/upload/v1699373286/Docusaurus%20Blog/%E9%96%8B%E7%99%BC%E5%B7%A5%E5%85%B7/Git%20Worktree/Git-flow_nydjxg.png" width="500"/>

<p >
Image source: <a href="https://nvie.com/posts/a-successful-git-branching-model/">A successful Git branching model</a>
</p>

There are plenty of other workflows, including **GitHub Flow** and **GitLab Flow**. They all use branches to separate different stages of work. Whichever workflow a team picks, we often have to switch branches to handle different tasks.

Say I'm working on one branch and need to jump to another. If any local changes would be overwritten by files on the target branch, Git warns me.

```bash
error: Your local changes to the following files would be overwritten by checkout:
        <file name>
Please commit your changes or stash them before you switch branches.
Aborting
```

At this point, I usually have two options.

1. Run `git stash` on the current branch, switch to the other branch and finish the task, then switch back and run `git stash pop`.
2. Make a temporary commit on the current branch, switch to the other branch and finish the task, then switch back. If the temporary commit is still at the tip of the branch, run `git reset --soft HEAD~1` to undo it and keep the changes staged.

Both approaches let me get my original changes back, but it's easy to lose track of them. Suppose I get tasks on `feature-1` and `feature-2` at the same time and both take a while. By the time I finish, I might have forgotten which branch I was on when I stashed my changes or made that temporary commit. And if I need to go back and forth to check something while working on both, I might run into the same checkout warning again.

That's where Git worktree comes in.

<br/>

## **How to use Git worktree** {#git-worktree-的使用方法}

Before I found Git worktree, I used to wonder why Git couldn't just leave the files I was editing on my current branch. If my uncommitted changes stayed put when I switched branches, wouldn't that avoid the conflict?

After some searching, I found that Git worktree does what I was looking for. It gives a branch its own **working directory**. That directory can live outside the original project folder, but it still belongs to the same Git repository. When I need to work on another branch without committing or stashing my current changes, I can make a worktree for that branch and start working in that directory.

### **A simple Git worktree example** {#簡單的-git-worktree-使用範例}

Here I'm editing `A.txt` and `B.txt` on `main` in `~/Desktop/Experiments/Git-Experiment`.

![](https://res.cloudinary.com/djtoo8orh/image/upload/v1699373286/Docusaurus%20Blog/%E9%96%8B%E7%99%BC%E5%B7%A5%E5%85%B7/Git%20Worktree/main-branch_juppqo.png)

Now suppose an urgent request comes in to fix a small bug in `C.txt`. I need a branch called `branchC` for the fix. I'm still working on `A.txt` and `B.txt`, so I don't want to commit or stash them or carry those edits over to `branchC`. Here's what I run.

```bash
git worktree add -b branchC ../branchCFolder main
```

This creates a working directory at `../branchCFolder` and a branch called `branchC` based on `main`. When I open `../branchCFolder`, I'm already on `branchC`, and my edits to `A.txt` and `B.txt` are still in the original directory.

![](https://res.cloudinary.com/djtoo8orh/image/upload/v1699373286/Docusaurus%20Blog/%E9%96%8B%E7%99%BC%E5%B7%A5%E5%85%B7/Git%20Worktree/branchC_stjwcj.png)

Once I've fixed and committed `C.txt`, I no longer need the worktree. I can remove it in one of two ways.

- Use the `remove` command.

```
git worktree remove ~/Desktop/Experiments/branchCFolder
```

- If you already deleted `branchCFolder` by hand, run `prune` to clean up the record. This command immediately prunes all eligible stale records.

```
git worktree prune --expire now
```

If I only delete the folder, the `.git` directory under `~/Desktop/Experiments/Git-Experiment` still has a record of the worktree. Trying to create another worktree at `branchCFolder` later would fail.

<br/>

## **How Git worktree works** {#git-worktree-的工作原理與概念}

Let's look inside `branchCFolder` from the previous example. Turn on hidden files and you'll find a `.git` file containing this line.

```
gitdir: /Users/boshkuo/Desktop/Experiments/Git-Experiment/.git/worktrees/branchCFolder
```

It points to where Git stores the repository information for this worktree.

Now open `/Users/boshkuo/Desktop/Experiments/Git-Experiment/.git/worktrees/branchCFolder`. There are a few files in that directory.

- **gitdir**

```
/Users/boshkuo/Desktop/Experiments/branchCFolder/.git
```

The `gitdir` file contains the path back to the worktree's `.git` file. Both are plain text files. They point to each other so Git can find the working directory and its metadata.

- **HEAD**

```
ref: refs/heads/branchC
```

This tells us that the worktree is on `branchC`.

<br/>

## **Common Git worktree commands** {#常見-git-worktree-指令}

### **Create a worktree** {#創建新的工作目錄}

```bash
# Create a worktree for the given branch or commit.
git worktree add <worktree-path> <branch-or-commit>

# Create a worktree with a detached HEAD, without checking out a branch.
git worktree add --detach <worktree-path> <commit-hash>

# Create a worktree and a new branch starting from <base-branch>.
git worktree add -b <new-branch> <worktree-path> <base-branch>

# Force creation, for example to use a branch already checked out in another worktree.
git worktree add -f <worktree-path> <branch-or-commit>
```

### **List existing worktrees** {#列出現有的工作目錄}

```bash
git worktree list
```

### **Remove a worktree** {#刪除工作目錄}

```bash
# Remove the worktree and clean up its reference in .git.
git worktree remove <worktree-path>
```

### **Clean up stale worktree entries** {#清理工作目錄}

```bash
# Clean up references in .git for worktrees that were deleted manually.
git worktree prune
```

### **Lock and unlock a worktree** {#鎖定和解鎖工作目錄}

```bash
# Lock the worktree so Git cannot prune, move, or remove it
git worktree lock /path/to/worktree

# Unlock the worktree
git worktree unlock /path/to/worktree
```

<br/>

## **When I use worktrees** {#個人使用情境}

Since I learned about Git worktree, I've found quite a few places where it fits into my day. I reach for it most often in these four situations.

1. **Fixing an urgent issue on another branch.** I can create a worktree outside my main working directory and get the fix out without interrupting what I already have in progress.
2. **Developing multiple features at the same time.** I can keep an independent working directory for each feature or task. It makes it easier to keep track of them and switch between them.
3. **Reviewing and testing code locally.** Sometimes I want to pull the code down and run it myself during a review. A worktree gives me a place to do that without affecting my main development environment.
4. **Keeping a separate branch for codebase notes.** On a team project, there's always code written in a different style from mine. When I change a feature, I often spend a good chunk of time understanding how someone else's code works before I can start writing my own. I like to keep a `Notes` branch where I can add notes directly to the code while I'm tracing it. That makes it easier to remember how to work with that code when I make changes, and I don't end up with a pile of extra comments on my feature branch.

<br/>

## **References** {#reference}

- **[How to Use Git Worktree | Checkout Multiple Git Branches at Once](https://www.youtube.com/watch?v=s4BTvj1ZVLM&t=78s)**
- **[Managing multiple working directories in one local repository with Git worktree](https://blog.miniasp.com/post/2023/10/29/git-worktree-manage-multiple-working-directories)**
- **[Git worktree tutorial](https://myapollo.com.tw/blog/git-worktree/)**
