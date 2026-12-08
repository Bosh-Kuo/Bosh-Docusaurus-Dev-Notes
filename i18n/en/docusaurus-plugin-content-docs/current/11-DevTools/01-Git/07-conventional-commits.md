---
title: "A Practical Guide to Conventional Commits: Writing Clear Commit Messages"
sidebar_label: "[Git] Conventional Commits"
description: Learn the Conventional Commits format, see it in everyday examples, and find tools for checking messages, generating changelogs, and managing semantic versions.
last_update:
  date: 2024-11-20
keywords: [Developer Tools, Git, Conventional Commits, Commit Message, Commitizen, Commitlint, Husky, Git Commit Message Format]
tags: [Developer Tools, Git]
---

> **Introduction**  
> Ever opened a Git log only to find a wall of “Update,” “Fix bug,” and the occasional emoji doing all the work? On a team, vague commit messages make it harder to understand what happened. They can also get in the way of project automation and make it harder to bump versions accurately.
>
> That's where **Conventional Commits** comes in. It's a simple way to make commit messages clear and consistent. The history becomes easier to scan, and tools can use those messages to generate a changelog and work out the next version number with Semantic Versioning.
>
> Let's go through the format, why it helps, and how you can use it to make everyday work with Git smoother for the whole team.

## **What Are Conventional Commits?** {#什麼是-conventional-commit}

### **What They're For** {#定義與目的}

**Conventional Commits** is a convention for writing Git commit messages. It gives the team a consistent format that's easy to read and gives automation tools enough information to work with.

Why go to the trouble of standardizing commit messages? A tidy log is only one of the benefits:

1. **Make the history easier to read**  
   Clear messages help everyone on the team see what changed and, when something goes wrong, track down where it started.

2. **Generate changelogs automatically**  
   Tools can turn well-structured commit messages into a changelog, saving you the work of writing it by hand.

3. **Support Semantic Versioning**  
   Pair the format with Semantic Versioning and tools can decide which part of the version number to bump based on the types of commits.

### **Basic Format** {#基本格式}

A Conventional Commit looks like this:

```
<type>[optional scope][!]: <description>

[optional body]

[optional footer(s)]
```

Here's what each part does:

1. **`type` (commit type)** describes the kind of change, such as a new feature (`feat`), a bug fix (`fix`), or a miscellaneous update (`chore`).

2. **`scope` (optional)** identifies the part of the project affected, such as a module or feature. Add it when the scope is clear and helps someone reading the message.

3. **`description`** sums up the change in one line. Keep it short and specific. Aim for 50 characters or fewer.

4. **`body` (optional)** gives you room to explain the context, motivation, or implementation.

5. **`footer` (optional)** records details such as a breaking change or a related issue number. For example:

   ```
   BREAKING CHANGE: the API response structure has changed
   Resolves #123
   ```

### **How It Fits With Semantic Versioning** {#與-semantic-versioning-的關係}

Conventional Commits pairs well with [**Semantic Versioning**](https://semver.org/), which uses version numbers in the form `MAJOR.MINOR.PATCH`:

- **MAJOR** covers changes that can break backward compatibility.
- **MINOR** covers new features that preserve backward compatibility.
- **PATCH** covers bug fixes that preserve backward compatibility.

The commit format gives release tools a way to decide which part to bump:

- A `fix` commit usually bumps **PATCH** because it fixes a bug.
- A `feat` commit bumps **MINOR** because it adds a feature.
- A **BREAKING CHANGE** bumps **MAJOR** because it can affect backward compatibility.

<br/>

## **Common Commit Types and Examples** {#常用-commit-類型與範例}

### **Common Commit Types** {#常見的-commit-類型}

You've probably seen `feat` for features and `fix` for bugs, but there are plenty of other types for describing changes. One set of definitions I like is [**@commitlint/config-conventional**](https://github.com/conventional-changelog/commitlint/tree/master/%40commitlint/config-conventional). It draws on the [Angular team's commit conventions](https://github.com/angular/angular/blob/22b96b9/CONTRIBUTING.md#-commit-message-guidelines) and is widely used in open source.

- **`feat`** adds a new feature and usually bumps **MINOR**.
- **`fix`** fixes a bug and usually bumps **PATCH**.
- **`docs`** changes documentation, such as a README or API docs, without affecting how the code runs.
- **`style`** changes formatting, such as indentation or comma placement, without changing the logic.
- **`refactor`** restructures or improves code without adding a feature or fixing a bug.
- **`test`** changes test files.
- **`chore`** covers miscellaneous work, such as tooling configuration or dependency updates.
- **`build`** changes the build process, such as a webpack or Rollup configuration.
- **`ci`** changes CI/CD scripts or workflows.
- **`perf`** improves runtime performance.
- **`revert`** reverts an earlier commit.

### **Examples** {#範例}

Here's how a few of those types look in practice:

1. **Adding a feature**

   ```bash
   feat(profile): add profile picture upload feature
   ```

2. **Fixing a bug**

   ```bash
   fix(payment): resolve issue with invalid card numbers
   ```

3. **Making a breaking change**

   ```bash
   feat(api): migrate to new authentication flow

   BREAKING CHANGE: user API now requires OAuth token
   ```

4. **Updating documentation**

   ```bash
   docs(api): add endpoint usage examples
   ```

5. **Reverting a commit**

   ```bash
   revert: revert "feat(auth): add login with Google"
   ```

<br/>

## **FAQs and Things to Watch For** {#常見問題與注意事項}

### **Frequently Asked Questions** {#常見問題}

1. **What if a commit fits more than one type?**

   Pick the type that best describes the main change. If you add a feature and fix a bug along the way, for example, use `feat` and explain the fix in the body.

2. **When should I add a scope?**

   A `scope` is optional, but it's helpful when you can name the affected module, file, or subsystem. It tells other developers at a glance where the change applies. Leave it out if there isn't a clear scope or a specific module affected.

3. **Do commit messages have to be in English?**

   Use the language your team is comfortable with. English is a common choice for international teams, but Chinese or another language works if everyone can read the messages and the team stays consistent.

4. **What if I used the wrong commit type?**

   Use `git commit --amend` to edit the most recent message, or `git rebase -i <base commit>` to edit the commit history.

5. **How should I write a revert commit?**

   Reverting a commit is sometimes unavoidable, and it can be trickier than it sounds. Here are two things to consider:

   1. **Are you reverting one commit or several?**  
      With several commits, watch for conflicts and make sure you account for each change you're undoing.
   2. **Are you reverting a feature or a fix?**  
      If you remove a feature by reverting it, should that change count as a **PATCH**? That depends on the project's versioning policy.

   Conventional Commits leaves revert behavior up to tool authors and teams. One approach is to use `revert` and put the SHA hashes of the commits you're reverting in the footer. That tells readers what you meant to undo and gives tools enough information to act on it.

   For example:

   ```
   revert: let us never again speak of the noodle incident

   Refs: 676104e, a215868
   ```

### **Things to Watch For** {#注意事項}

1. **Keep the description short**

   Aim to convey the main change in 50 characters or fewer. Put the details in the `body` to keep the subject line readable.

2. **Keep each commit focused**

   Keep each commit focused on one change. Large commits are hard to trace, while splitting work into too many tiny commits makes the log longer and harder to maintain.

3. **Be consistent about capitalization**

   Lowercase `type` and `scope` are a good default for consistency. Write `BREAKING CHANGE` in uppercase, followed by a colon and a space.

4. **Spell out breaking changes**

   For a breaking change, put `!` immediately before the colon in the header, as in `feat(api)!: require OAuth tokens`, add a `BREAKING CHANGE:` footer, or do both. If you use only `!`, describe the breaking change in the header. Here’s what a footer looks like:

   ```
   BREAKING CHANGE: user authentication now requires OAuth tokens
   ```

5. **Put footers on their own lines**

   Start each footer on a new line and identify what it records, such as a `BREAKING CHANGE` or a related issue number. For example:

   ```
   BREAKING CHANGE: removed deprecated endpoint /api/v1/users

   Closes #123
   ```

6. **Keep messages machine-readable**

   Follow the format so tools can parse commit messages and use them to generate changelogs, bump versions, and run other automated tasks.

<br/>

## **Useful Tools** {#實用工具推薦}

A few tools can make Conventional Commits easier to stick with day to day.

- [**Commitizen**](https://commitizen.github.io/cz-cli/)
  - **What it does**
    - Walks you through writing a commit message in the right format, so you don't have to get the syntax right by hand.
  - **What it offers**
    - An interactive CLI that prompts you for each part of the message.
    - Support for several templates, including Conventional Commits.
- [**Commitlint**](https://commitlint.js.org/)
  - **What it does**
    - Checks whether commit messages follow your convention, helping you catch messages that don't.
  - **What it offers**
    - CI/CD integration for checking messages automatically.
    - Rules you can customize to suit your team.
- [**Standard Version**](https://github.com/conventional-changelog/standard-version)
  - **What it does**
    - Uses Conventional Commits to automate semantic versioning and changelog generation.
  - **What it offers**
    - Determines the type of version bump (**MAJOR**, **MINOR**, or **PATCH**) from your commit messages.
    - Updates the version, generates a changelog, and can tag the release.
    - Saves you from doing those release steps by hand.
- [**Husky**](https://typicode.github.io/husky/)
  - **What it does**
    - Manages Git hooks so you can run tasks such as linting commit messages during Git operations like commits and pushes.
  - **What it offers**
    - Works with Commitlint to check messages locally.
    - Can also run tests, format code, and handle other tasks.

<br/>

## **Reference** {#reference}

- [**Conventional Commits**](https://www.conventionalcommits.org/en/v1.0.0/)
