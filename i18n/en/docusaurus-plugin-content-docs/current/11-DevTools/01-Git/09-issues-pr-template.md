---
title: Organizing Your Project with GitHub Issue and PR Templates
sidebar_label: "[GitHub] Issue and PR Templates"
description: How to create and use GitHub issue and pull request templates to organize a project and automate parts of its workflow.
last_update:
  date: 2024-03-03
keywords:
  - Developer Tools
  - Git
  - GitHub
  - GitHub issues
  - GitHub pull request
tags:
  - Developer Tools
  - Git
  - GitHub
---

## **Where GitHub Issues and Pull Requests Fit in the Workflow** {#github-issues-pull-requests-與開發工作流之間的關係}

If you've worked on a GitHub project with several people and no agreed workflow, you've probably heard some version of “What does this PR fix, and where was the problem reported?”, “Feature A works now, but feature B is broken,” or “I'm already working on that.” When a project has no good way to plan work, coordinate changes, or keep each other in the loop, fixing one problem can create another. That's why experienced developers often agree on a workflow early on. They decide what to include in issues and PRs, how to name branches, and how branches should be merged. Having everyone record their work the same way makes it much easier to collaborate.

At a previous internship, we followed **GitHub Flow**. We tracked problems in **issues**, and every **PR** had to explain what problem it solved, how it solved it, and whether the changes had been tested. It also had to link back to the issue number. I still like working that way on personal projects. Even when there's nobody else to coordinate with, I can see why I made a change, what I changed, and whether I tested it. If something breaks later, I have a trail to follow back to the cause.

Here's what I get out of this workflow, whether I'm working alone or on a team:

- **A clear record.** Issue and PR descriptions show why each change was made, what changed, whether it was tested, and which issues it relates to.
- **Easy tracking.** You can see where an issue stands and which PRs addressed it.
- **Easier collaboration.** Team members can see what others are working on and step in when someone needs help.
- **Traceability.** If something breaks, you can follow the history to find out where the problem started.

<br/>

## **Why Use GitHub Issue and PR Templates?** {#為何需要-github-issues-pull-requests-模板}

GitHub's **templates** give issues and pull requests a consistent structure. That makes it easier to track problems and proposed changes, and helps everyone remember to include the information the project needs.

### **Issue Templates** {#issues-模板}

Let's look at a small example of what changes when a project uses issue and PR templates. I made two **issue templates** here, one for **reporting bugs** and one for **suggesting feature improvements**.

![](https://res.cloudinary.com/djtoo8orh/image/upload/v1709457952/Docusaurus%20Blog/%E9%96%8B%E7%99%BC%E5%B7%A5%E5%85%B7/Github%20Issues%20PR%20%E6%A8%A1%E6%9D%BF/issue%E6%A8%A1%E6%9D%BF_wdtbul.png)

An issue template can give submissions a consistent title format, apply the same labels to issues of the same type, and prompt the author to include a summary and a list of tasks.

![](https://res.cloudinary.com/djtoo8orh/image/upload/v1709457952/Docusaurus%20Blog/%E9%96%8B%E7%99%BC%E5%B7%A5%E5%85%B7/Github%20Issues%20PR%20%E6%A8%A1%E6%9D%BF/issue-bug_odtcvr.png)
![](https://res.cloudinary.com/djtoo8orh/image/upload/v1709457952/Docusaurus%20Blog/%E9%96%8B%E7%99%BC%E5%B7%A5%E5%85%B7/Github%20Issues%20PR%20%E6%A8%A1%E6%9D%BF/issue-feature_guwxnl.png)

### **PR Templates** {#pr-模板}

A PR template can remind developers to link the relevant issue and explain what they changed, how they did it, and whether they tested it. GitHub has a handy feature for PRs targeting the default branch. Use a keyword such as **close**, **fix**, or **resolve** with the issue number, and GitHub links the PR to that issue and closes it automatically when the PR is merged.

> See [**Linking a pull request to an issue**](https://docs.github.com/en/issues/tracking-your-work-with-issues/linking-a-pull-request-to-an-issue) for the full list of keywords.

![](https://res.cloudinary.com/djtoo8orh/image/upload/v1709457952/Docusaurus%20Blog/%E9%96%8B%E7%99%BC%E5%B7%A5%E5%85%B7/Github%20Issues%20PR%20%E6%A8%A1%E6%9D%BF/PR_yrhoto.png)

<br/>

## **Creating GitHub Issue and PR Templates** {#如何創建-github-issues-pull-requests-模板}

### **Add the Files Manually** {#手動添加文檔}

Issue and PR templates usually live under `.github` on the default branch. Other collaborators won't be able to use templates you create only on another branch.

- Multiple templates
  - **Issue:** Create `.md` files in `.github/ISSUE_TEMPLATE/`.
  - **PR:** Create `.md` files in `.github/PULL_REQUEST_TEMPLATE/`.
- A single template
  - **Issue:** Create `.github/ISSUE_TEMPLATE.md`.
  - **PR:** Create `.github/PULL_REQUEST_TEMPLATE.md`.

### **Add Templates in GitHub's Web Interface** {#github-介面添加文檔}

The web interface is a little easier to use, but it only lets you set up issue templates. You'll still need to add PR templates manually.

1. Open **Settings** on the repository page.
2. Under **Features**, find **Issues** and select **Set up templates**.
3. Select **Add template** and choose one of GitHub's defaults or start with a blank template.

![](https://res.cloudinary.com/djtoo8orh/image/upload/v1709457952/Docusaurus%20Blog/%E9%96%8B%E7%99%BC%E5%B7%A5%E5%85%B7/Github%20Issues%20PR%20%E6%A8%A1%E6%9D%BF/%E5%89%B5%E5%BB%BAissue%E6%A8%A1%E6%9D%BF_zm2fpt.png)

### **GitHub Issue Template Example** {#github-issues-template-範例}

```markdown
<!--- .github/ISSUE_TEMPLATE/bug_report.md -->
---
name: Bug report
about: Report a bug
title: "[Bug]"
labels: bug
assignees: Bosh-Kuo

---

## Describe
<!--- A clear and concise description of what the bug is. -->

## TODO
<!---
List all sub-tasks to fix this issue
ex:
- [ ] fix problem A
- [ ] fix problem B
-->

```

### **GitHub Pull Request Template Example** {#github-pull-requests-template-範例}

```markdown
<!--- PULL_REQUEST_TEMPLATE.md -->

## Summary
<!---
Please include a summary of the changes and the related issues. List any dependencies that are required for this change.

Fixes # (issue number)
-->

## How Has This Been Tested?
<!--- 
Please describe in detail how you tested your changes.
Include details of your testing environment, and the tests you ran to.
-->

```
