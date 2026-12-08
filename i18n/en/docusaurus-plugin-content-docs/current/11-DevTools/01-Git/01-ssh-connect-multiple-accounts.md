---
title: Using Different SSH Keys for GitHub and GitLab Accounts on One Computer
sidebar_label: "[Git] Managing GitHub and GitLab Accounts with SSH Keys"
description: How I set up separate SSH keys for multiple GitHub and GitLab accounts on the same computer.
last_update:
  date: 2023-10-15
keywords:
  - Developer Tools
  - Git
  - SSH
  - GitHub
  - GitLab
tags:
  - Developer Tools
  - Git
  - SSH
---

My company recently gave me a new laptop. It runs much faster and lasts a lot longer on a charge than my old one, so lately it's the one I take to coffee shops. I'd already set up an SSH key for our company GitLab, but as I started using the laptop more, I also wanted to work on repos in my personal GitHub account. I'd never used more than one GitHub or GitLab account on the same machine, so I looked up how to do it and wrote down the setup I ended up with.

:::tip
For a closer look at using the Secure Shell Protocol (SSH) with GitHub, I recommend GitHub's **[Connecting to GitHub with SSH](https://docs.github.com/en/authentication/connecting-to-github-with-ssh)** series. It's where I got most of the information for my setup. If you use GitLab, see **[Use SSH keys to communicate with GitLab](https://docs.gitlab.com/ee/user/ssh.html)**.
:::

## **About SSH** {#關於-ssh}

[SSH (Secure Shell Protocol)](https://en.wikipedia.org/wiki/Secure_Shell) lets your computer connect to a remote server and encrypts the data sent over that connection. You can think of a GitHub or GitLab repo as a directory on a remote server. SSH handles **authentication, secure data transfer, and access control** between your computer and that server. Once you've set up SSH keys, you can authenticate and push commits securely without entering a username and token every time.

### **How does SSH work with GitHub and GitLab?** {#ssh-在-githubgitlab-如何運作}

I won't go into the basics of SSH or explain what public and private keys are in detail here. What I wanted to understand was how SSH uses them to verify who I am when I connect to GitHub or GitLab. Two ways to authenticate with SSH are **password authentication** and **key authentication**. GitHub and GitLab both use **key authentication** for this.

First, generate a pair of keys on your computer. The `private key` stays with you, and you upload the `public key` to GitHub or GitLab. Here's the basic idea of how the two sides use that pair to authenticate. The client is your computer, and the server is GitHub or GitLab.

1. The client asks to log in to the server.
2. The server sends the client a random string.
3. The client signs that string with its private key.
4. The server checks the signature against the public key on file. If it checks out, the server accepts the login.

![](https://res.cloudinary.com/djtoo8orh/image/upload/v1697385499/Docusaurus%20Blog/%E9%96%8B%E7%99%BC%E5%B7%A5%E5%85%B7/%E5%90%8C%E4%B8%80%E5%8F%B0%E9%9B%BB%E8%85%A6%E8%A8%AD%E5%AE%9A%E4%B8%8D%E5%90%8C%20SSH%20keys/Github-SSH_na3whz.png)

## **Generating SSH keys** {#產生-ssh-keys}

### **Checking for existing SSH keys** {#確認已存在的-ssh-keys}

If you already have an SSH key on your machine, you can reuse it for GitHub or GitLab. I prefer to generate a separate key for each connection because then I can manage them independently. If I decide to stop using SSH with my personal GitHub account, I only have to remove the key for that account. I don't have to worry about accidentally breaking another connection.

- Check for existing keys in your `.ssh` directory.

```bash
# Lists the files in your .ssh directory, if they exist
ls -al ~/.ssh
```

- For GitHub, the public key will usually have one of these default filenames.
  - _id_rsa.pub_
  - _id_ecdsa.pub_
  - _id_ed25519.pub_
- For GitLab, the default public key filenames include the following.
  - _id_rsa.pub_
  - id_dsa.pub
  - _id_ecdsa.pub_
  - _id_ed25519.pub_
  - _id_ed25519_sk.pub_
  - _id_ecdsa_sk.pub_

### **Generating separate SSH keys for personal and work accounts** {#分別產生個人帳戶與公司的-ssh-keys}

Run this command with the email address you use for GitHub or GitLab. It generates a new SSH key and uses the email address as its label.

```bash
$ ssh-keygen -t ed25519 -C "your_email@example.com"
```

The command then asks where to save the key pair. Pressing Enter selects the default path, so supply a different filename to avoid overwriting an existing key there. I recommend entering the full path and picking a name that's easy to recognize, like `id_ed25519_personal` or `id_ed25519_company`.

```bash
Generating public/private rsa key pair.
Enter file in which to save the key (/Users/XXX/.ssh/id_ed25519): /Users/XXX/.ssh/id_ed25519_personal
```

Next, the command asks if you want a passphrase. If you don't want to enter one when connecting later, press Enter to leave it blank.

```bash
Enter passphrase (empty for no passphrase):
Enter same passphrase again:
```

You'll see output like this once the key has been generated.

```bash
Your identification has been saved in /Users/XXX/.ssh/id_ed25519_personal
Your public key has been saved in /Users/XXX/.ssh/id_ed25519_personal.pub
The key fingerprint is:
...
```

## **Configuring SSH** {#ssh-設定}

### **Adding the SSH public keys to GitHub and GitLab** {#添加-ssh-公鑰到-githubgitlab-帳戶設定}

First, add the public keys we just generated to the SSH settings for the corresponding accounts. I use `id_ed25519_personal.pub` for my personal GitHub account and `id_ed25519_company.pub` for my work GitLab account.

```bash
# Copy the public key for your personal account into GitHub's SSH keys settings
cat ~/.ssh/id_ed25519_personal.pub

# Copy the public key for your work account into GitLab's SSH keys settings
cat ~/.ssh/id_ed25519_company.pub
```

<img src= "https://docs.github.com/assets/cb-65929/mw-1440/images/help/settings/userbar-account-settings.webp" width="250"/>

### **Setting up `~/.ssh/config`** {#設定-sshconfig}

To use a private key with a custom filename, specify its path in `~/.ssh/config`. You can give each host its own settings there.

- Check whether `~/.ssh` already contains a `config` file. If it doesn't, create an empty one. Then add an entry for your work GitLab account and another for your personal GitHub account.

```bash
Host gitlab.company
HostName <company-host-ip>
User git
Port <port-number>
PreferredAuthentications publickey
IdentityFile ~/.ssh/id_ed25519_company

Host github.personal
HostName github.com
User git
PreferredAuthentications publickey
IdentityFile ~/.ssh/id_ed25519_personal
```

- **What the options mean**

| Host | An alias for the remote host. Pick any name you like. |
| --- | --- |
| HostName | The remote host's domain name or IP address. |
| Port | The remote SSH port. You can omit it if you use the default port, 22. |
| User | The username for the SSH connection. If you connect as `git` and leave `IdentityFile` unset, SSH can look for the default private key file `id_rsa`. |
| PreferredAuthentications | The preferred authentication method. Both entries here use `publickey`. |
| IdentityFile | The location of the private key. You can use a relative or absolute path. I recommend an absolute path. |

### **Managing keys with `ssh-agent`** {#將-key-加入-ssh-agent-控管}

`ssh-agent` is a program that manages SSH keys. When you connect to an SSH server, it asks you to authenticate with a key associated with your account. When you first load a key into the agent, you enter the passphrase and the agent keeps the key in memory. On subsequent connections the agent can use the relevant key without asking for the passphrase again.

Since I already specified the private keys for each host in **`~/.ssh/config`**, SSH could find the right file for each connection. I ended up skipping the agent setup.

## **Testing the SSH connection** {#測試-ssh-連線}

Use this command to test a connection.

```bash
ssh -T git@<Host>
```

Replace `<Host>` with the `Host` alias from `~/.ssh/config`. Mine are `gitlab.company` and `github.personal`. Use `ssh -vT` if you'd like more detail.

```bash
ssh -T git@gitlab.company
ssh -T git@github.personal

```

The first time you connect, SSH may ask you to confirm the host's identity. Compare the fingerprint in the prompt with [GitHub's published SSH host key fingerprints](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/githubs-ssh-key-fingerprints). Enter `yes` once you've confirmed it matches.

```bash
The authenticity of host 'github.com (IP ADDRESS)' can't be established.
ED25519 key fingerprint is SHA256:+DiY3wvvV6TuJJhbpZisF/zLDA0zPMSvHdkr4UvCOqU.
Are you sure you want to continue connecting (yes/no)?
```

If authentication succeeds, you should see a message like this.

```bash
Hi [Username]! You've successfully authenticated, but GitHub does not provide shell access.
```

## **Cloning repositories and updating Git config** {#clone-repo-以及修改-git-config}

### **Cloning over SSH** {#clone-with-ssh-指令}

Once the setup is in place and the connection test passes, you should be able to clone a private repo you have access to. Since we gave each SSH host an alias, the clone command needs to use that alias. Say I'm trying to clone `<private-repo>` from my personal GitHub account. The command I copied from GitHub would look like this.

```bash
git clone git@github.com:<Github User name>/private-repo.git
```

If I run it as written, I can still get an authentication error.

```bash
git@github.com: Permission denied (publickey).
```

The `git@` prefix tells SSH to connect as the user `git`. Since the command still points to `github.com`, SSH doesn't use my entry for the personal account and can fall back to a default key like `id_rsa`. Replace `github.com` after `git@` with `github.personal`, the alias I set up for my personal repos in `~/.ssh/config`.

```bash
git clone git@github.personal:<Github User name>/private-repo.git
```

Since that entry also sets `User`, I can leave out `git@`.

```bash
git clone github.personal:<Github User name>/private-repo.git
```

### **Adding a remote repository** {#add-remote-repository}

To push a new project to my company's GitLab, I'd first create a repository on GitLab and then add it as a remote in my local repo. As with cloning, I need to replace the original hostname in the `git remote add` command with `gitlab.company`.

```bash
# Command suggested by GitLab
# git remote add origin ssh://git@<company-host-ip>:<port>/xxx/ooo.git

# Command with the host alias
git remote add origin ssh://git@gitlab.company/xxx/ooo.git
```

### **Updating a repo you've already cloned** {#修改已經-clone-下來的-repo}

If you cloned a repo before setting this up, update the URL for its `origin` remote. There are two ways to do it.

- Open the project’s `.git/config` file and change the host after `git@` in the URL under `[remote "origin"]`.

```bash
[remote "origin"]
	url = git@github.personal:<Github User name>/private-repo.git
```

- Or update it from the command line.

```bash
git remote set-url origin git@github.personal:<Github User name>/private-repo.git
```

## **Using a different Git identity for each repo** {#設定根據不同-repo-切換-git-user}

### **Option 1. Set the identity in the repo's Git config** {#方案一修改-git-config}

The Git config on this laptop already uses my work name and email as the **global identity**. Before I work on one of my own GitHub repos, I need to set my personal name and email for that project so the commits are attributed to the right person.

If you haven't set a global identity yet, you can do it like this.

```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

Before making changes in a personal repo, check which name and email Git is currently using.

```bash
git config user.name
git config user.email
```

You'll usually see the global values set with `git config --global`. To use your personal identity for this repo, run these commands from inside it. They only update the repo's own settings.

```bash
git config user.name "Your Name(personal github)"
git config user.email "Your email(personal github)"
```

### **Option 2. Use conditional includes in `.gitconfig` to switch identities automatically** {#方案二設定-gitconfig---conditional-includes-在不同專案自動切換-git-user}

I switched identities manually for a long time. The trouble was that I'd forget to set `git config user.name` and `git config user.email`. Sometimes I'd only notice after making a few commits, or even after pushing them to GitHub. Why did all those commits have the wrong author? I started looking for a way to have Git pick an identity based on where I kept the repo.

It turns out there's a setting for exactly that. Use [conditional includes](https://git-scm.com/docs/git-config#_includes) in your global `~/.gitconfig` to load a different config file based on a repo's path. I keep my personal projects in **`~/Desktop/Personal`**, so I can put my personal Git identity in `.gitconfig-personal` and have every Git repo under that directory pick it up.

```bash
# ~/.gitconfig
[user]
	name = Username-in-company
	email = Email-in-company

[includeIf "gitdir:~/Desktop/Personal/"]
	path = ~/Desktop/Personal/.gitconfig-personal
```

```bash
# ~/Desktop/Personal/.gitconfig-personal
[user]
	name = Personal-Username
	email = Personal-Email
```

:::tip
- If the path after `gitdir:` doesn't start with `~/`, `./`, or `/`, Git prepends `**/`. For example, `foo/bar` becomes `**/foo/bar` and can match `/any/path/to/foo/bar`.
- If the path ends in `/`, Git appends `**`. For example, `foo/bar/` becomes `foo/bar/**` and matches paths under `foo/bar` recursively.
:::

## **References** {#reference}

- **[GitHub – Checking for existing SSH keys](https://docs.github.com/en/authentication/connecting-to-github-with-ssh/checking-for-existing-ssh-keys)**
- **[GitLab – Use SSH keys to communicate with GitLab](https://docs.gitlab.com/ee/user/ssh.html#supported-ssh-key-types)**
- **[Using multiple Git accounts on one computer with SSH keys](https://hackmd.io/@horus882/HJ2_JgGNO)**
- **[[Git] Setting up multiple SSH keys and accounts on a Mac](https://dotblogs.com.tw/as15774/2018/04/30/174737)**
- **[Using different SSH keys for multiple accounts on the same GitLab or GitHub host](https://blog.devcker.com/same-host-use-mutiple-ssh-key/#%E8%A8%AD%E5%AE%9Assh)**
- **[How to use multiple Git accounts on one computer](https://medium.com/@hyWang/%E5%A6%82%E4%BD%95%E5%9C%A8%E4%B8%80%E5%8F%B0%E9%9B%BB%E8%85%A6%E4%BD%BF%E7%94%A8%E5%A4%9A%E5%80%8Bgit%E5%B8%B3%E8%99%9F-907c8eadbabf)**
- **[Conditional includes](https://git-scm.com/docs/git-config#_conditional_includes)**
- **[How do I configure multiple Git identities?](https://gb.yekai.net/questions/git-config-user)**
