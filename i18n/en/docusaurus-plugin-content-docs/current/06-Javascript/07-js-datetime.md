---
title: "Dates and Times in JavaScript: Key Concepts and Examples"
sidebar_label: "Dates and Times"
description: "Notes on JavaScript dates and times, including ISO 8601 and RFC 2822, four ways to create Date objects, formatting, time zones, and practical date calculations."
last_update:
  date: 2024-09-08
keywords:
  - Javascript
  - Date
  - ISO 8601
  - RFC 2822
  - UTC
  - Unix
tags:
  - Javascript
---

> **A bit of background:**
> I hadn't worked on many date-related features, so my understanding of JavaScript time handling was always a bit patchy. I knew there was a built-in `Date` object, but usually only looked for a suitable method or package when a requirement came up. These notes are my attempt to put the key concepts in one place.

## **Representing Time and Standard Formats** {#時間的表示方法與標準格式}

Applications often store dates and times as strings. With so many possible formats, the frontend and backend can misinterpret each other's data unless they agree on a representation first. For example, the backend might send "2024/01/01" while the frontend expects "01.01.2024".

Agree on a format up front and you save a lot of back-and-forth. In JavaScript, that usually brings up **ISO 8601**, **RFC 2822**, **UTC**, and **Unix timestamps**.

### **ISO 8601** {#iso-8601-格式}

**ISO 8601** is the date and time representation standard from the [International Organization for Standardization](https://zh.wikipedia.org/wiki/%E5%9C%8B%E9%9A%9B%E6%A8%99%E6%BA%96%E5%8C%96%E7%B5%84%E7%B9%94). Its basic principles are:

- Units go from largest to smallest: year, month, day, hour, minute, second.
- Each field has a fixed width, padded with leading zeros when necessary.
- Less precise representations can omit units from the right.

The ECMAScript standard uses this ISO 8601 date-time structure:

```tsx
YYYY-MM-DDTHH:mm:ss.sssZ
```

- YMD stands for year, month, and day. Hms stands for hours, minutes, and seconds.
- `T` separates the date from the time.
- `Z` means UTC. A numeric offset instead uses `+` or `-` followed by `HH:mm`.

Examples of ISO 8601 date-time strings:

```tsx
2024-09-05  // Date only
14:48:00  // Time only
2024-09-05T14:48  // The time portion needs at least hours and minutes
2024-09-05T14:48:00.000Z
2024-09-05T14:48:00.000+08:00
```

### **RFC 2822** {#rfc-2822-格式}

**RFC 2822** is most common in email systems. Its plain-text format looks closer to everyday date notation and is intended to be easy to read, while ISO 8601 also allows fractional seconds.

RFC 2822 allows several date-time variations. A common complete form is:

```tsx
ddd, DD MMM YYYY HH:mm:ss ±HHmm
```

- `ddd`: abbreviated weekday, such as Mon or Tue.
- `DD`: a two-digit day, padded with a leading zero if necessary.
- `MMM`: abbreviated English month, such as Jan or Feb.
- `YYYY`: four-digit year.
- `HH:mm:ss`: time in the 24-hour clock.
- `±HHmm`: the offset from UTC. For example, `+0800` means UTC+8, and `-0500` means UTC−5 (for example, Eastern Standard Time).

Date-only formats you might encounter separately include:

- `MMM DD, YYYY`
- `DD MMM, YYYY`

The first two strings use the **RFC 2822** date-time format. The last two show common date-only styles:

```tsx
Thu, 05 Sep 2024 14:48:00 +0800  // UTC+8
Fri, 06 Sep 2024 03:00:00 -0500  // US Eastern time
Jan 1, 2024                      // A date-only format
1 Jan, 2024                      // Another date-only format
```

### **UTC: Coordinated Universal Time** {#utc-世界標準時間}

[UTC (Coordinated Universal Time)](https://zh.wikipedia.org/zh-tw/%E5%8D%8F%E8%B0%83%E4%B8%96%E7%95%8C%E6%97%B6) is the world's most widely used time standard. Like GMT (Greenwich Mean Time), it is unaffected by location or adjustments such as daylight saving time, providing a stable, shared reference.

JavaScript's `Date` object stores and handles time internally in UTC to keep instants consistent across time zones. Methods such as `getUTCFullYear()`, `getUTCHours()`, and `toUTCString()` read or format UTC values.

An example UTC representation:

```tsx
Thu, 05 Sep 2024 14:48:00 GMT
```

### **Unix Timestamps** {#unix-時間戳記}

A **Unix timestamp** counts seconds, or milliseconds, since January 1, 1970 at 00:00:00 UTC. It is common in backend databases and system-level applications because it gives us a simple representation independent of time zones. It also makes calculations, comparisons, and sorting straightforward.

In JavaScript, `Date.now()` returns the current Unix timestamp in milliseconds:

```tsx
let timestamp = Date.now();  // Current timestamp in milliseconds
console.log(timestamp);      // A value such as 1693937280000
```

## **Creating and Using Date Objects** {#date-物件的建立與使用}

### **How Do You Create a Date Object?** {#如何建立-date-物件}

`Date` is JavaScript's core tool for working with dates and times. Its constructor accepts four forms of input:

```tsx
new Date();
new Date(value);
new Date(dateString);
new Date(year, month[, day[, hour[, minutes[, seconds[, milliseconds]]]]]);
```

1. **new Date()**
    
    With no arguments, `new Date()` captures the current instant to millisecond precision. It displays in the system’s local time zone. In the sample output, 台北標準時間 means "Taipei Standard Time".
    
    ```tsx
    let now = new Date();
    console.log(now);  
    // Fri Sep 06 2024 10:35:44 GMT+0800 (台北標準時間)
    ```
    
2. **new Date(value)**
    
    `Date` accepts a single numeric `value` representing a **Unix timestamp in milliseconds**:
    
    ```tsx
    let timestamp = 1693937280000;
    let date = new Date(timestamp);
    console.log(date);  
    // Wed Sep 06 2023 02:08:00 GMT+0800 (台北標準時間)
    ```
    
3. **new Date(dateString)**
    
    A parseable date string can also create a `Date`. Common formats include ISO 8601 and RFC 2822. JavaScript parses a valid string into the corresponding date and time.
    
    ```tsx
    let date1 = new Date('2024-09-05T14:48:00.000Z');  // ISO 8601
    console.log(date1);  
    // Thu Sep 05 2024 22:48:00 GMT+0800 (台北標準時間)
    
    let date2 = new Date('Thu, 05 Sep 2024 14:48:00 +0800');  // RFC 2822
    console.log(date2);  
    // Thu Sep 05 2024 14:48:00 GMT+0800 (台北標準時間)
    ```
    
    > Use a standard format; otherwise parsing may fail or return `Invalid Date`.
    > 
4. **new Date(year, month[, day[, hour[, minutes[, seconds[, milliseconds]]]]])**
    
    This form specifies the year, month, day, and time directly:
    
    ```tsx
    let date = new Date(2024, 8, 5, 14, 48, 0, 0);  
    // September is month = 8 because months are zero-based
    console.log(date);  
    // Thu Sep 05 2024 14:48:00 GMT+0800 (台北標準時間)
    ```
    
    > **Months start at 0**: January is 0, February is 1, and so on. This is a common JavaScript pitfall worth watching for.
    > 

### **Formatting Dates and Times** {#如何透過-date-物件轉換特定的時間格式}

Converting a date to a formatted string is a common task. `Date` provides the following methods. The Chinese locale outputs below retain 上午, meaning "AM", to show what `zh-TW` actually produces:

```tsx
let date = new Date();

// Local date-time string
console.log(date.toString());  // Fri Sep 06 2024 11:35:17 GMT+0800

// Date only
console.log(date.toDateString());  // Fri Sep 06 2024

// Time only
console.log(date.toTimeString());  // 11:35:17 GMT+0800

// UTC date-time string
console.log(date.toUTCString());  // Fri, 06 Sep 2024 03:35:17 GMT

// Same output as toUTCString(); converts the date to GMT format.
// Considered obsolete and not recommended for modern applications.
console.log(date.toGMTString());  // Fri, 06 Sep 2024 03:35:17 GMT

// ISO 8601 UTC string
console.log(date.toISOString());  // 2024-09-06T03:35:17.631Z

// Format by language and region
console.log(date.toLocaleString());  // 2024/9/6 上午11:35:17 (depends on system settings)
console.log(date.toLocaleString('en-US'));  // 9/6/2024, 11:35:17 AM
console.log(date.toLocaleString('zh-TW'));  // 2024/9/6 上午11:35:17

// Date portion only
console.log(date.toLocaleDateString());  // 2024/9/6 (depends on system settings)
console.log(date.toLocaleDateString('en-US'));  // 9/6/2024
console.log(date.toLocaleDateString('zh-TW'));  // 2024/9/6

// Time portion only
console.log(date.toLocaleTimeString());  // 上午11:35:17 (depends on system settings)
console.log(date.toLocaleTimeString('en-US'));  // 11:35:17 AM
console.log(date.toLocaleTimeString('zh-TW'));  // 上午11:35:17
```

### **Getting Individual Date and Time Fields** {#如何取得時間細節}

Use these methods to extract specific parts of a date:

```tsx
let date = new Date();

// Get the year, month, and day
console.log(date.getFullYear());  // 2024
console.log(date.getMonth());     // 8 (September); months are zero-based: 0 = January, 1 = February, and so on
console.log(date.getDate());      // 5

// Get the weekday (0 = Sunday)
console.log(date.getDay());       // 4 (Thursday)

// Get hours, minutes, seconds, and milliseconds
console.log(date.getHours());        // 14
console.log(date.getMinutes());      // 48
console.log(date.getSeconds());      // 30
console.log(date.getMilliseconds()); // 123

// Get the Unix timestamp in milliseconds
console.log(date.getTime());  // 1693937280000

```

### **Modifying a Date Object** {#如何修改-date-物件}

You can change the date and time a `Date` object represents after creating it. Here are the setters I reach for most often:

```tsx
let date = new Date();

// Change the year, optionally also the month and day
date.setFullYear(2025, 7, 10);  // Set to August 10, 2025

// Change the month, optionally also the day (0 = January)
date.setMonth(0, 15);  // Set to January 15

// Change the day; out-of-range values roll over automatically
date.setDate(35);  // Rolls over into the following month

// Change hours, optionally also minutes, seconds, and milliseconds
date.setHours(10, 30, 45);  // Set to 10:30:45

// Change minutes, optionally also seconds and milliseconds
date.setMinutes(20, 50);  // Set to 20 minutes, 50 seconds

// Change seconds, optionally also milliseconds
date.setSeconds(45, 500);  // Set to 45 seconds, 500 milliseconds

// Change milliseconds
date.setMilliseconds(250);  // Set to 250 milliseconds

console.log(date);
// Tue Feb 04 2025 10:20:45 GMT+0800 (台北標準時間)
```

## **Handling Time Zone Conversion** {#如何處理時區轉換}

Most `Date` operations use the local time zone. If an application needs to display another zone's time, we need to account for that. Date also provides methods for UTC values and for checking the local offset.

### **Local Time vs. UTC** {#本地時間-vs-utc-時間}

By default, `Date` returns fields in the system's local time zone. Methods such as `getUTCFullYear()` and `getUTCHours()` return their UTC equivalents.

```tsx
let date = new Date();

// Local time
console.log(date.getFullYear());     // 2024
console.log(date.getHours());        // 14

// UTC time
console.log(date.getUTCFullYear());  // 2024
console.log(date.getUTCHours());     // 6 (an 8-hour offset from local time)
```

### **Working with Time Zone Differences** {#處理時區差異}

JavaScript offers several ways to work with local time and UTC, including manually calculating conversions between zones.

**1. Check the offset with `getTimezoneOffset()`**

`getTimezoneOffset()` returns the difference between the local time zone and UTC in minutes. Use that offset for further time calculations.

Example:

```tsx
let date = new Date();
console.log(date.getTimezoneOffset());
// For UTC+8, output: -480 (local time is 8 hours ahead of UTC)
```

**2. Convert time zones manually**

For a hand calculation with fixed offsets, we can shift the timestamp so the local clock fields show the time in the target offset. The new `Date` represents a different instant, so treat it as a display-only calculation. The next example formats the original instant directly.

Example: convert UTC+8 to UTC+2.

```tsx
let date = new Date();
let utcTime = date.getTime() + (date.getTimezoneOffset() * 60000);  // Shift by the local offset for this calculation
let newDate = new Date(utcTime + 2 * 60 * 60000);  // Add the UTC+2 offset

console.log(date);  // Before conversion
// Tue Feb 04 2025 10:20:45 GMT+0800 (台北標準時間)

console.log(newDate);  // Shifted local clock fields for display
// Tue Feb 04 2025 04:20:45 GMT+0800 (台北標準時間)
```

**3. Format a specific time zone with `toLocaleString()`**

With the `timeZone` option, `toLocaleString()` can display another zone's time directly, without manual offset arithmetic.

Example: display the time in Athens, which is UTC+2 on the February date below.

```tsx
let date = new Date();
console.log(date.toLocaleString('en-US'));  // Local time display
// 2/4/2025, 10:20:45 AM

console.log(date.toLocaleString('en-US', { timeZone: 'Europe/Athens' }));  // Athens time after conversion
// 2/4/2025, 4:20:45 AM
```

## **Practical Date and Time Calculations** {#時間操作與運算的實務案例}

Real applications need precise calculations and must handle irregularities such as different month lengths and leap years. The following examples apply JavaScript's date and time operations to those tasks.

### **Calculating an Event's Duration** {#計算時間差活動的持續時間計算}

To find the duration between an event's start and end, get both timestamps with `getTime()`, subtract them, and convert the milliseconds to days, hours, and minutes.

```tsx
let startDate = new Date('2024-09-01T09:00:00');
let endDate = new Date('2024-09-05T17:30:00');

// Calculate the difference in milliseconds
let timeDiff = endDate.getTime() - startDate.getTime();

// Convert to days, hours, and minutes
let days = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
let hours = Math.floor((timeDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
let minutes = Math.floor((timeDiff % (1000 * 60 * 60)) / (1000 * 60));

console.log(`Total event duration: ${days} days ${hours} hours ${minutes} minutes`);
// Output: Total event duration: 4 days 8 hours 30 minutes
```

### **A Readable Time Difference: Countdowns** {#人類可讀的時間差顯示倒數計時}

Countdowns and remaining-time displays often use a format such as "X days X hours X minutes".

```tsx
let eventTime = new Date('2024-12-31T23:59:59');
let now = new Date();

let timeUntilEvent = eventTime.getTime() - now.getTime();

let daysLeft = Math.floor(timeUntilEvent / (1000 * 60 * 60 * 24));
let hoursLeft = Math.floor((timeUntilEvent % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
let minutesLeft = Math.floor((timeUntilEvent % (1000 * 60 * 60)) / (1000 * 60));

console.log(`Countdown: ${daysLeft} days ${hoursLeft} hours ${minutesLeft} minutes`);
// Output: Countdown: X days X hours X minutes
```

### **Leap Years and Days in a Month** {#判斷閏年與判斷月份天數}

**Checking for a leap year**

A leap year occurs every four years, except a century year that is not divisible by 400. The conditions are:

1. The year is divisible by 4 but not by 100, or
2. The year is divisible by 400.

```tsx
function isLeapYear(year) {
  return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
}

console.log(isLeapYear(2024));  // true; 2024 is a leap year
console.log(isLeapYear(2023));  // false; 2023 is not a leap year
```

**Getting the number of days in a month**

Month lengths are fixed except February, which depends on whether the year is a leap year. We can return the number of days for a given month:

```tsx
function getDaysInMonth(year, month) {
	const monthIdx = month - 1;
  return new Date(year, monthIdx + 1, 0).getDate();  // Day 0 of next month is the last day of this month
}

console.log(getDaysInMonth(2024, 2));  // 29; February 2024 has 29 days (a leap year)
console.log(getDaysInMonth(2023, 2));  // 28; February 2023 has 28 days
console.log(getDaysInMonth(2024, 1));  // 31; January 2024 has 31 days
```

> Remember that `Date` month arguments are **zero-based**.
> 

## **Reference** {#reference}

- [**Dates and Times: Learning JavaScript from ES6 Onward**](https://eyesofkids.gitbooks.io/javascript-start-from-es6/content/part3/datetime.html)
- [**Dates and Times in JavaScript**](https://lala9990929.medium.com/js的日期與時間-d48b765df1f0)
- [**MDN Date - JavaScript**](https://developer.mozilla.org/zh-TW/docs/Web/JavaScript/Reference/Global_Objects/Date)
- [**Wiki - ISO 8601**](https://zh.wikipedia.org/wiki/ISO_8601)
