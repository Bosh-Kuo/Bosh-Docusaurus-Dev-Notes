---
title: "Git Subtree: A Practical Way to Bring Projects Together"
sidebar_label: "[Git] Git Subtree"
description: How to use Git Subtree, how it compares with Git Submodule, and how I use it to collect several projects in one showcase repository.
last_update:
  date: 2025-10-31
keywords: [Developer Tools, Git, Git Subtree]
tags: [Developer Tools, Git]
---

## **Introduction to Git Subtree** {#git-subtree-介紹}

### **What Is Git Subtree?** {#什麼是-git-subtree}

`git subtree` is a Git tool that answers a question that comes up when you share code between projects:

> **How do you bring project B's code into project A while keeping project B independent and easy to update?**

Say you're working on a main project that needs a library maintained in its own repository. You could clone the library and copy it into your project. The code would work, but you'd lose track of where it came from, updates would be harder to sync, and there'd be no straightforward way to push improvements back upstream. The same problem comes up in a couple of other forms:

- How do you split a module out of the main project into its own repository so other projects can use it?
- How do you bring several small, independent projects together in one repository?

Git Subtree lets you **embed the contents** of another Git repository in a subdirectory. The files become part of your project and you can still sync them with the original repository. Your project might look like this:

```
main-project/
├── .git/
├── src/
│   └── main.js
├── lib/
│   └── shared-library/    ← Git Subtree (from an external repository)
│       ├── index.js
│       └── utils.js
└── README.md
```

Here, `lib/shared-library/` comes from a separate Git repository, such as `https://github.com/user/shared-library.git`. Its files are now part of `main-project`.

A few things make this useful:

- **Everything comes with the clone.** When other developers clone the main project, they get all the files in `lib/shared-library/` without running any setup commands. With a Git submodule, the clone has a reference and an empty directory. You have to run `git submodule init` and `git submodule update` to get the files.
- **You can edit the files directly.** `lib/shared-library/` is an ordinary directory in the main project, and Git tracks changes to its files as usual. A submodule, by contrast, is a repository in its own right, so you make and manage changes from inside that directory.
- **You can sync in both directions.** Run `git subtree pull` to bring new versions of `shared-library` into the main project. Run `git subtree push` to send your changes to `lib/shared-library/` back upstream.

### **Git Subtree vs. Git Submodule** {#git-subtree-vs-git-submodule}

| Feature | Git Subtree | Git Submodule |
| --- | --- | --- |
| **Storage** | Copies the contents into the main repository | Stores a reference to a commit |
| **Cloning** | A single `git clone` fetches all the files | Requires an additional `git submodule init/update` |
| **Learning curve** | Easier to pick up, with standard Git commands | Takes more setup and an understanding of submodules |
| **History** | You can keep or squash the child project's history | The child project's history stays separate |
| **Repository size** | The main repository is larger because it contains the files | The main repository is smaller because it stores a reference |
| **When it fits** | You want the files fully integrated and an easy workflow for collaborators | You need explicit version tracking or share a project across multiple repositories |
| **Editing the child project** | Edit directly in the main repository and push changes upstream | Work inside the submodule directory |

<br/>

## **Two Common Ways to Use Git Subtree** {#git-subtree-的兩大常見用法}

### **1. Bring an External Project In (Add & Pull)** {#1-將外部專案整合到主專案add--pull}

**When to use it:** You want to use a library or shared module in the main project and periodically pull in upstream updates.

![Adding a subtree and pulling updates from its upstream repository](https://res.cloudinary.com/djtoo8orh/image/upload/v1761895997/Docusaurus%20Blog/%E9%96%8B%E7%99%BC%E5%B7%A5%E5%85%B7/Git%20Subtree/git-subtree-add-pull_vneiem.svg)

### **2. Split a Project Out (Split & Push)** {#2-從主專案拆分出子專案split--push}

**When to use it:** You've developed a module inside the main project and want to give it a repository of its own so other projects can use it.

![Splitting a subtree into a branch and pushing it to a separate repository](https://res.cloudinary.com/djtoo8orh/image/upload/v1761895997/Docusaurus%20Blog/%E9%96%8B%E7%99%BC%E5%B7%A5%E5%85%B7/Git%20Subtree/git-subtree-split-push_wtlhrt.svg)

<br/>

## **Git Subtree Commands** {#git-subtree-指令詳解}

### **`git subtree add`** {#git-subtree-add}

Use this to bring the contents of an external repository into a subdirectory of the current repository.

**Syntax**

```bash
git subtree add --prefix=<dir> <repository> <ref> [--squash] [--message=<msg>]
```

**Arguments and options**

| Argument | Required? | What it does | Default |
| --- | --- | --- | --- |
| `--prefix=<dir>` | **Required** | Sets the path where the child project will go | None |
| `<repository>` | **Required** | Specifies the remote repository URL or a configured remote name | None |
| `<ref>` | **Required** | Selects a branch, tag, or commit hash to fetch | None |
| `--squash` | Optional | Squashes the external repository's history into one commit | Keep the full history |
| `--message=<msg>` | Optional | Sets the merge commit message | Generate a message |

**Examples**

```bash
# Example 1: Add an external library and keep its full history
git subtree add --prefix=lib/utils https://github.com/user/utils-lib.git main

# Example 2: Add an external library and squash its history to keep the main project tidy
git subtree add --prefix=vendor/logger https://github.com/user/logger.git v1.0 --squash

# Example 3: Use a configured remote
git remote add utils-remote https://github.com/user/utils-lib.git
git subtree add --prefix=lib/utils utils-remote main --squash
```

### **`git subtree pull`** {#git-subtree-pull}

Use this to fetch changes from a remote repository and merge them into the subtree directory. This is how you keep a subtree up to date with its upstream project.

**Syntax**

```bash
git subtree pull --prefix=<dir> <repository> <ref> [--squash] [--message=<msg>]
```

**Arguments and options**

| Argument | Required? | What it does | Default |
| --- | --- | --- | --- |
| `--prefix=<dir>` | **Required** | Sets the path to the subtree you want to update | None |
| `<repository>` | **Required** | Specifies the remote repository URL or remote name | None |
| `<ref>` | **Required** | Selects a branch, tag, or commit to fetch | None |
| `--squash` | Optional | Squashes the update into one commit | Keep the full history |
| `--message=<msg>` | Optional | Sets the merge commit message | Generate a message |

**Examples**

```bash
# Example 1: Update the subtree and keep its full history
git subtree pull --prefix=lib/utils https://github.com/user/utils-lib.git main

# Example 2: Update the subtree and squash the incoming history
git subtree pull --prefix=lib/utils https://github.com/user/utils-lib.git main --squash

# Example 3: Use a remote name
git subtree pull --prefix=vendor/logger logger-remote v2.0 --squash
```

:::caution[Important]
If you used `--squash` with `add`, use it with subsequent `pull` commands too.
:::

:::note[Why]
With `--squash`, Git compresses the external repository's history and records a special merge point. If you drop `--squash` on a later `pull`, Git tries to merge the full history but can't identify the merge base correctly. That can leave you with duplicate commits, merge conflicts, or a confusing history.
:::

### **`git subtree push`** {#git-subtree-push}

Use this after making changes in the subtree directory when you want to send those changes back to the external repository.

**Syntax**

```bash
git subtree push --prefix=<dir> <repository> <ref>
```

**Arguments**

| Argument | Required? | What it does | Default |
| --- | --- | --- | --- |
| `--prefix=<dir>` | **Required** | Sets the path to the subtree you want to push | None |
| `<repository>` | **Required** | Specifies the remote repository URL or remote name | None |
| `<ref>` | **Required** | Specifies the destination branch | None |

**Examples**

```bash
# Example 1: Push changes to the upstream main branch
git subtree push --prefix=lib/utils https://github.com/user/utils-lib.git main

# Example 2: Push to a specific branch
git subtree push --prefix=vendor/logger logger-remote feature/new-feature

# Example 3: Use a remote name
git remote add utils-upstream https://github.com/user/utils-lib.git
git subtree push --prefix=lib/utils utils-upstream main
```

**What the workflow looks like**

```
1. Edit files in the subtree from the main project
   main-project/lib/utils/index.js  (edit this file)
   ↓
2. Commit the change in the main project
   git add lib/utils/
   git commit -m "fix: improve utils"
   ↓
3. Push the change back upstream
   git subtree push --prefix=lib/utils https://github.com/user/utils-lib.git main
   ↓
4. The upstream repository receives the change
   The main branch of utils-lib is updated
```

### **`git subtree merge`** {#git-subtree-merge}

Use this to merge an existing local branch or commit into a subtree directory. Whereas `pull` fetches from a remote, `merge` works with what you already have locally.

**Syntax**

```bash
git subtree merge --prefix=<dir> <ref> [--squash] [--message=<msg>]
```

**Arguments and options**

| Argument | Required? | What it does | Default |
| --- | --- | --- | --- |
| `--prefix=<dir>` | **Required** | Sets the path to the subtree directory | None |
| `<ref>` | **Required** | Selects the local branch or commit hash to merge | None |
| `--squash` | Optional | Squashes the merge into one commit | No squash |
| `--message=<msg>` | Optional | Sets the merge commit message | Generate a message |

**Examples**

```bash
# Example 1: Fetch first, then merge in a separate step
git fetch https://github.com/user/utils-lib.git main
git subtree merge --prefix=lib/utils FETCH_HEAD --squash

# Example 2: Merge a local branch
git subtree merge --prefix=lib/utils utils-local-branch

# Example 3: Merge a specific commit
git subtree merge --prefix=lib/utils abc123def --squash
```

**How `pull` and `merge` differ**

```
git subtree pull = git fetch + git subtree merge

Using pull in one step:
git subtree pull --prefix=lib/utils https://github.com/user/utils-lib.git main
   ↓
Automatically fetches and merges

Using fetch and merge in two steps:
git fetch https://github.com/user/utils-lib.git main
git subtree merge --prefix=lib/utils FETCH_HEAD
```

### **`git subtree split`** {#git-subtree-split}

Use this to extract the Git history for a subdirectory into its own branch. The new branch contains only the changes to that directory. This is useful when you're splitting a child project out of a larger repository.

**Syntax**

```bash
git subtree split --prefix=<dir> [--branch <name>] [--annotate=<str>] [--onto=<rev>] [--rejoin] [--ignore-joins] [--squash]
```

**Arguments and options**

| Argument | Required? | What it does | Default |
| --- | --- | --- | --- |
| `--prefix=<dir>` | **Required** | Sets the path to the subdirectory you want to split out | None |
| `--branch <name>` | Optional | Writes the split history to the named branch | Print the commit hash |
| `--annotate=<str>` | Optional | Adds a prefix to each commit message | No prefix |
| `--onto=<rev>` | Optional | Bases the split history on a specified commit | No base commit |
| `--rejoin` | Optional | Creates a join commit to record where the split happened | No join commit |
| `--ignore-joins` | Optional | Ignores earlier join commits | Use earlier join commits |
| `--squash` | Optional | Squashes all history into a single commit | Keep the full history |

**Examples**

```bash
# Example 1: Split out a subdirectory and create a branch
git subtree split --prefix=modules/auth --branch auth-module

# Example 2: Split and push to a new repository
git subtree split --prefix=lib/utils --branch utils-split
git push https://github.com/user/new-utils-repo.git utils-split:main

# Example 3: Squash the history and split it out
git subtree split --prefix=components/ui --branch ui-lib --squash

# Example 4: Split and annotate the commit messages
git subtree split --prefix=services/api --branch api-service --annotate="[API] "
```

**What `--rejoin` buys you**

```bash
# Use --rejoin
git subtree split --prefix=modules/auth --branch auth-module --rejoin
```

- `--rejoin` creates a special merge commit that records the split point.
- The next time you run `split`, Git knows where to pick up, so it can finish faster.
- Git can skip history it has already split.
- This is useful when you need to run `split` more than once.

<br/>

## **How I Use Git Subtree to Organize My Practice Projects** {#我的使用情境使用-git-subtree-建立練習用專案管理-repo}

### **What I Wanted** {#問題與需求}

When I'm learning a new technology or framework, I usually build something small with it. Every time I learn something new, I end up with another practice project. Those repositories add up fast. Since I'm experimenting, the commit messages and code structure tend to be pretty loose. I didn't want to make every little project public and clutter my GitHub profile, but I still wanted to show some of what I'd built.

Here's what I was working with:

- Make every project public → clutter up my GitHub profile.
- Keep everything private → lose a chance to show what I've learned.
- My practice repositories have plenty of commits like "test", "fix bug", and "try again".
- I'd rather keep those rough commit messages out of the public history.
- I might keep improving the projects.
- I need an easy way to sync changes to the showcase repository.

### **Putting Everything in One Showcase Repository** {#解決方案使用-git-subtree-建立統一展示-repo}

My first thought was to put all my practice projects in one public repository, with directories for different categories. Anyone on my GitHub profile could then find everything I wanted to show in one place. After looking into it, I found that Git Subtree could do what I needed.

The idea was to create a public `learning-projects` repository and bring in each practice project as a subtree:

```
learning-projects/  (public repository)
├── frontend/
│   ├── react-hooks-practice/      ← subtree from private repo
│   ├── nextjs-blog/                ← subtree from private repo
│   └── vue3-composition-api/       ← subtree from private repo
├── backend/
│   ├── express-api-practice/       ← subtree from private repo
│   └── graphql-server/             ← subtree from private repo
├── fullstack/
│   └── mern-todo-app/              ← subtree from private repo
└── README.md
```

**Workflow**

**1. Add the private practice projects to the showcase repository**

```bash
# Go to the showcase repository
cd ~/projects/learning-projects

# Use --squash to condense the rough commit history
git subtree add --prefix=frontend/react-hooks-practice \
  https://github.com/myusername/react-hooks-practice-private.git \
  main --squash \
  --message="Add React Hooks practice project"

# Repeat this for the other projects
git subtree add --prefix=backend/express-api-practice \
  https://github.com/myusername/express-api-private.git \
  main --squash

```

**2. Keep working in the private repository**

```bash
# Keep working in the private project
cd ~/projects/react-hooks-practice-private
git add .
git commit -m "try new approach" # Casual commit messages are fine here

# Make another change and commit it
git add .
git commit -m "fix"

# Test again and commit the new changes
git add .
git commit -m "test again"
git push origin main
```

**3. Periodically sync updates to the showcase repository**

```bash
# Go back to the showcase repository
cd ~/projects/learning-projects

# Pull the updates and use --squash to combine the new commits
git subtree pull --prefix=frontend/react-hooks-practice \
  https://github.com/myusername/react-hooks-practice-private.git \
  main --squash \
  --message="Update React Hooks practice"

# Push to the public repository
git push origin main
```

### **What the Two Histories Look Like** {#實際效果與優點}

**Private practice repository (rough history)**

```
react-hooks-practice-private (main)
* a1b2c3d test again
* d4e5f6g fix
* g7h8i9j try new approach
* j1k2l3m add useCallback
* m4n5o6p wip
* p7q8r9s initial setup
```

**Public showcase repository (clean history)**

```
learning-projects (main)
* xyz789 Update React Hooks practice  ← squashes six rough commits
* abc123 Add Express API practice
* def456 Add React Hooks practice project
* ghi789 Initial commit
```

Here's what I get out of using subtrees this way:

- **A cleaner GitHub profile.** Visitors see one organized `learning-projects` repository, with projects grouped by technology in one place.
- **A cleaner public history.** Squashing with `--squash` lets me turn a pile of scratch commits into a short, readable update.
- **Easy updates.** One `git subtree pull` brings the latest changes into the showcase repository.
- **Separate spaces for working and sharing.** The private repositories can stay as messy as my experiments need them to be, and the public repository stays tidy enough to serve as a portfolio.

<br/>

## **Reference** {#reference}

- [**Git Subtrees: Simplify Project Dependencies for Beginners 🚀**](https://www.youtube.com/watch?v=xPPwSOaVUM8)
- [**git subtree tutorial 📝**](https://github.com/twtrubiks/Git-Tutorials/blob/master/git_subtree_turorial.md)
- [**Git subtree: the alternative to Git submodule**](https://www.atlassian.com/git/tutorials/git-subtree)
