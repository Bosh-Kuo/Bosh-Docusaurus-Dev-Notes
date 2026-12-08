---
title: How I Use Git Cherry-Pick on a Team
sidebar_label: "[Git] Git Cherry-Pick"
description: How to bring specific commits from one branch to another with git cherry-pick, and where that comes in handy when you're working on a team.
last_update:
  date: 2024-06-09
keywords:
  - Developer Tools
  - Git
  - Git Cherry-pick
tags:
  - Developer Tools
  - Git
---

I'd always known that `git cherry-pick` could take a commit from one branch and apply it to another. In my own projects, though, I rarely had a reason to use it. Then a couple of situations at work made me realize how useful it could be. I'll go through the basics first, then show how I use it to move changes between branches while working with other people.

## **Git cherry-pick basics** {#git-cherry-pick-基本概念}

### **What cherry-pick does** {#cherry-pick-功能}

Sometimes you need a specific change from another branch and want to leave the rest behind. That's what `git cherry-pick` is for. It lets you select a commit and apply its changes to your current branch, leaving the original branch's history alone.

### **Basic usage** {#基本用法}

1. **Apply a single commit**

    To apply the changes from a specific commit to the current branch, use the following command.

    ```bash
    git cherry-pick <commit-hash>
    ```

    Say there's a commit **a1b2c3d** on **feature-branch** and we want to bring it over to **main**.

    ```bash
    git checkout main
    git cherry-pick a1b2c3d
    ```

    ```mermaid
    gitGraph TB:
       commit id: "A"
       commit id: "B"
       commit id: "C"
       branch feature-branch
       checkout feature-branch
       commit id: "D" tag: "a1b2c3d" type: HIGHLIGHT
       commit id: "E"
       checkout main
       cherry-pick id: "D"
       commit id: "F" tag: "merge from D"
       commit id: "G"

    ```

2. **Apply multiple commits**

    You can also cherry-pick multiple commits at once by specifying a range.

    ```bash
    git cherry-pick <start-commit-hash>^..<end-commit-hash>
    ```

    For example, to apply all the commits from **a1b2c3d** through **e4f5g6h** to the current branch, run this.

    ```bash
    git cherry-pick a1b2c3d^..e4f5g6h
    ```

    ```mermaid
    gitGraph TB:
       commit id: "A"
       commit id: "B"
       commit id: "C"
       branch feature-branch
       checkout feature-branch
       commit id: "D" tag: "a1b2c3d" type: HIGHLIGHT
       commit id: "E" type: HIGHLIGHT
       commit id: "F" tag: "e4f5g6h" type: HIGHLIGHT
       checkout main
       cherry-pick id: "D"
       cherry-pick id: "E"
       cherry-pick id: "F"
       commit id: "G" tag: "merge from D,E,F"

    ```

3. **Apply the changes without committing them yet**

    If you want the changes without immediately creating a commit, use the `--no-commit` option.

    ```bash
    git cherry-pick --no-commit <commit-hash>
    ```

    ```bash
    git cherry-pick --no-commit a1b2c3d
    ```

    ```mermaid
    gitGraph TB:
       commit id: "A"
       commit id: "B"
       commit id: "C"
       branch feature-branch
       checkout feature-branch
       commit id: "D" tag: "a1b2c3d" type: HIGHLIGHT
       commit id: "E"
       checkout main
       cherry-pick id: "D"
       commit id: "F" tag: "change applied, not committed" type: HIGHLIGHT

    ```

    The changes are applied to your working tree, so you can edit them before you commit.

### **Handling conflicts** {#衝突處理}

If Git runs into a conflict during a cherry-pick, it asks you to resolve it manually. Once you've done that, finish the cherry-pick.

- **Continue after resolving a conflict**

    Stage the resolved files and tell Git to continue.

    ```bash
    git add <resolved-files>
    git cherry-pick --continue
    ```

- **Abort a cherry-pick**

    If you decide to stop, use this command to abort the operation.

    ```bash
    git cherry-pick --abort
    ```

## **Where cherry-pick comes in handy on a team** {#多人協作時常見的使用場景}

### **Scenario 1. Borrowing a piece of code from a teammate** {#情境1臨時跟同事借調特定程式碼}

On a lot of web apps, the frontend and backend teams work in parallel. They rarely finish at the same time, though. A frontend developer might be waiting for a backend API to land on the main branch before they can build a feature. A backend developer might be waiting for part of the UI so they can test some business logic. This is where `git cherry-pick` can save me some time.

Say I'm the frontend developer waiting for that API. I can ask my teammate to push their work in progress to GitLab and pull their branch down locally. Then I can use `git cherry-pick --no-commit` to apply their API changes to my local development branch without creating a commit. Once I'm done with the frontend feature, I can discard the backend code I borrowed and keep it out of my branch's history.

That lets me build the frontend data flow against the API before it lands on the main branch. I can skip setting up a mock server and keep working without interrupting my backend teammate.

```mermaid
gitGraph TB:
   commit id: "A"
   commit id: "B"
   commit id: "C"
   branch feature-backend
   checkout feature-backend
   commit id: "D" tag: "backend API" type: HIGHLIGHT
   commit id: "E"
   checkout main
   branch temp-frontend
   checkout temp-frontend
   cherry-pick id: "D"
   commit id: "F" tag: "backend API applied, not committed" type: HIGHLIGHT
   checkout main

```

### **Scenario 2. Keeping a feature moving while a code review is in progress** {#情境2等待-code-review-時繼續開發該分支的進度}

My team uses Git Flow and Jira to track our work. Each branch and merge request (MR) corresponds to a Jira ticket. Sometimes an MR only covers part of a ticket, and I'll need to keep working on related requirements on the same branch after it merges.

Reviews can take a while, and by the time one comes back I might have written a fair amount of new code. I hesitate to pile those changes onto the branch under review because the reviewer might ask me to change something there. What I usually do is create a temporary branch from the commit I submitted for review and keep working there.

Once the MR is approved and merged into main, I switch back to the original branch and rebase it onto the latest main. Then I cherry-pick the new work from the temporary branch and delete it. This way I can keep working while the review is open, and I don't have to untangle new commits from review changes or reset them later.

```mermaid
gitGraph TB:
   commit id: "A"
   commit id: "B"
   commit id: "C" tag: "start feature"
   branch feature-branch
   checkout feature-branch
   commit id: "D" tag: "initial work"
   commit id: "E" tag: "MR created"
   branch temp-branch
   checkout temp-branch
   commit id: "F" tag: "new development 1"
   commit id: "G" tag: "new development 2"
   checkout feature-branch
	 commit id: "H" tag: "Revise according to the reviewer's suggestions."
   checkout main
   merge feature-branch tag: "MR approved"
   checkout feature-branch
   merge main tag: "rebase main"
   cherry-pick id: "F"
   cherry-pick id: "G"
   commit id: "I" tag: "merged new work"

```
