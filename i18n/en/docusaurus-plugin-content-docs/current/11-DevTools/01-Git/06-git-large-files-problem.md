---
title: What to Do When You Commit a File That's Too Big to Push
sidebar_label: "[Git] What If I Commit a File That's Too Big to Push?"
description: How I removed an oversized file from Git history after a failed push, then rewrote the affected commits so I could push them.
last_update:
  date: 2024-07-13
keywords:
  - Developer Tools
  - Git
  - GitLab
tags:
  - Developer Tools
  - Git
---

> **A little background**  
> I ran into an interesting Git problem at work recently and wanted to write down how I got out of it.

## **The problem** {#問題}

I'd been using some downtime at work to try out new tools and technologies that might make development easier for the team. I built a local proof of concept to see whether the tools fit our usual workflow and covered what the team needed. When I was done experimenting and went to push the project to our company GitLab, I got this error.

```bash {3-12}
git push -u origin main

Enumerating objects: 277, done.
Counting objects: 100% (277/277), done.
Delta compression using up to 8 threads
Compressing objects: 100% (253/253), done.
error: RPC failed; HTTP 413 curl 22 The requested URL returned error: 413
send-pack: unexpected disconnect while reading sideband packet
Writing objects: 100% (277/277), 1.68 MiB | 5.04 MiB/s, done.
Total 277 (delta 98), reused 0 (delta 0), pack-reused 0
fatal: the remote end hung up unexpectedly
Everything up-to-date
```

`HTTP 413` meant the data I was trying to push was larger than the remote server allowed. I was puzzled. I didn't think there were any large files in the project.

I started pushing the commits in batches to narrow down which one was causing the error.

```bash
git push origin <commit_hash>:refs/heads/main
```

Sure enough, the same error came back when I reached a particular commit. It turned out I'd run `yarn policies set-version 1.19.0` at one point. That downloaded Yarn v1.19.0 locally and pinned the project to it. What I hadn't noticed was that `.yarn-1.19.0.cjs` alone was 4.9 MB. Well, that explained it.

![](https://res.cloudinary.com/djtoo8orh/image/upload/v1720860149/Docusaurus%20Blog/%E9%96%8B%E7%99%BC%E5%B7%A5%E5%85%B7/%E4%B8%8D%E5%B0%8F%E5%BF%83%20git%20commit%20%E5%88%B0%E5%A4%AA%E5%A4%A7%E7%9A%84%E6%AA%94%E6%A1%88/git_%E8%A8%98%E9%8C%84_yp87f9.png)

The annoying part was that I'd already removed `.yarn-1.19.0.cjs` and committed the deletion. Git still had the file in its history, so the push kept failing.

<br/>

## **Ways to solve it** {#解決方法}

I asked ChatGPT 4o about it and got a few suggestions. The first two approaches were ways to deal with large files in Git. I wanted the file out of the history altogether, so I went with the third option, an interactive rebase.

### **Option 1. Increase the HTTP buffer size (I skipped this)** {#方法一增加-http-buffer-size-未採用}

Increase Git's HTTP buffer size by setting `http.postBuffer` to 500 MB.

```bash
git config http.postBuffer 524288000
```

### **Option 2. Use Git LFS (I skipped this)** {#方法二git-lfs-未採用}

Use **Git LFS (Large File Storage)** to manage large binary files that match a pattern.

- **Install Git LFS**

    ```bash
    git lfs install
    ```

- **Track large files**

    ```bash
    git lfs track "*.psd"  # Replace this with the file type you want to track
    ```

- **Commit the changes**

    ```bash
    git add .gitattributes
    git add path/to/large/file
    git commit -m "Track large files with LFS"
    ```

### **Option 3. Use interactive rebase to remove the file from the affected commits** {#方法三使用-rebase-互動模式刪除指定-commit}

1. **Back up the branch**

    Before you start, create a backup of the current branch in case anything goes wrong.

    ```bash
    git branch backup-main
    ```

2. **Find the commits to edit with `git rebase -i`**

    Start an interactive rebase. Here, `<commit_hash>` is the hash of the commit you want to remove.

    ```bash
    git rebase -i <commit_hash>^
    ```

    Find the commits you need to edit and mark them accordingly. That includes both the commit that added the large file and the later commit that deleted it.

    ![](https://res.cloudinary.com/djtoo8orh/image/upload/v1720860148/Docusaurus%20Blog/%E9%96%8B%E7%99%BC%E5%B7%A5%E5%85%B7/%E4%B8%8D%E5%B0%8F%E5%BF%83%20git%20commit%20%E5%88%B0%E5%A4%AA%E5%A4%A7%E7%9A%84%E6%AA%94%E6%A1%88/git_rebase_se4fxm.png)

    Click **Start Rebase**. Git starts replaying the commits and pauses at the first one marked `edit`. In the screenshot, that commit is `3c51d30e`.

3. **Amend the commit to remove the large file**

    When Git pauses at the first commit marked `edit`, run this command to remove the large file from Git's index.

    ```bash
    git rm --cached path/to/largefile
    ```

    Amend the commit to record the removal.

    ```bash
    git commit --amend --no-edit
    ```

    Continue the rebase.

    ```bash
    git rebase --continue
    ```

    When Git pauses at the commit that deleted the file, continue again.

    ```bash
    git rebase --continue
    ```

    That finishes the rebase. The commit that was blocking my push no longer contains `.yarn-1.19.0.cjs`. Since the rebase rewrote history, the hashes changed starting with the first commit I edited, formerly `3c51d30e`, and continuing through the commits that followed it.

    ![](https://res.cloudinary.com/djtoo8orh/image/upload/v1720860149/Docusaurus%20Blog/%E9%96%8B%E7%99%BC%E5%B7%A5%E5%85%B7/%E4%B8%8D%E5%B0%8F%E5%BF%83%20git%20commit%20%E5%88%B0%E5%A4%AA%E5%A4%A7%E7%9A%84%E6%AA%94%E6%A1%88/rebase_%E5%BE%8C%E7%9A%84_git_%E8%A8%98%E9%8C%84_ygykwg.png)

4. **Push to the remote repository**

    The commits I rewrote had never made it to our GitLab, so I could push normally without `--force`.

    ```bash
    git push origin main
    ```

<br/>

## **References** {#reference}

- [**How Git LFS works for large and small files**](https://haway.30cm.gg/git-lfs/)
- [**What to do when you accidentally commit a large file to Git**](https://xmanyou.com/how-to-revert-commit-with-large-file/)
