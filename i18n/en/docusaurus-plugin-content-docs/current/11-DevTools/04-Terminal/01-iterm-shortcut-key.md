---
title: iTerm2 Shortcuts I Use to Work Faster
sidebar_label: "[iTerm2] Keyboard Shortcuts"
description: Common iTerm2 shortcuts, plus a few useful ones that are easy to miss.
last_update:
  date: 2023-04-22
keywords:
  - Developer Tools
  - Terminal
  - iTerm2
tags:
  - Developer Tools
  - Terminal
---

**iTerm2** is a terminal emulator for macOS with features the built-in Terminal doesn't offer, including multiple tabs, split panes, command autocomplete, and built-in regex support. It also works with shells used across a range of languages. There are plenty of shortcuts for switching tabs, moving the cursor around a command, and looking up previous commands.

I kept wanting to split a pane, open or switch tabs, or look something up in my history. But I hadn't learned the shortcuts, so I'd usually reach for the mouse or give up. I finally decided to look up the ones I use most and put them all in one place.

<br/>

## **Tabs** {#標籤tabs}

| Action                   | Shortcut                       |
| ------------------------ | ------------------------------ |
| Open a new tab           | ⌘ + T                          |
| Switch tabs              | ⌘ + number or ⌘ + Left/Right Arrow |
| Close a tab              | ⌘ + W                          |
| Close all panes in a tab | ⌘ + Option + W                 |
| Reorder tabs             | ⌘ + Shift + Left/Right Arrow   |
| Rename a tab             | Click the tab label            |

## **Split Panes** {#分屏}

| Action             | Shortcut                        |
| ------------------ | ------------------------------- |
| Split vertically   | ⌘ + D                           |
| Split horizontally | ⌘ + Shift + D                   |
| Switch panes       | ⌘ + Option + Left/Right Arrow   |
| Close a pane       | ⌘ + W                           |

<br/>

## **Other Handy Shortcuts** {#其他好用功能}

| Action                                          | Shortcut                               |
| ----------------------------------------------- | -------------------------------------- |
| Toggle full screen                              | ⌘ + Enter                              |
| Find                                            | ⌘ + F                                  |
| Show command history                            | ⌘ + ;                                  |
| Show clipboard history                          | ⌘ + Shift + H                          |
| Replay previous commands                        | ⌘ + Option + B                         |
| Open Preferences                                | ⌘ + ,                                  |
| Open a file, folder, or URL                     | ⌘ + click                              |
| Move to the start of the next word              | Esc + F (I suggest Option + Right Arrow) |
| Move to the start of the previous word          | Esc + B (I suggest Option + Left Arrow)  |
| Delete the word before the cursor               | Ctrl + W                               |
| Delete from the cursor to the end of the line   | Ctrl + K                               |
| Delete the entire line from any cursor position | Ctrl + U                               |
| Move to the start of the line                   | Ctrl + A                               |
| Move to the end of the line                     | Ctrl + E                               |
| Clear the screen (instead of typing `clear`)    | Ctrl + L                               |

<br/>

## **Set Up Shortcuts to Move by Word** {#設置光標案單詞快速移動快捷鍵}

If you're used to moving backward and forward by a word in a Linux terminal with `Option + ←` and `Option + →`, you may want the same shortcuts in iTerm2. They aren't mapped that way by default, so you'll need to set them up yourself.

1. Open iTerm2 **Preferences** (`⌘ + ,`).
2. Under **Profiles**, choose the profile you want to edit. Then open **Keys** and select **Key Mappings**.

   ![The Key Mappings tab in the iTerm2 profile settings](https://res.cloudinary.com/djtoo8orh/image/upload/v1682155913/Docusaurus%20Blog/%E9%96%8B%E7%99%BC%E5%B7%A5%E5%85%B7/iTerm2%20%E5%B8%B8%E7%94%A8%E5%BF%AB%E6%8D%B7%E9%8D%B5%E5%A4%A7%E5%85%A8/preferences_kbczv0.png)

3. Find the mappings for `Option + ←` and `Option + →` and double-click them to edit.
   - `Option + ←`: Choose **Send Escape Sequence** and enter **b** in **Esc+**.
   - `Option + →`: Choose **Send Escape Sequence** and enter **f** in **Esc+**.

![](https://res.cloudinary.com/djtoo8orh/image/upload/v1682155913/Docusaurus%20Blog/%E9%96%8B%E7%99%BC%E5%B7%A5%E5%85%B7/iTerm2%20%E5%B8%B8%E7%94%A8%E5%BF%AB%E6%8D%B7%E9%8D%B5%E5%A4%A7%E5%85%A8/option_right_o85ux2.png)

![](https://res.cloudinary.com/djtoo8orh/image/upload/v1682155913/Docusaurus%20Blog/%E9%96%8B%E7%99%BC%E5%B7%A5%E5%85%B7/iTerm2%20%E5%B8%B8%E7%94%A8%E5%BF%AB%E6%8D%B7%E9%8D%B5%E5%A4%A7%E5%85%A8/option_left_rd4hpc.png)

<br/>

## **Reference** {#reference}

- **[iTerm2](https://iterm2.com/index.html)**
- **[iTerm2, a Mac Terminal Alternative: Settings and Shortcuts](https://www.onejar99.com/iterm2-mac-terminal-usage/#4)**
- **[Some Really Cool iTerm2 Features](https://www.twblogs.net/a/5c53eb8fbd9eee06ee217cab)**
- **[Common iTerm2 Shortcuts on Mac](https://segmentfault.com/a/1190000019630073)**
- **[iTerm2 Shortcut Reference](https://cnbin.github.io/blog/2015/06/20/iterm2-kuai-jie-jian-da-quan/)**
- **[Moving the Cursor by Word in iTerm2 on Mac](https://blog.csdn.net/skyyws/article/details/78480132)**
