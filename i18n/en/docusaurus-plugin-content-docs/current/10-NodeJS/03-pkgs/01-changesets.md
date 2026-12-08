---
title: Changesets - Version Management Built for Monorepos
sidebar_label: Changesets
description: An introduction to Changesets, covering its core concepts, common commands, configuration, Git integration, and manual releases, with practical examples and advice for managing package versions in a monorepo.
last_update:
  date: 2024-07-29
keywords: [npm libraries, npm packages, changesets, Semantic Versioning, GitHub Actions]
tags: [npm packages]
---

A `monorepo` brings multiple projects together in a single repository. It is a common approach in modern software development: projects such as [**material-ui**](https://github.com/mui/material-ui), [**Chakra UI**](https://chakra-ui.com/), and [**pnpm**](https://pnpm.js.org/) all use one repository to manage multiple packages. That also introduces a challenge: **how do we version each package independently?** Doing it by hand gets tedious quickly. This is where `Changesets` comes in.

`Changesets` was built for this kind of setup. It tracks package versions independently and automates much of the work that goes into a release.

I'll walk through how Changesets handles versions and releases, whether you're setting up your first monorepo or already have a workflow you'd like to improve.


## **Getting to Know Changesets** {#認識-changesets}

### **What Changesets Does** {#changesets-的功能}

Changesets simplifies managing multiple package versions in one repository. Its main features are:

- **Creating changeset Markdown files**:
Changesets provides a simple interface for recording code changes in separate `.md` files with a consistent format. We call these files changesets.
- **Simplifying version updates**:
Changesets increments version numbers automatically. When updating package versions, it combines the project's changeset files into changelogs (`CHANGELOG.md`), helping teammates and users understand what changed in each release.
- **Managing version changes across packages**:
Maintaining each package's version history by hand is tedious in a monorepo. Changesets identifies which packages have changed and brings their change records together automatically.
- **Automating releases**:
Integrate Changesets into CI/CD to publish new versions automatically and save some manual work. Changesets provides a GitHub Action, and other CI platforms can run the CLI.

### **Types of Version Updates** {#版本更新類型}

Changesets uses **Semantic Versioning (semver)** to describe and manage changes, keeping software versions consistent and predictable.

`Semantic Versioning` is a version numbering scheme usually made up of three numbers: `major.minor.patch`, such as `1.2.3`. Each number has a specific meaning:

1. **Major**: Incompatible API changes.
2. **Minor**: New functionality that is backward compatible.
3. **Patch**: Backward-compatible bug fixes.

Whenever we change a package, we can create a changeset file to record the change:

```bash
npx changeset
```

The CLI prompts you to choose the type of change:

- **Patch**: A bug fix or small change that does not affect existing functionality. For example, fixing a bug.
- **Minor**: New functionality that does not break existing behavior. For example, adding an API.
- **Major**: An incompatible change that may break existing functionality. For example, restructuring the entire system architecture.


### **Changeset Markdown Files** {#changeset-markdown-文件}

After changing a package in the repository, a developer uses the Changesets CLI to record the details. Changesets turns that information into a Markdown file, usually with a randomly generated filename. Each file includes a description, the affected packages, and the type of version update: patch, minor, or major.

Here's an example.

```markdown
---
"my-package": patch
"my-package": patch
---

This change fixes a bug in my-package.
```

### **CHANGELOG.md Files** {#changelogmd-文件}

When Changesets updates package versions, it automatically creates or updates `CHANGELOG.md`. This records each package's change history for developers and users to consult.

Here's what a changelog might look like.

```markdown
# my-package

## 1.0.1

### Patch Changes

- Fix: Fixed a small bug
```

### **The Basic Changesets Workflow** {#changesets-的基本工作流程}

1. **Install Changesets**:
First, install Changesets in the project:
    
    ```bash
    yarn add @changesets/cli -D
    ```
    
2. **Initialize Changesets**:
After installation, initialize it:
    
    ```bash
    yarn changeset init
    ```
    
    This creates a `.changeset` directory in the project to hold change records.
    
3. **Create a changeset**:
After changing the code, create a file to record the change:
    
    ```bash
    yarn changeset
    ```
    
    Follow the prompts to select the affected packages and version update types (patch, minor, or major), then describe the changes.
    
4. **Combine changes**:
When you're ready for a new release, combine the changesets:
    
    ```bash
    yarn changeset version
    ```
    
    This command updates package versions based on the changesets and generates `CHANGELOG.md`.
    
5. **Publish the new versions**:
Finally, publish with:
    
    ```bash
    yarn changeset publish
    ```
    
    This publishes the updated packages to the npm registry.
    

### **Changesets Rules and Design Decisions** {#chagesets-的規則與決策設計}

1. **How Changesets combines version updates**
    
    To make accumulated changes easier to handle, Changesets combines the requested version bumps into the highest **semver** level. For example, if a package has two minor changes and one patch change, it receives a minor version bump. All the changes are still recorded in the changelog.
    
2. **Version bumps for dependent packages**
    
    In a monorepo, a major change to one package can require updates to related packages too, keeping development and production environments consistent. Here's an example:
    
    Suppose we have two packages:
    
    - **packageA** is at version 1.1.1.
    - **packageB** is at version 1.1.0 and depends on **packageA** with the range `^1.1.0`.
    
    Say we make a breaking API change in **packageA** and bump it to 2.0.0. That falls outside **packageB**'s dependency range. To use the new **packageA**, we need to update the range and release a new version of **packageB**.
    
    Changesets checks this automatically and bumps **packageB**, usually with a patch update. The result is:
    
    - **packageA** goes from 1.1.1 to 2.0.0.
    - **packageB** goes from 1.1.0 to 1.1.1, with its dependency range updated to `^2.0.0`.
    
    This gives **packageB** the new dependency range in both development and production. We still need to update any code that uses the old **packageA** API.
    
    For example, the changelogs might look like this:
    
    ```markdown
    # packageA
    
    ## 2.0.0
    - Major: Made a breaking API change
    
    # packageB
    
    ## 1.1.1
    - Patch: Updated the packageA dependency range to `^2.0.0`
    ```
    
    These automatic version bumps keep packages in a monorepo updated together. They reduce the manual work of managing dependency versions and make the development process more efficient and reliable.
    

### **How It Differs from Semantic Release** {#與-semantic-release-的區別}

[semantic release](https://github.com/semantic-release/semantic-release) is a common release automation tool. It parses commit messages to determine version numbers and publish releases. Changesets takes a different approach, particularly for monorepos. Here are the main differences:

1. **Designed for monorepos**
    
    **Changesets** is designed specifically for monorepos, with stronger support for managing multiple packages and their dependencies within a repository. **Semantic Release** focuses more on versioning individual packages and offers less support for monorepos.
    
2. **Where change information lives**
    
    **Changesets** writes change information to disk as Markdown files, so developers can edit the descriptions as needed. **Semantic Release** stores this information in Git, making descriptions harder to change after a commit.
    
3. **Dependency management**
    
    Changesets handles internal monorepo dependencies more intelligently. For example, a major change to one package automatically triggers version updates for related dependent packages, keeping development and production consistent. **Semantic Release** has more limited dependency management and usually needs extra configuration or manual intervention.
    
4. **Types of changes**
    
    **Changesets** uses just three update types: `major`, `minor`, and `patch`. This keeps the choice simple, while detailed descriptions live in the `.changeset` files. **Semantic Release** accepts more granular change types, such as bugfix and feature, and maps them to semantic version updates.
    
5. **Interaction with Git**
    
    The core **Changesets** workflow—adding changesets, versioning packages, writing changelogs, and publishing packages—can operate without Git. When users choose Git integration, such as committing changes or checking status, Changesets reports related errors so they can identify and resolve problems. **Semantic Release** relies heavily on Git: its versioning and release process is based on commits.


<br/>


## **Working with Changesets** {#changesets-使用重點}

### **Common Changesets Commands** {#changesets-常用指令}

1. **Initialize Changesets**:
    
    ```bash
    yarn changeset init
    ```
    
    This creates a `.changeset` directory for change records. Once initialized, you can start creating and managing changesets.
    
2. **Create a changeset**:
    
    ```bash
    yarn changeset
    ```
    
    This opens an interactive prompt to select the affected packages, choose an update type (patch, minor, or major), and write a description. The resulting Markdown file is saved in `.changeset`.
    
3. **Combine changes**:
    
    ```bash
    yarn changeset version
    ```
    
    When you're ready to release, this command combines the changesets, updates each package's version, and generates `CHANGELOG.md`.
    
4. **Publish new versions**:
    
    ```bash
    yarn changeset publish
    ```
    
    This publishes the updated packages to npm, handling the release steps automatically so each package is published correctly.
    
5. **Check change status**:
    
    ```bash
    yarn changeset status
    ```
    
    This shows the pending changesets, which packages are set to release, and their version bumps. Use it to check that everything has been recorded. The changelogs are written when you run `changeset version`.
    
6. **Enter prerelease mode**:
    
    ```bash
    yarn changeset pre enter next
    ```
    
    This enables prerelease mode so you can make changes on a particular release branch and produce versions with a prerelease tag. To leave prerelease mode, run:
    
    ```bash
    yarn changeset pre exit
    ```
    
7. **Edit a changeset**:
To modify an existing changeset, edit its Markdown file in `.changeset` directly. These are plain-text files, so you can adjust them as needed.

### **Configuring Changesets** {#配置-changesets}

1. **Initialize Changesets**:
Initializing Changesets for the first time generates a basic configuration file. Run:
    
    ```bash
    yarn changeset init
    ```
    
    This creates a `.changeset` directory in the project root, containing `config.json`.
    
2. **Configuration file structure**:
`config.json` is the main Changesets configuration file. Here's a basic example:
    
    ```json
    {
      "$schema": "https://unpkg.com/@changesets/config@2.0.0/schema.json",
      "changelog": "@changesets/cli/changelog",
      "commit": false,
      "fixed": [],
      "linked": [],
      "access": "restricted",
      "baseBranch": "main",
      "updateInternalDependencies": "patch",
      "ignore": []
    }    
    ```
    
3. **Main configuration options**:
    - **changelog**:
    Controls changelog generation. The default is `@changesets/cli/changelog`.
    - **commit**:
    When `true`, Changesets creates commits automatically during `changeset add` and `changeset version`. The default is `false`.
    - **fixed**:
    Defines groups of packages that share a fixed version number.
    - **linked**:
    Sets the group's highest current version as the starting point when bumping a package that is being released. Other packages in the group only release if they have a bump of their own.
    - **access**:
    Sets npm package publishing access to `public` or `restricted`. npm publishes scoped packages as `restricted` by default, and Changesets also defaults to `restricted`.
    - **baseBranch**:
    Which branch Changesets compares against when looking for changes, typically `main` or `master`. The default is `main`.
    - **updateInternalDependencies**:
    Controls which version bumps update still-compatible internal dependency ranges in packages being released. It accepts `patch` or `minor` and defaults to `patch`. A new version outside the old dependency range still requires updating that range.
    - **ignore**:
    Lists packages that do not need changesets. Changes to these packages do not trigger version updates.

### **Usage Tips** {#使用建議}

1. **Keep changeset files concise and clear**: Describe each change clearly so teammates and users can understand it.
2. **Combine changesets regularly**: Avoid letting too many accumulate; combine them and publish regularly.
3. **Integrate with CI/CD**: Automate versioning and releases to reduce manual work.
4. **Keep changes focused**: Small changes are easier to manage than large changes with added complexity and potential problems.
5. **Not every change needs a changeset**: Changesets focuses on releases and changelogs. Changes unrelated to either may not need a changeset, for example:
    - **Documentation updates**: Documentation-only changes usually do not affect package versions.
    - **Internal refactoring**: Refactoring implementation details without changing public APIs or functionality may not need a changeset.
    - **Test changes**: Changes limited to tests have no impact on end users.


<br/>


## **Team Development and Manual Releases** {#團隊開發流程--發布流程手動}

Coordinating a team's work and making sure changes integrate and release smoothly is important, but it can get complicated. Changesets simplifies that work. It can automate versioning and releases through GitHub Actions, but teams without CI/CD resources—or projects where CI/CD is not set up yet—still need a manual workflow. Here's a standard development and manual release process.

### **Development Workflow** {#開發流程}

1. A **developer** creates a local branch for a feature or bug fix (`feature/…` or `bugfix/…`).
2. After finishing the work, the **developer** creates a changeset and commits it. (`yarn changeset` generates a `.md` changeset file in `.changeset`.)
3. The **developer** pushes the branch and opens a merge request (MR).
4. A **maintainer** reviews the MR and merges it into the main branch.

```mermaid
stateDiagram
		direction LR
    state "Developer" as Developer {
        state "Local development" as LocalDevelopment {
            state "Create a branch" as CreateBranch
            state "Build features and fix bugs" as Development
            state "Create a changeset" as CreateChangeset
            state "Commit changes" as CommitChanges
            state "Push the branch" as PushBranch
            state "Open a merge request (MR)" as CreateMR

            [*] --> CreateBranch
            CreateBranch --> Development
            Development --> CreateChangeset
            CreateChangeset --> CommitChanges
            CommitChanges --> PushBranch
            PushBranch --> CreateMR
        }

        [*] --> LocalDevelopment
    }

    state "Maintainer" as Maintainer {
        state "Review and merge" as ReviewAndMerge {
            state "Review the merge request" as ReviewMR
            state "Merge into the main branch" as MergeToMain

            [*] --> ReviewMR
            ReviewMR --> MergeToMain
        }
        
        [*] --> ReviewAndMerge
    }

    Developer --> Maintainer
    Maintainer --> [*]

```

### **Release Workflow** {#發布流程}

1. The **maintainer** pulls the latest main branch from GitLab.
2. The **maintainer** builds the packages locally.
3. The **maintainer** updates package versions and generates `CHANGELOG.md`. (`yarn changeset version` uses the `.md` files in `.changeset` to generate a `CHANGELOG.md` for each project receiving a version bump.)
4. The **maintainer** commits the changes.
5. The **maintainer** publishes the packages. (`yarn changeset publish` automatically tags the latest commit.)
6. The **maintainer** pushes the changes and tags (`git push --follow-tags`).

```mermaid
stateDiagram
    state "Maintainer" as Maintainer {
        state "Release workflow" as ReleaseProcess {
            state "Pull the latest main branch from GitLab" as PullLatestMain
            state "Build locally" as LocalBuild
            state "Update versions and generate CHANGELOG.md" as UpdateVersionAndChangelog
            state "Commit changes" as CommitChanges
            state "Publish packages" as PublishPackage
            state "Push changes and tags" as PushChangesAndTags

            [*] --> PullLatestMain
            PullLatestMain --> LocalBuild
            LocalBuild --> UpdateVersionAndChangelog
            UpdateVersionAndChangelog --> CommitChanges
            CommitChanges --> PublishPackage
            PublishPackage --> PushChangesAndTags
            PushChangesAndTags --> [*]
        }
        
        [*] --> ReleaseProcess
    }

```


<br/>

## **Reference** {#reference}

- [**changesets**](https://github.com/changesets/changesets)
- [**🦋 Changesets Chinese Documentation**](https://changesets-docs.vercel.app/zh-CN)
- [**Semantic Versioning (SemVer) 2.0.0**](https://semver.org/lang/zh-TW/)
- [**🦋 Changesets is a game changer**](https://brionmario.medium.com/changesets-is-a-game-changer-fe752af6a8cc)
- [**Changesets Release Action**](https://github.com/changesets/action?tab=readme-ov-file)
