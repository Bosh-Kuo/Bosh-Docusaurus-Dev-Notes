---
title: "Common Linux Commands: Working with File Contents"
sidebar_label: "File Contents"
description: A reference for cat, less, more, head, tail, grep, sed, and awk, with examples for viewing, filtering, and processing file contents on Linux.
last_update:
  date: 2024-07-21
keywords:
  - Linux
  - Command
  - Common Commands
tags:
  - Linux
---

## **cat** {#cat}

Display file contents.

**Syntax:**

```bash
cat [options] [file...]
```

**Options:**

```bash
-b      # Number nonempty lines, starting at 1
-e      # Show nonprinting characters and append $ at the end of each line
-n      # Number all lines, starting at 1
-s      # Squeeze consecutive blank lines into a single blank line
-t      # Show nonprinting characters and display tabs as ^I
-v      # Show control characters in ^X notation and bytes with the high bit set as M- followed by the character for the remaining seven bits
```

**Examples:**

```bash
cat file.txt                       # Display the contents of file.txt
cat -n file.txt                    # Display file.txt with line numbers
cat file1.txt file2.txt > merged.txt # Combine file1.txt and file2.txt into merged.txt
cat -b file.txt                    # Display file.txt, numbering nonempty lines
cat -s file.txt                    # Display file.txt and squeeze consecutive blank lines
cat -e file.txt                    # Display file.txt with $ at each line ending
cat file1 - file2 - file3          # Display file1, standard input, file2, standard input, and file3 in sequence
cat -v file.txt                    # Display file.txt with nonprinting characters made visible
```


<br/>


## **less** {#less}

Page through file contents.

**Syntax:**

```bash
less [options] [file]
```

**Options:**

```bash
-bN     # Set the buffer size to N lines
-e      # Exit automatically at the end of the file
-f      # Force opening of special files, such as devices and binary files
-i      # Ignore case when searching
-m      # Show more detailed percentage information
-N      # Show line numbers
-s      # Squeeze consecutive blank lines
-S      # Disable line wrapping
-xN     # Display tabs as N spaces
```

**Examples:**

```bash
less file.txt                 # Page through file.txt
less -N file.txt              # Page through file.txt with line numbers
less -S file.txt              # Page through file.txt without line wrapping
less -i file.txt              # Ignore case when searching
less +/pattern file.txt       # Page through file.txt, jumping to the match for pattern
less -m file.txt              # Page through file.txt with more detailed percentage information
less -e file.txt              # Page through file.txt and exit at the end
less -f /dev/sda              # Force less to open the device file /dev/sda
less -X file.txt              # Page through file.txt without terminal initialization or reset
```


<br/>


## **more** {#more}

Page through file contents.

**Syntax:**

```bash
more [options] [file]
```

**Options:**

```bash
-d        # Show a message at the end and wait for a user command
-l        # Ignore form-feed characters (Ctrl-L)
-f        # Treat long lines as multiple lines
-c        # Clear the screen rather than scrolling
-p        # Display the file by clearing the screen, without scrolling
-s        # Squeeze consecutive blank lines
-u        # Disable underlining
-nN       # Set the number of displayed lines to N
+N        # Start displaying at line N
+/pattern # Search for a pattern and start at the matching line
```

**Examples:**

```bash
more file.txt                     # Page through file.txt
more -d file.txt                  # Show a message at the end and wait for a user command
more -f file.txt                  # Display long lines as multiple lines
more -c file.txt                  # Display the file in clear-screen mode
more -p file.txt                  # Display the file by clearing the screen, without scrolling
more -s file.txt                  # Squeeze consecutive blank lines
more -n20 file.txt                # Display 20 lines at a time
more +3 file.txt                  # Start at line 3 of file.txt
more +/pattern file.txt           # Search for pattern and start at the matching line
```


<br/>


## **head** {#head}

Display the beginning of a file.

**Syntax:**

```bash
head [options] [file...]
```

**Options:**

```bash
-c, --bytes=[-]NUM   # Display the first NUM bytes; a leading - counts from the end of the file
-n, --lines=[-]NUM   # Display the first NUM lines; a leading - counts from the end of the file
-q, --quiet, --silent # Omit filenames (useful with multiple files)
-v, --verbose        # Display filenames (useful with multiple files)
```

**Examples:**

```bash
head file.txt                 # Display the first 10 lines of file.txt
head -n 5 file.txt            # Display the first 5 lines of file.txt
head -c 20 file.txt           # Display the first 20 bytes of file.txt
head -n -5 file.txt           # Display file.txt except for the last 5 lines
head -q file1.txt file2.txt   # Display the first 10 lines of both files without filenames
head -v file1.txt file2.txt   # Display the first 10 lines of both files with filenames
```


<br/>


## **tail** {#tail}

Display the end of a file.

**Syntax:**

```bash
tail [options] [file...]
```

**Options:**

```bash
-c number, --bytes=number   # Display the last number bytes
-f                          # Keep displaying new content as the file grows
-F                          # Like -f, but reopen the file if it is renamed or moved
-n number, --lines=number   # Display the last number lines
-q, --quiet, --silent       # Omit filenames when displaying multiple files
-v, --verbose               # Show filenames when displaying multiple files
```

**Examples:**

```bash
tail file.txt                 # Display the last 10 lines of file.txt
tail -n 20 file.txt           # Display the last 20 lines of file.txt
tail -c 50 file.txt           # Display the last 50 bytes of file.txt
tail -f /var/log/syslog       # Show new content in /var/log/syslog in real time
tail -F /var/log/messages     # Show new content in /var/log/messages, reopening it if renamed or moved
tail -q file1.txt file2.txt   # Display the last 10 lines of both files without filenames
tail -v file1.txt file2.txt   # Display the last 10 lines of both files with filenames

```


<br/>


## **grep** {#grep}

Search for text in files.

**Syntax:**

```bash
grep [options] PATTERN [file...]
```

**Options:**

```bash
-E, --extended-regexp     # Use extended regular expressions
-F, --fixed-strings       # Treat the pattern as fixed strings rather than a regular expression
-G, --basic-regexp        # Use basic regular expressions (the default)
-c, --count               # Display only the number of matching lines
-i, --ignore-case         # Ignore case
-v, --invert-match        # Display only nonmatching lines
-w, --word-regexp         # Require whole-word matches
-x, --line-regexp         # Require whole-line matches
-n, --line-number         # Show line numbers for matching lines
-r, --recursive           # Search directory contents recursively
-l, --files-with-matches  # Display only names of files containing matches
-L, --files-without-match # Display only names of files without matches
-m, --max-count=NUM       # Stop after NUM matches
-o, --only-matching       # Display only the matching portion
-q, --quiet, --silent     # Quiet mode; produce no output
-A NUM, --after-context=NUM  # Display NUM lines after each match
-B NUM, --before-context=NUM # Display NUM lines before each match
-C NUM, --context=NUM        # Display NUM lines before and after each match
```

**Examples:**

```bash
grep "pattern" file.txt                   # Find lines containing "pattern" in file.txt
grep -i "pattern" file.txt                # Find lines containing "pattern" in file.txt, ignoring case
grep -v "pattern" file.txt                # Find lines not containing "pattern" in file.txt
grep -r "pattern" /path/to/directory      # Search the directory recursively for files containing "pattern"
grep -n "pattern" file.txt                # Find lines containing "pattern" in file.txt and show line numbers
grep -l "pattern" /path/to/directory/*    # List names of files in the directory that contain "pattern"
grep -c "pattern" file.txt                # Count lines containing "pattern" in file.txt
grep -A 3 "pattern" file.txt              # Show matching lines in file.txt and the next 3 lines
grep -B 2 "pattern" file.txt              # Show matching lines in file.txt and the previous 2 lines
grep -C 2 "pattern" file.txt              # Show matching lines in file.txt and 2 lines on either side
grep -o "pattern" file.txt                # Display only the matching portion in file.txt
```


<br/>


## **sed** {#sed}

A stream editor for text substitution and manipulation.

**Syntax:**

```bash
sed [options] 'command' [file...]
sed [options] -f scriptfile [file...]
```

**Options:**

```bash
-e<script> or --expression=<script>  # Process the input text file with the specified script
-f<script_file> or --file=<script_file>  # Process the input text file using commands from the specified script file
-h or --help  # Show help
-n or --quiet or --silent  # Display only results produced by the script
-V or --version  # Show version information
```

**Commands:**

```bash
a\  # Insert text below the current line
i\  # Insert text above the current line
c\  # Replace selected lines with new text
d  # Delete selected lines
D  # Delete the first line of the pattern space
s  # Replace specified characters
h  # Copy the pattern space into the hold space
H  # Append the pattern space to the hold space
g  # Replace the pattern space with the hold space
G  # Append the hold space to the pattern space
l  # Print the pattern space with nonprinting characters escaped
n  # Read the next input line and process it with the next command rather than the first
N  # Append the next input line to the pattern space with a newline between them, updating the current line number
p  # Print the pattern space
P  # Print the first line of the pattern space
q  # Quit sed
b lable  # Branch to a label, or to the end of the script if no branch target exists
r file  # Read lines from file
t label  # Conditional branch: a satisfied condition since the last line or T/t command branches to a label or the end of the script
T label  # Error branch: an error since the last line or T/t command branches to a label or the end of the script
w file  # Write and append the pattern space to file
W file  # Write and append the first line of the pattern space to file
!  # Apply the following command to all unselected lines
=  # Print the current line number
# # A comment continues until the next newline
```

**Substitution flags:**

```bash
g  # Replace all occurrences within the line
p  # Print the line
w  # Write the line to a file
x  # Exchange the pattern space and hold space
y  # Translate one character into another; does not use regular expressions
\1  # Subexpression match marker
&  # Matched-string marker
```

**Metacharacters:**

```bash
^  # Match the start of a line; /^sed/ matches lines starting with sed
$  # Match the end of a line; /sed$/ matches lines ending with sed
.  # Match any character except a newline; /s.d/ matches s, any character, then d
*  # Match 0 or more characters; /*sed/ matches one or more spaces followed immediately by sed
[]  # Match a character in the specified set; /[ss]ed/ matches sed and Sed
[^]  # Match a character outside the set; /[^A-RT-Z]ed/ matches a letter outside A-R and T-Z followed by ed
\(..\)  # Capture a substring; s/\(love\)able/\1rs replaces loveable with lovers
&  # Save the matched text for replacement; s/love/**&**/ changes love to **love**
\<  # Match the beginning of a word; /\<love/ matches words starting with love
\>  # Match the end of a word; /love\>/ matches words ending with love
x\{m\}  # Repeat x exactly m times; /0\{5\}/ matches five zeros
x\{m,\}  # Repeat x at least m times; /0\{5,\}/ matches at least five zeros
x\{m,n\}  # Repeat x between m and n times; /0\{5,10\}/ matches five to ten zeros
```

**Examples:**

```bash
sed 's/old/new/g' file.txt       # Replace "old" with "new" in file.txt
sed -i 's/old/new/g' file.txt    # Replace "old" with "new" directly in file.txt
sed -n '5,10p' file.txt          # Display lines 5 through 10 of file.txt
```


<br/>


## **awk** {#awk}

A pattern-matching and text-processing language for scanning and processing data in files.

**Syntax:**

```bash
awk [options] 'script' var=value file(s)
awk [options] -f scriptfile var=value file(s)
```

**Options:**

```bash
-F fs  # Specify the input separator; fs can be a string or regular expression, such as -F:
-v var=value  # Assign a user-defined variable to pass an external value to awk
-f scriptfile  # Read awk commands from a script file
-m[fr] val  # Set internal limits for val: -mf limits allocated blocks, and -mr limits the number of records
```

**Commands:**

```bash
BEGIN { commands }  # Commands to run before reading input files
pattern { commands }  # Test the pattern on each input line and run the commands on matching lines
END { commands }  # Commands to run after all input has been read
```

**awk built-in (predefined) variables:**

```bash
$n  # The nth field of the current record; $1 is the first field
$0  # The entire current line
ARGC  # Number of command-line arguments
ARGIND  # Position of the current file on the command line, starting at 0
ARGV  # Array of command-line arguments
CONVFMT  # Number conversion format (default: %.6g)
ENVIRON  # Associative array of environment variables
ERRNO  # Description of the last system error
FIELDWIDTHS  # Space-separated list of field widths
FILENAME  # Name of the current input file
FNR  # Number of records in the current file
FS  # Field separator (any whitespace by default)
IGNORECASE  # Case-insensitive matching
NF  # Number of fields in the current record
NR  # Number of records read
OFMT  # Number output format (default: %.6g)
OFS  # Output field separator (a space by default)
ORS  # Output record separator (a newline by default)
RS  # Record separator (a newline by default)
RSTART  # First position of the string matched by match
RLENGTH  # Length of the string matched by match
SUBSEP  # Array subscript separator (default: 34)
```

**awk operators:**

```bash
# Arithmetic operators
+ - * / %  # Addition, subtraction, multiplication, division, and remainder
^ **  # Exponentiation
++ --  # Increment and decrement

# Assignment operators
= += -= *= /= %= ^= **=  # Assignment and compound assignment

# Logical operators
||  # Logical OR
&&  # Logical AND
!  # Logical NOT

# Regular expression operators
~  # Matches a regular expression
~!  # Does not match a regular expression

# Relational operators
< <= > >= != ==  # Less than, less than or equal, greater than, greater than or equal, not equal, equal

# Other operators
$  # Field reference
space  # String concatenation
?:  # C-style conditional expression
in  # Check whether a key exists in an array
```

**awk built-in functions:**

```bash
# Arithmetic functions
sin(x)  # Return the sine of x
cos(x)  # Return the cosine of x
sqrt(x)  # Return the square root of x
exp(x)  # Return x raised to a power
log(x)  # Return the natural logarithm of x
int(x)  # Return the integer part of x
rand()  # Return a random number between 0 and 1
srand([expr])  # Set the random seed and return the previous seed

# String functions
length([string])  # Return the length of a string
substr(string, m, [n])  # Return a substring
index(string, search)  # Return a substring's position in a string
split(string, array, [fs])  # Split a string by a separator and store the parts in an array
match(string, ere)  # Return the position of a regular expression match
sub(ere, replacement, [string])  # Replace the first matching substring
gsub(ere, replacement, [string])  # Replace all matching substrings
tolower(string)  # Convert a string to lowercase
toupper(string)  # Convert a string to uppercase
sprintf(format, expressions)  # Format a string

# General functions
close(expression)  # Close a file or pipe
system(command)  # Execute a system command and return its status
getline [var]  # Read an input line and assign it to a variable
```

**awk control-flow statements:**

```bash
# Conditional statements
if (condition) { statements } else { statements }

# Loops
while (condition) { statements }
for (initialization; condition; increment) { statements }
do { statements } while (condition)

# Loop-control statements
break
continue

# Other control-flow statements
next  # Read the next line
exit  # Exit the awk program
```

**Working with arrays:**

```bash
# Define an array
array[index] = value

# Read array values
for (index in array) { print array[index] }

# Delete an array element
delete array[index]

# Use a two-dimensional array
array[i, j] = value

# Check whether a key exists in an array
if (key in array) { statements }
```

**Examples:**

```bash
# Count the lines in a file
awk 'END { print NR }' filename

# Sum the first column
awk '{ sum += $1 } END { print sum }' filename

# Pass an external variable to awk
VAR=100
echo | awk -v var=$VAR '{ print var }'

# Display lines that match a pattern
awk '/pattern/ { print $0 }' filename

# Print the first and third columns
awk '{ print $1, $3 }' filename\
```


<br/>


## **Reference** {#reference}

- [**Niaoge's Linux Command Reference**](https://man.niaoge.com/)
- [**Linux Command Reference (Manual)**](https://www.linuxcool.com/)
- [**Linux Command**](https://github.com/jaywcjlove/linux-command)
- [**Linux Command Reference**](https://www.runoob.com/linux/linux-command-manual.html)
