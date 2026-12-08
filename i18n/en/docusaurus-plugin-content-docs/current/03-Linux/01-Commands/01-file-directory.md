---
title: "Common Linux Commands: Working with Files and Directories"
sidebar_label: "Files and Directories"
description: A reference for common Linux file and directory commands, including ls, cd, pwd, mkdir, rmdir, rm, cp, mv, touch, find, and ln, for navigating directories, managing and finding files, and creating links.
last_update:
  date: 2024-07-19
keywords:
  - Linux
  - Command
  - Common Commands
tags:
  - Linux
---


## **ls** {#ls}

List directory contents.

**Syntax:**

```bash
ls [options] [directory]
```

**Options:**

```bash
-@      # Show extended attribute keys and values in long-format output
-A      # Show all entries except . and ..
-B      # Force nonprinting characters to display in octal
-C      # Force multi-column output (the default)
-D      # Use a custom date format
-F      # Append a file-type indicator to each filename
-G      # Enable color output
-H      # Follow symbolic links specified on the command line
-I      # Prevent automatic -A for the superuser
-L      # Follow all symbolic links
-O      # Include file flags in long-format output
-P      # List symbolic links themselves rather than their targets
-R      # List subdirectories recursively
-S      # Sort by size, largest first
-T      # Show full time information
-U      # Sort by creation time
-W      # Show whiteout entries
-a      # Show all entries, including those starting with .
-b      # Use C escape sequences for nonprinting characters
-c      # Sort by status-change time
--color=when # Set color output according to when (always, auto, never)
-d      # List directories as ordinary files rather than their contents
-e      # Show file ACLs (access control lists)
-f      # Disable sorting and enable -a
-g      # Show group names (for compatibility only)
-h      # Display sizes in a human-readable format
-i      # Show each file's inode number
-k      # Set the block size to 1024 bytes
-l      # Use the long listing format
-m      # Output filenames separated by commas
-n      # Show numeric user and group IDs
-o      # Use long format but omit group IDs
-p      # Append a slash to directory names
-q      # Display nonprinting characters as question marks
-r      # Reverse the sort order
-s      # Show the number of filesystem blocks used
-t      # Sort by modification time, newest first
-u      # Sort by last-access time
-v      # Force unedited printing of nonprinting characters
-w      # Print nonprinting characters as-is
-x      # Use multi-column output, ordered across rows
-y      # Sort times and names in the same order
-%      # Distinguish dataless files and directories
-1      # Display one entry per line
-,      # Use thousands separators in file sizes

```

**Examples:**

```bash
ls                      # List all files and directories in the current directory
ls -a                   # List all files, including hidden files
ls -l                   # List files and directories with detailed information
ls -lh                  # Show details and human-readable sizes
ls -R                   # List directories and their contents recursively
ls -S                   # List files and directories sorted by size
ls -lt                  # List files and directories sorted by modification time
ls -lioF                # Show inode numbers, file flags, and file-type indicators
ls -d */                # List only directories in the current directory
ls --color=auto         # Enable color output automatically
ls -p                   # Append a slash to directory names
ls -i                   # Show each file's inode number
ls -m                   # Output filenames separated by commas
ls -n                   # Show numeric user and group IDs
ls -1                   # Display one entry per line
ls -x                   # Use multi-column output, ordered across rows
ls -%                   # Distinguish dataless files and directories
ls -e                   # Show file ACLs (access control lists)
```


<br/>


## **cd** {#cd}

Change directories.

**Syntax:**

```bash
cd [directory]
```

**Options:**

No specific options.

**Examples:**

```bash
cd ~                     # Go to the home directory
cd ..                    # Go to the parent directory
cd /path/to/directory    # Go to the specified directory
```


<br/>


## **pwd** {#pwd}

Print the name of the current working directory.

**Syntax:**

```bash
pwd [-L | -P]
```

**Options:**

```bash
-L      # Show the logical current working directory (the default)
-P      # Show the physical working directory, resolving all symbolic links
```

**Examples:**

```bash
pwd                      # Show the logical current working directory
pwd -L                   # Show the logical working directory, as when no option is given
pwd -P                   # Show the physical working directory, resolving all symbolic links
```


<br/>


## **mkdir** {#mkdir}

Create directories.

**Syntax:**

```bash
mkdir [-pv] [-m mode] directory_name
```

**Options:**

```bash
-m mode  # Set permission bits for the created directory, using any format accepted by chmod(1)
-p       # Create missing parents as needed and accept an existing directory
-v       # List directories as they are created

```

**Examples:**

```bash
mkdir foobar                     # Create a directory named foobar
mkdir -m 700 foobar              # Create foobar with permissions set to 700
mkdir -p cow/horse/monkey        # Create cow/horse/monkey, including intermediate directories as needed
mkdir -v foobar                  # Create foobar and show details
```


<br/>


## **rmdir** {#rmdir}

Remove empty directories.

**Syntax:**

```bash
rmdir [options] directory_name
```

**Options:**

```bash
-p, --parents            # Remove parent directories too if they become empty
-v, --verbose            # Show details of removed directories
```

**Examples:**

```bash
rmdir empty_directory               # Remove an empty directory
rmdir -p path/to/empty_directory    # Remove the empty directory and its parents if they become empty
rmdir -v empty_directory            # Remove an empty directory and show details
```


<br/>


## **rm** {#rm}

Remove files or directories.

**Syntax:**

```bash
rm [-f | -i] [-dIIRrvWx] file_or_directory
```

**Options:**

```bash
-d      # Attempt to remove directories as well as other file types
-f      # Attempt removal without prompting, even for write-protected files
-i      # Ask before attempting to remove each file, even if it is writable
-I      # Prompt once when removing more than three files or recursively removing directories
-P      # Retained for backward compatibility; has no effect
-R      # Attempt to remove file hierarchies recursively
-r      # Equivalent to -R
-v      # Show details as files are removed
-W      # Attempt to undelete the specified files
-x      # Do not cross mount points when removing hierarchies recursively
```

**Examples:**

```bash
rm file.txt                   # Remove file.txt
rm -f file.txt                # Force removal of file.txt without prompting
rm -i file.txt                # Ask before removing file.txt
rm -r directory               # Remove directory and its contents recursively
rm -rf directory              # Force recursive removal of directory without prompting
rm -v file.txt                # Show details when removing file.txt
rm -- -filename               # Remove -filename, whose name begins with -
rm /home/user/-filename       # Use an absolute path to remove a file whose name begins with -
rm ./-filename                # Use a relative path to remove a file whose name begins with -
unlink file.txt               # Remove file.txt with unlink

```


<br/>


## **cp** {#cp}

Copy files or directories.

**Syntax:**

```bash
cp [-R [-H | -L | -P]] [-f | -i | -n] [-alpsSvXx] source_file target_file
cp [-R [-H | -L | -P]] [-f | -i | -n] [-alpsSvXx] source_file ... target_directory
```

**Options:**

```bash
-H      # Follow symbolic links on the command line when -R is specified
-L      # Follow all symbolic links when -R is specified
-P      # Do not follow symbolic links (the default)
-R      # Copy directories and their contents recursively
-a      # Archive mode, equivalent to -RpP
-c      # Copy with clonefile(2), falling back to copyfile(2) if unsupported
-f      # If the destination cannot be opened, remove and recreate it without prompting
-i      # Ask before overwriting files
-l      # Create hard links instead of copying
-n      # Do not overwrite existing files
-p      # Preserve source attributes, including modification/access times, flags, mode, user ID, and group ID
-S      # Do not preserve holes in sparse files
-s      # Create symbolic links instead of copying
-v      # Show details of the copy operation
-X      # Do not copy extended attributes (EAs) or resource forks
-x      # Do not cross filesystem mount points
```

**Examples:**

```bash
cp foo bar                   # Copy file foo to bar
cp *.txt /tmp                # Copy all .txt files into /tmp
cp -R junk /tmp              # Copy junk and all its contents recursively into /tmp
cp -i foo bar                # Ask before overwriting files
cp -p foo bar                # Copy the file while preserving attributes
cp -l foo bar                # Create hard links instead of copying
cp -s foo bar                # Create symbolic links instead of copying
cp -v foo bar                # Show details of the copy operation
cp -n foo bar                # Do not overwrite existing files
cp -xR source_dir target_dir # Copy directories recursively without crossing mount points
```


<br/>


## **mv** {#mv}

Move or rename files or directories.

**Syntax:**

```bash
mv [-f | -i | -n] [-hv] source target
mv [-f | -i | -n] [-v] source ... directory
```

**Options:**

```bash
-f      # Do not prompt before overwriting; overrides earlier -i or -n options
-h      # If the target is a symlink to a directory, rename the symlink rather than following it
-i      # Ask before overwriting files
-n      # Do not overwrite existing files
-v      # Show files as they are moved
```

**Examples:**

```bash
mv foo bar                   # Rename foo to bar
mv -f foo bar                # Do not prompt before overwriting bar
mv -i foo bar                # Ask before overwriting bar
mv -n foo bar                # Do not overwrite an existing bar
mv -v foo bar                # Show details of the move operation
mv file1 file2 dir/          # Move file1 and file2 into dir
mv -i file1 file2 dir/       # Move file1 and file2 into dir, asking before overwriting
mv -f file1 file2 dir/       # Move file1 and file2 into dir without prompting
mv -h foo symlink_to_dir     # Rename the symlink rather than moving into its target directory
```


<br/>


## **touch** {#touch}

Create empty files.

**Syntax:**

```bash
touch [options] filename
```

**Options:**

```bash
-A      # Adjust access and modification timestamps
-a      # Change the access time
-c      # Do not create a file if it does not exist
-d      # Set access and modification times to the specified date and time
-h      # For a symlink, change the link's own timestamps
-m      # Change the modification time
-r      # Use the access and modification times of the specified file
-t      # Set access and modification times to the specified time
```

**Examples:**

```bash
touch filename                   # Create an empty file or update its timestamps
touch -a filename                # Change only the access time
touch -m filename                # Change only the modification time
touch -c filename                # Do not create a file if it does not exist
touch -d '2023-07-18 14:30:00' filename  # Set access and modification times to the specified date and time
touch -t 202307181430.00 filename        # Set access and modification times to the specified time
touch -r reference_file filename         # Use the reference file's access and modification times
touch -A -01 filename             # Adjust the timestamps by subtracting 1 second
```


<br/>


## **find** {#find}

Find files or directories.

**Syntax:**

```bash
find [-H | -L | -P] [-EXdsx] [-f path] path ... [expression]
find [-H | -L | -P] [-EXdsx] -f path [path ...] [expression]
```

**Options:**

```bash
-E      # Use extended (modern) regular expressions
-H      # Report target information for symbolic links specified on the command line
-L      # Report target information for all symbolic links
-P      # Report information about the symbolic link itself (the default)
-X      # Allow safe use with xargs
-d      # Traverse depth-first
-f path # Add path to the list of paths to traverse
-s      # Traverse the file hierarchy in lexicographic order
-x      # Do not descend into directories with a different device number
```

**Common expressions:**

```bash
-name pattern            # Match filenames
-iname pattern           # Match filenames case-insensitively
-path pattern            # Match file paths
-ipath pattern           # Match file paths case-insensitively
-type type               # Match a file type, such as d for directories, f for regular files, or l for symlinks
-user uname              # Match the file owner
-group gname             # Match the file's group
-size n[cwbkMG]          # Match file sizes
-mtime n                 # Match modification times
-atime n                 # Match access times
-ctime n                 # Match status-change times
-newer file              # Match files newer than the specified file
-perm mode               # Match file permissions
-exec command {} \;      # Run a command on matching files
-delete                  # Delete matching files
-empty                   # Match empty files or directories
-prune                   # Do not descend into matching directories

```

**Examples:**

```bash
find / -name "*.txt" -print              # List all .txt files under the root directory and its subdirectories
find /srv -name "*.tar.gz" -exec rm {} \; # Delete all .tar.gz files under /srv
find /data -iname "*.jpg" -print         # List all .jpg files under /data, ignoring extension case
find /home -user username -print         # List all files owned by username under /home
find /var -type d -name "log" -print     # List all directories named log under /var
find /tmp -type l -print                 # List all symbolic links under /tmp
find /var/log -type f -mtime -1 -print   # List files under /var/log modified within the past day
find / -size +100M -print                # List all files larger than 100 MB
find / -mtime -1 -print                  # List all files modified within the past day
find /backup -ctime -7 -print            # List files under /backup whose status changed within the past 7 days
find / -perm 755 -print                  # List all files with permissions 755
find / -exec ls -l {} \;                 # Show details for all files under the root directory and its subdirectories
find / -empty -print                     # List all empty files or directories
```


<br/>


## **ln** {#ln}

Create hard links or symbolic links.

**Syntax:**

```bash
ln [options] source_file [target_file]
ln [options] source_file ... target_directory
ln source_file target_file
```

**Options:**

```bash
-F    # Remove an existing destination directory to create the link; requires -f or -i
-L    # Create a hard link to a symbolic link's target
-P    # Create a hard link to the symbolic link itself
-f    # Remove an existing destination and create a new link
-h    # Do not follow a symbolic link used as the destination file or directory
-i    # Ask before removing an existing destination
-n    # Equivalent to -h, provided for compatibility
-s    # Create a symbolic link
-v    # Show files as they are processed
-w    # Warn if a symbolic link's source does not exist
```

**Examples:**

```bash
ln -s /usr/src /home/src                   # Create /home/src as a symbolic link to /usr/src
ln /usr/local/bin/fooprog-1.0 /usr/local/bin/fooprog  # Create /usr/local/bin/fooprog as a hard link to /usr/local/bin/fooprog-1.0
ln -shf baz foo                            # Point the symlink foo to baz, replacing the existing foo
ln -v -s /usr/local/bin/myapp /usr/bin/myapp  # Create a symbolic link and show details
ln -i file1 file2                        # Prompt, then create file2 as a hard link to file1
```

### **Hard Links** {#硬鏈接-hard-link}

A hard link is a direct reference to a file. Its main properties are:

1. **The same inode**: Hard links refer to the same filesystem inode. There is no distinction between the link and the original file; they are different names for the same file.
2. **Shared contents**: Because they refer to the same inode, hard links share the file's contents. Changes through any name are visible through all the others.
3. **Deletion**: The file's data is removed from the filesystem only after all hard links to its inode have been deleted.
4. **One filesystem**: Hard links must stay within the same filesystem; they cannot cross filesystem boundaries.
5. **No directory links**: Ordinary users cannot create hard links to directories, to avoid disrupting the filesystem structure.

**Examples:**

```bash
ln /usr/local/bin/fooprog-1.0 /usr/local/bin/fooprog
```

This creates a hard link named `fooprog` in `/usr/local/bin/`, referring to `fooprog-1.0`.

### **Symbolic Links** {#符號鏈接-symbolic-link}

A symbolic link, or symlink, is an indirect reference to another file or directory. Its main properties are:

1. **A separate inode**: A symlink has its own inode and stores the path to its target file or directory.
2. **Cross-filesystem targets**: A symlink can refer to a file or directory on another filesystem.
3. **Directory targets**: A symlink can point to a directory, making it more flexible than a hard link.
4. **Missing targets**: A symlink can point to a target that does not exist yet. It starts working once the target is created.
5. **Deletion**: Removing a symlink does not remove its target. Removing the target leaves a broken link pointing to an invalid destination.

**Examples:**

```bash
ln -s /usr/src /home/src
```

This creates a symlink named `src` in `/home/`, pointing to `/usr/src`.

**Summary:**

- **Hard links** are direct file references, must stay on the same filesystem, and cannot refer to directories.
- **Symbolic links** are special files containing a target path. They can cross filesystems and refer to directories or targets that do not yet exist.


<br/>


## **Reference** {#reference}

- [**Niaoge's Linux Command Reference**](https://man.niaoge.com/)
- [**Linux Command Reference (Manual)**](https://www.linuxcool.com/)
- [**Linux Command**](https://github.com/jaywcjlove/linux-command)
- [**Linux Command Reference**](https://www.runoob.com/linux/linux-command-manual.html)
