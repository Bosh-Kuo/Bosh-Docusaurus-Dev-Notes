---
title: "Docusaurus Markdown Features: A Quick Reference"
sidebar_label: "Markdown Features"
description: Markdown is central to writing documentation and blog posts in Docusaurus. These are the Markdown features I use most often when writing articles here.
last_update:
  date: 2023-06-10
keywords:
  - Docusaurus
  - Markdown
tags:
  - Docusaurus
---


Markdown is central to writing documentation and blog posts in Docusaurus. These are the Markdown features I use most often when writing articles here.



## **Inline Table of Contents** {#內聯目錄-inline-table-of-contents}

```md
import TOCInline from '@theme/TOCInline';

<TOCInline toc={toc}/>

```

import TOCInline from '@theme/TOCInline';

<TOCInline toc={toc} />


<br/>


## **Adding a Blank Line** {#添加空白行}

```md
<br/>
```


<br/>


## **Blockquotes** {#quotes-引用框}

```md
> This is a blockquote
> - You can use other `Markdown` features inside a blockquote
```

> This is a blockquote
> - You can use other `Markdown` features inside a blockquote


<br/>


## **Collapsible Sections** {#toggle-展開元素}

````md

<details>
  <summary>Toggle me!</summary>

  This is the detailed content

  ```js
  console.log("Markdown features including the code block are available");
  ```

  You can use Markdown here including **bold** and _italic_ text, and an [inline link](https://docusaurus.io)
  <details>
    <summary>Nested toggle! Some surprise inside...</summary>

    😲😲😲😲😲
  </details>
</details>
````

<details>
  <summary>Toggle me!</summary>

  This is the detailed content

  ```js
  console.log("Markdown features including the code block are available");
  ```

  You can use Markdown here including **bold** and _italic_ text, and an [inline link](https://docusaurus.io)
  <details>
    <summary>Nested toggle! Some surprise inside...</summary>

    😲😲😲😲😲
  </details>
</details>


<br/>


## **Tabs** {#tabs-切換元素}

```md
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs
  defaultValue="react"
  values={[
    {label: 'React', value: 'react'},
    {label: 'Angular', value: 'angular'},
    {label: 'Vue', value: 'vue'},
  ]}>
  <TabItem value="react">This is React content</TabItem>
  <TabItem value="angular">This is Angular content</TabItem>
  <TabItem value="vue">This is Vue content</TabItem>
</Tabs>
```
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs
  defaultValue="react"
  values={[
    {label: 'React', value: 'react'},
    {label: 'Angular', value: 'angular'},
    {label: 'Vue', value: 'vue'},
  ]}>
  <TabItem value="react">This is React content</TabItem>
  <TabItem value="angular">This is Angular content</TabItem>
  <TabItem value="vue">This is Vue content</TabItem>
</Tabs>


<br/>


## **Code Blocks** {#code-blocks-程式碼區塊}

- Add a title
- Show line numbers
- Highlight specific lines

````md
```js title="example.js" showLineNumbers={true} {2-3}
console.log("title: example.js !");
console.log("Hello, world!");
console.log("This is a code block with line numbers and highlighted lines.");
```
````

```js title="example.js" showLineNumbers={true} {2-3}
console.log("title: example.js !");
console.log("Hello, world!");
console.log("This is a code block with line numbers and highlighted lines.");
```


- Interactive code editor
````md
```jsx live
function HelloWorld() {
  return <div>Hello, world!</div>;
}
```
````

```jsx live
function HelloWorld() {
  return <div>Hello, world!</div>;
}
```

- Switch between code blocks in different languages
````md
<Tabs>
<TabItem value="js" label="JavaScript">

```js
function helloWorld() {
  console.log('Hello, world!');
}
```

</TabItem>
<TabItem value="py" label="Python">

```py
def hello_world():
  print("Hello, world!")
```

</TabItem>
<TabItem value="java" label="Java">

```java
class HelloWorld {
  public static void main(String args[]) {
    System.out.println("Hello, World");
  }
}
```

</TabItem>
</Tabs>
````


<Tabs>
<TabItem value="js" label="JavaScript">

```js
function helloWorld() {
  console.log('Hello, world!');
}
```

</TabItem>
<TabItem value="py" label="Python">

```py
def hello_world():
  print("Hello, world!")
```

</TabItem>
<TabItem value="java" label="Java">

```java
class HelloWorld {
  public static void main(String args[]) {
    System.out.println("Hello, World");
  }
}
```

</TabItem>
</Tabs>


<br/>


## **Admonitions** {#admonitions-告示}

```md
:::note[Note Title]
This is a note
:::

:::tip[Tip Title]
This is a tip
:::

:::info[Info Title]
This is an informational message
:::

:::caution[Caution Title]
This is a caution
:::

:::danger[Danger Title]
This is a danger alert
:::
```

:::note[Note Title]
This is a note
:::

:::tip[Tip Title]
This is a tip
:::

:::info[Info Title]
This is an informational message
:::

:::caution[Caution Title]
This is a caution
:::

:::danger[Danger Title]
This is a danger alert
:::


<br/>


## **Images** {#圖片-images}

```md
![Docusaurus Logo](https://docusaurus.io/img/docusaurus.png)
```

![Docusaurus Logo](https://docusaurus.io/img/docusaurus.png)


<br/>


## **Static Assets** {#靜態資源-static-assets}
Put static assets in the **static** folder. In a path like `/img/logo.png`, the leading slash points to the root of that folder, so the file lives at `static/img/logo.png`.

```md
![My logo](/img/logo.png)
```

![My logo](/img/logo.png)


<br/>


## **File Downloads** {#檔案下載連結-files}
[Download my logo](/img/logo.png)


<br/>


## **Reference** {#reference}
- **[@Docusaurus](https://docusaurus.io/)**
  - **[Markdown Features](https://docusaurus.io/docs/markdown-features)**
  - **[MDX and React](https://docusaurus.io/docs/markdown-features/react)**
  - **[MDX docs](https://mdxjs.com/)**
  - **[Tabs](https://docusaurus.io/docs/markdown-features/tabs)**
  - **[Code blocks](https://docusaurus.io/docs/markdown-features/code-blocks)**
  - **[Admonitions](https://docusaurus.io/docs/markdown-features/admonitions)**
  - **[Headings and Table of contents](https://docusaurus.io/docs/markdown-features/toc)**
  - **[Assets](https://docusaurus.io/docs/markdown-features/assets)**
  - **[Markdown links](https://docusaurus.io/docs/markdown-features/links)** 
  - **[MDX Plugins](https://docusaurus.io/docs/markdown-features/plugins)**
  - **[Math Equations](https://docusaurus.io/docs/markdown-features/math-equations)**
  - **[Diagrams](https://docusaurus.io/docs/markdown-features/diagrams)**
  - **[Head metadata](https://docusaurus.io/docs/markdown-features/head-metadata)**
