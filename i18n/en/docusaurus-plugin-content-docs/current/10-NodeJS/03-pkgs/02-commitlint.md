---
title: Consistent Commit Messages for Team Projects with Commitlint
sidebar_label: Commitlint
description: Set up commitlint and Husky to check commit messages during development, then use Commitizen prompts and custom rules to keep the format consistent.
last_update:
  date: 2024-08-01
keywords: [npm libraries, npm packages, Commitlint]
tags: [npm packages]
---

During my internships and on my own projects, I rarely paid much attention to the format of my commit messages. That changed when I joined my current company the year before I wrote this note. The team had a format we all had to follow. Once I started paying attention, I noticed how many well-known open-source projects on GitHub set their own rules too. On a team, consistent messages make the project much easier to maintain over time.

Our team's guidelines were clear, but new teammates and developers helping from outside the team would still occasionally write messages that didn't follow them while they were getting used to our workflow. To address that, I introduced `commitlint`. It checks commit messages against our rules automatically, helping every commit meet the team's standards.

## **Getting to Know commitlint** {#認識-commitlint}

`commitlint` checks Git commit messages against a set of rules. It helps a team maintain a consistent message format, making the codebase easier to read and maintain.

### **What commitlint Does** {#commitlint-的作用}

**commitlint** checks that messages follow a chosen convention, such as [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/#specification). Consistency makes code reviews and collaboration easier, and keeps automatically generated changelogs in a uniform format.

### **Conventional Commits** {#conventional-commits-規範}

**Conventional Commits** defines a commit message structure:

```
<type>[(optional) scope]: <description>

[(optional) body]

[(optional) footer]
```

The **commitlint** documentation recommends extending `@commitlint/config-conventional`. Based on [Angular's commit message guidelines](https://github.com/angular/angular/blob/22b96b9/CONTRIBUTING.md#-commit-message-guidelines), it provides predefined rules:

- `type`: The type of change. Common values include:
    - `build`: Changes to the build system or external dependencies (example scopes: gulp, broccoli, npm).
    - `ci`: Changes to continuous integration (CI) configuration and scripts (example scopes: Travis, Circle, BrowserStack, SauceLabs).
    - `docs`: Documentation-only changes.
    - `feat`: A new feature.
    - `fix`: A bug fix.
    - `perf`: A code change that improves performance.
    - `refactor`: A code change that neither fixes a bug nor adds a feature.
    - `style`: Changes that do not affect the code's meaning, such as whitespace, formatting, or missing semicolons.
    - `test`: Adding missing tests or correcting existing tests.
- `scope`: The area affected, such as a module or filename.
- `description`: A short description of the change.
- `body`: A detailed description, which can span multiple lines.
- `footer`: Breaking changes (**BREAKING CHANGE**) or related issue IDs.

### **Examples** {#範例}

Here is one message that follows the convention and one that does not:

- **Valid example:**

```
feat(parser): add ability to parse arrays

This commit adds a new feature that allows the parser to handle arrays.

BREAKING CHANGE: The `parse` function now returns an array instead of a string.
```

- **Invalid example:**

```bash
add new feature for parsing

- Added functionality to parse arrays
- Updated tests
```

In the valid example, we can clearly see the type (`feat`), scope (`parser`), and short subject (`add ability to parse arrays`). The invalid example is missing an explicit **type**.

## **Installation and Basic Configuration** {#安裝與基礎配置}

### **Installation** {#安裝}

First, install the packages needed for `commitlint`. We'll also install `husky` to run the checks automatically when committing.

1. Install `commitlint` and its configuration package:
    
    ```bash
    yarn add --dev @commitlint/cli @commitlint/config-conventional
    ```
    
2. Install `husky`:
    
    ```bash
    yarn add --dev husky@9
    ```
    

### **Basic Configuration** {#基礎配置}

With the packages installed, we need a little configuration to get `commitlint` and `husky` working together.

1. Configure `commitlint.config.cjs`:
    
    Create `commitlint.config.cjs` in the project root with the following content:
    
    ```jsx
    module.exports = {
      extends: ['@commitlint/config-conventional'],
    };
    ```
    
    This tells commitlint to check messages using the **@commitlint/config-conventional** rules.
    
2. Initialize **husky** and configure `.husky/commit-msg`:
    
    Initialize **husky** to set up Git hooks:
    
    ```bash
    yarn husky init
    
    ```
    
    This creates a `.husky` directory in the project root.
    
    Next, configure the **commit-msg** hook to check the message format automatically:
    
    ```bash
    # Add commit message linting to commit-msg hook
    printf '%s\n' 'yarn commitlint --edit "$1"' > .husky/commit-msg
    ```
    
    Now **husky** runs **commitlint** for each commit to check that the message follows the rules.
    

## **Writing Commit Messages with Prompts** {#使用-prompt-建立提交-commit-log}

commitlint provides several prompting tools that make it easy to build Conventional Commits messages interactively.

### **Installation** {#安裝-1}

I chose `commitizen` with the official `@commitlint/cz-commitlint` adapter:

```bash
# inquirer is required as peer dependency
yarn add -D @commitlint/cz-commitlint commitizen inquirer@9
```

### **Configuration** {#配置}

After installing the packages, configure the command-line prompts.

Add the following to the project's `package.json`:

```json
{
  "scripts": {
    "commit": "git-cz"
  },
  "config": {
    "commitizen": {
      "path": "@commitlint/cz-commitlint"
    }
  }
}
```

This tells `commitizen` to use @commitlint/cz-commitlint for its prompts, drawing on `commitlint.config.cjs`.

### **Usage Example** {#使用範例}

We can now use `commitizen`'s prompts to generate a message. Instead of `git commit`, run:

```json
yarn commit
```

The CLI walks you through each part of the message:

1. **Choose a type**:
    
    ```yaml
    ? Select the type of change that you're committing: (Use arrow keys)
    ❯ feat:       A new feature 
      fix:        A bug fix 
      docs:       Documentation only changes 
      style:      Changes that do not affect the meaning of the code (white-space, formatting, missing semi-colons, etc) 
      refactor:   A code change that neither fixes a bug nor adds a feature 
      perf:       A code change that improves performance 
      test:       Adding missing tests or correcting existing tests 
    (Move up and down to reveal more choices)
    ```
    
2. **Enter a scope** (optional):
    
    ```yaml
    ? What is the scope of this change (e.g. component or file name) (press enter to skip): (max 96 chars)
     (0) 
    ```
    
3. **Enter a subject**:
    
    ```yaml
    ? Write a short, imperative tense description of the change: (max 96 chars)
     (45) install commitizen, @commitlint/cz-commitlint
    ```
    
4. **Enter a body** (optional):
    
    ```yaml
    ? Provide a longer description of the change (press enter to skip):
    
    ```
    
5. **Breaking changes** (optional):
    
    ```yaml
    ? Are there any breaking changes?: (y/N)
    ```
    

6. **Related issues** (optional):

```yaml
? Does this change affect any open issues?: Yes
```

After these steps, `commitizen` generates a message that follows the convention and creates the commit.

## **Configuration Reference** {#配置文件重點整理}

The configuration decides what commitlint checks. You can start from a shared set of rules, adjust them, or add your own.

### **Configuration Terms** {#名詞解釋}

The main configuration fields are:

- **extends**: Inherit an existing configuration, such as @commitlint/config-conventional.
- **rules**: Custom rules for message format and content.
- **parserPreset**: The preset used to parse commit messages.
- **plugins**: Plugins that extend commitlint's functionality.

### **Common Rules** {#常用-rules}

We can customize `commitlint` rules for a project's needs. Here's an example:

```jsx
module.exports = {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'type-enum': [2, 'always', ['feat', 'fix', 'docs', 'style', 'refactor', 'perf', 'test', 'build', 'ci', 'chore', 'revert']],
    'subject-case': [2, 'never', ['sentence-case', 'start-case', 'pascal-case', 'upper-case']],
    'subject-max-length': [2, 'always', 50],
    'header-max-length': [2, 'always', 72],
  },
};
```

- `2`: The severity level. A value of 2 means an error, so violating the rule causes the commit to fail.
- `'always'`: Enforce the rule's condition.
- `'never'`: Invert the rule's condition. In the `subject-case` example, that rules out the listed styles.

---

- **type-enum**: Restricts the type to one of the specified values, such as **feat**, **fix**, and **docs**.
- **subject-case**: Restricts the subject's capitalization.
- **subject-max-length**: Limits the subject's length.
- **header-max-length**: Limits the length of the message header (title).

### **Plugins** {#plugins}

**plugins** add rules or change the behavior of existing ones. Together with **rules**, they let us customize commitlint for a project.

Suppose we want a plugin that checks for a particular keyword (`JIRA`) in every message:

1. Define it inside the project. For example, create `keyword-plugin.cjs`:
    
    ```jsx
    // keyword-plugin.cjs
    module.exports = {
      rules: {
        'keyword-check': ({ header }) => {
          const keyword = 'JIRA';
          const result = header.includes(keyword);
          return [
            result,
            result ? '' : `The commit message must include the keyword: ${keyword}`
          ];
        }
      }
    };
    ```
    
2. Import and configure the plugin in `commitlint.config.cjs`:
    
    ```jsx
    // commitlint.config.cjs
    const keywordPlugin = require('./keyword-plugin.cjs');
    
    module.exports = {
      extends: ['@commitlint/config-conventional'],
      plugins: [
        keywordPlugin
      ],
      rules: {
        'keyword-check': [2, 'always'],
      },
    };
    ```
    
    This defines a custom `keyword-check` rule that checks whether the commit header contains a keyword such as `JIRA`. If it doesn't, commitlint reports an error with a specific message.
    

## **Reference** {#reference}

- [**commitlint**](https://commitlint.js.org/)
- [**Conventional Commits**](https://www.conventionalcommits.org/en/v1.0.0/)
- [**@commitlint/config-conventional**](https://github.com/conventional-changelog/commitlint/tree/master/%40commitlint/config-conventional)
