---
title: A Git Command Cheat Sheet
sidebar_label: "[Git] Command Cheat Sheet"
description: A quick reference for common Git commands, with options and examples.
last_update:
  date: 2023-04-28
keywords:
  - Developer Tools
  - Git
tags:
  - Developer Tools
  - Git
---

## **Common Git commands** {#常用-git-指令}
| Command | What it does |
| --- | --- |
| `git init` | Initialize a Git repository. |
| [`git add`](#git-add) | Stage files for the next commit. |
| [`git commit`](#git-commit) | Commit staged files to the repository. |
| [`git pull`](#git-pull) | Fetch the latest changes from a remote repository and merge them locally. |
| [`git push`](#git-push) | Push local commits to a remote repository. |
| [`git clone`](#git-clone) | Make a local copy of a remote repository. |
| [`git status`](#git-status) | Check the current state of the repository. |
| [`git diff`](#git-diff) | Compare changes to files in the repository. |
| [`git log`](#git-log) | View the repository's commit history. |
| [`git branch`](#git-branch) | List, create, or switch branches. |
| [`git checkout`](#git-checkout) | Switch to a particular branch or commit. |
| [`git merge`](#git-merge) | Merge branches or commits. |
| [`git rebase`](#git-rebase) | Replay changes from one branch onto another for a more linear history. |
| [`git reset`](#git-reset) | Reset to a particular commit or state. |
| [`git revert`](#git-revert) | Undo a previous commit by creating a new commit that reverses it. |
| [`git stash`](#git-stash) | Set your current changes aside so you can apply them later. |
| [`git fetch`](#git-fetch) | Download the latest changes from a remote repository. |
| [`git remote`](#git-remote) | Manage remote repositories. |
| [`git config`](#git-config) | Change Git's settings. |



## **git add** {#git-add}
<details>
    <summary>Show options</summary>

| Command | What it does |
| --- | --- |
| `git add .` | Stage modified and new files, excluding deleted files. |
| `git add <file>` | Stage a specific file. Example: `git add index.html`. |
| `git add <directory>` | Stage a specific directory. Example: `git add images/`. |
| `git add -u` | Stage modifications and deletions, excluding new files. |
</details>


## **git commit** {#git-commit}
<details>
    <summary>Show options</summary>

| Command | What it does |
| --- | --- |
| `git commit -m "<message>"` | Commit the staged changes and new files with a message. Example: `git commit -m "Add home page"`. |
| `git commit -a -m "<message>"` | Commit modified, new, and deleted files with a message. Example: `git commit -a -m "Update README.md"`. |
| `git commit --amend` | Change the last commit's message and fold any currently staged changes into it. Example: `git commit --amend -m "Revise commit message"`. |
| `git commit --allow-empty -m "<message>"` | Create a commit with a message even when there are no file changes. Example: `git commit --allow-empty -m "Initialize project"`. |
</details>


## **git pull** {#git-pull}
<details>
    <summary>Show options</summary>

| Command | What it does |
| --- | --- |
| `git pull` | Fetch the latest changes from the remote repository and merge them into the current branch. |
| `git pull --rebase` | When the remote has commits you haven't pulled yet, fetch them and rebase instead of merging, so Git doesn't create a merge commit. This is equivalent to running `git fetch` followed by `git rebase`. |
| `git pull <remote> <branch>` | Fetch the latest changes from the specified remote and branch and merge them into the current branch. |
| `git pull --no-commit <remote> <branch>` | Fetch and merge changes from the specified remote and branch without automatically creating a merge commit. |
| `git pull --rebase <remote> <branch>` | Fetch changes from the specified remote and branch and rebase instead of merging, so Git doesn't create a merge commit. |
</details>


## **git push** {#git-push}
<details>
    <summary>Show options</summary>

| Command | What it does |
| --- | --- |
| `git push` | Push commits from your local branch to the remote branch. |
| `git push <remote>` | Push commits from the current local branch to the specified remote. |
| `git push <remote> <branch>` | Push commits from the specified local branch to the corresponding remote branch. |
| `git push --force` | Force-push commits from the local branch to the remote branch. |
| `git push --tags` | Push all local tags to the remote. |
| `git push --set-upstream <remote> <branch>` | Push commits from the local branch and set the remote branch as its upstream. |
</details>


## **git clone** {#git-clone}
<details>
    <summary>Show options</summary>

| Command | What it does |
| --- | --- |
| `git clone <repository>` | Clone a remote Git repository locally. |
| `git clone <repository> <directory>` | Clone a remote Git repository into the specified local directory. |
| `git clone --branch <branch> <repository>` | Clone the specified branch from a remote Git repository. |
| `git clone --depth <depth> <repository>` | Make a shallow clone at the given depth, bringing down only part of the history. |
| `git clone --recursive <repository>` | Clone a remote Git repository and recursively clone its submodules. |
| `git clone --recurse-submodules <repository>` | Clone a remote Git repository and recursively clone its submodules, just like `--recursive`. |
</details>


## **git status** {#git-status}
<details>
    <summary>Show options</summary>

| Command | What it does |
| --- | --- |
| `git status` | Show the state of the working tree and staging area, including modified, staged, and untracked files. |
| `git status -s` | Show the same modified, staged, and untracked files in a shorter format. |
</details>


## **git diff** {#git-diff}
<details>
    <summary>Show options</summary>

| Command | What it does |
| --- | --- |
| `git diff` | Compare files in the working tree with their staged versions. |
| `git diff <commit>` | Compare files in the working tree with a specific commit. Example: `git diff HEAD~1`. |
| `git diff <commit> <file>` | Compare a specific file in the working tree with its version at a specific commit. Example: `git diff HEAD~1 index.html`. |
| `git diff --staged` | Compare the staged files with the last commit. |
| `git diff <commit1>..<commit2>` | Compare two commits. Example: `git diff HEAD~3..HEAD~1`. |
</details>


## **git log** {#git-log}
<details>
    <summary>Show options</summary>

| Command | What it does |
| --- | --- |
| `git log` | List commits by date, showing each commit's author, date, message, and SHA-1 hash. |
| `git log --oneline` | Show each commit on one line with its abbreviated hash and message. |
| `git log --graph` | Draw the commit history as a graph so you can see branches and merges. |
| `git log --author=<name>` | Show commits by a specific author. Example: `git log --author=john`. |
| `git log --after=<date>` | Show commits after a specific date. Example: `git log --after="2019-01-01"`. |
| `git log <file>` | Show the history of a specific file, including the author, date, message, and SHA-1 hash for each commit. |
</details>


## **git branch** {#git-branch}
<details>
    <summary>Show options</summary>

| Command | What it does |
| --- | --- |
| `git branch` | List branches and mark the current branch. |
| `git branch <branch name>` | Create a branch. Example: `git branch feature-branch`. |
| `git branch -d <branch name>` | Delete a branch. Example: `git branch -d feature-branch`. |
| `git branch -m <old branch name> <new branch name>` | Rename a branch. Example: `git branch -m old-branch new-branch`. |
| `git branch -r` | List remote branches. |
| `git branch -a` | List local and remote branches. |
</details>


## **git checkout** {#git-checkout}
<details>
    <summary>Show options</summary>

| Command | What it does |
| --- | --- |
| `git checkout <branch name>` | Switch to a branch. Example: `git checkout feature-branch`. |
| `git checkout -b <new branch name>` | Create a branch and switch to it. Example: `git checkout -b feature-branch`. |
| `git checkout <commit>` | Check out a commit. Example: `git checkout 1234567`. |
| `git checkout -- <file>` | Restore the working-tree copy from the index, discarding unstaged changes to that file. Example: `git checkout -- index.html`. |
| `git checkout <branch name> -- <file>` | Replace the current version of a file with the version from another branch. Example: `git checkout feature-branch -- index.html`. |
</details>


## **git merge** {#git-merge}
<details>
    <summary>Show options</summary>

| Command | What it does |
| --- | --- |
| `git merge <branch name>` | Merge a branch into the current branch. Example: `git merge feature-branch`. |
| `git merge --no-ff <branch name>` | Merge without fast-forwarding. Example: `git merge --no-ff feature-branch`. |
| `git merge --abort` | Cancel the current merge and try to restore the pre-merge state. Git may be unable to reconstruct changes that were already uncommitted when the merge started. |
| `git merge --continue` | Resume a merge after manually resolving conflicts. Example: `git merge --continue`. |
| `git merge --squash <branch name>` | Combine the specified branch's changes into one commit's worth of changes without creating a merge commit. Example: `git merge --squash feature-branch`. |
</details>


## **git rebase** {#git-rebase}
<details>
    <summary>Show options</summary>

| Command | What it does |
| --- | --- |
| `git rebase <branch>` | Replay changes from the current branch on top of `<branch>`. |
| `git rebase -i <commit>` | Start an interactive rebase to edit commit messages, squash commits, drop commits, and more. |
| `git rebase --abort` | Cancel the current rebase and return to the state before it started. |
| `git rebase --continue` | Resume a rebase after resolving conflicts. |
| `git rebase --skip` | Skip the current commit if you decide to leave it out after a conflict. |
</details>


## **git reset** {#git-reset}
<details>
    <summary>Show options</summary>

| Command | What it does |
| --- | --- |
| `git reset <commit>` | Move the current branch's HEAD to the specified commit and leave the changes unstaged in the working tree. |
| `git reset --hard <commit>` | Move the current branch's HEAD to the specified commit and discard changes in the working tree and staging area. |
| `git reset --soft <commit>` | Move the current branch to the specified commit and keep the working tree and index as they are. Differences between the index and the new HEAD show up as staged changes. |
</details>


## **git revert** {#git-revert}
<details>
    <summary>Show options</summary>

| Command | What it does |
| --- | --- |
| `git revert <commit>` | Reverse the changes from a commit and record the reversal in a new commit. |
| `git revert <commit1>..<commit2>` | Reverse the changes in the specified range and record the reversal in a new commit. |
| `git revert HEAD` | Reverse the changes from the last commit and record the reversal in a new commit. |
| `git revert --no-commit <commit>` | Reverse a commit's changes without creating a new commit. |
| `git revert --abort` | Cancel the current revert. |
</details>


## **git stash** {#git-stash}
<details>
    <summary>Show options</summary>

| Command | What it does |
| --- | --- |
| `git stash` | Save changes to tracked files and reset the working tree and index. By default, untracked files stay outside the stash. |
| `git stash save <message>` | Save the changes in your working tree and attach a description using `<message>`. |
| `git stash list` | List your saved stashes. |
| `git stash show <stash>` | Show the contents of the specified stash. |
| `git stash apply <stash>` | Apply the specified stash to the current working tree and keep the stash. |
| `git stash pop <stash>` | Apply the specified stash to the current working tree and remove the stash. |
| `git stash drop <stash>` | Delete a specific stash. |
| `git stash clear` | Delete all stashes. |
</details>


## **git fetch** {#git-fetch}
<details>
    <summary>Show options</summary>

| Command | What it does |
| --- | --- |
| `git fetch <remote>` | Fetch the latest commits from the specified remote without merging them into a local branch. |
| `git fetch <remote> <branch>` | Fetch the latest commits for the specified branch from the specified remote without merging them into a local branch. |
| `git fetch --all` | Fetch the latest commits from all remotes. |
| `git fetch --prune` | Fetch the latest commits and remove local references to branches that no longer exist on the remote. |
</details>


## **git remote** {#git-remote}
<details>
    <summary>Show options</summary>

| Command | What it does |
| --- | --- |
| `git remote` | List remote repositories. |
| `git remote add <name> <url>` | Add a remote repository. |
| `git remote remove <name>` | Remove the specified remote. |
| `git remote rename <old> <new>` | Rename a remote. |
| `git remote set-url <name> <new url>` | Change a remote's URL. |
| `git remote -v` | Show remote details, including their URLs. |
</details>


## **git config** {#git-config}
<details>
    <summary>Show options</summary>

| Command | What it does |
| --- | --- |
| `git config --global user.name "Your Name"` | Set the name Git records on commits across your projects. |
| `git config --global user.email "your_email@example.com"` | Set your email address globally so it applies across your Git projects. |
| `git config --global core.editor "vim"` | Set Git's editor. Git uses the system's default editor unless you choose a different one. |
| `git config --global color.ui true` | Enable color in Git's output. |
| `git config --global alias.co checkout` | Set up `co` as an alias for `checkout`. |
</details>
