---
title: "Understanding Asynchronous Operations with Promises"
sidebar_label: "Promise"
description: "Work through the basics of JavaScript promises, how they fit with callbacks and async/await, and the mistakes to watch for when combining them."
last_update:
  date: 2023-03-19
keywords:
  - Javascript
  - Promise
  - async/await
tags:
  - Javascript
---

## **Introduction** {#前言}

Asynchronous work comes up all the time in web development, whether we're using **`setTimeout`**, **`XMLHttpRequest`**, or **Fetch**. `Promise` gives us a way to work with the result when it's ready.

### **Synchronous and Asynchronous Operations** {#同步與非同步}

Before promises, let's clarify **synchronous** and **asynchronous** operations.

JavaScript is **single-threaded**: it can execute only one task at a time. A long synchronous operation, such as a complex calculation or a huge loop, **blocks** execution until it finishes.

For an asynchronous operation, the code **doesn't wait for it to finish**. Execution continues, and the program is notified when the operation completes, usually through a callback that handles the result. Other work can continue in the meantime. Here's a simple example:

```js
console.log("start");

setTimeout(() => {
  console.log("middle");
}, 1000);

console.log("end");

// output:
// start
// end
// middle
```

It prints **start** and **end** first, then **middle** about a second later. Calling `setTimeout` registers a timer and lets the rest of the JavaScript run. After the delay, the runtime queues the callback. The event loop can run it once the current code has finished.

<br/>

## **A First Look at Promises** {#淺談-promise}

### **What Is a Promise?** {#什麼是-promise}

A `Promise` represents the result of an asynchronous operation. It starts **pending**. If the operation succeeds, the promise becomes **fulfilled** with a value. If it fails, the promise becomes **rejected** with a reason. We can attach handlers to read either result. A promise can stay pending if we never get a result at all.

Here's a simulation of **a frontend making asynchronous requests to a backend**:

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="promiseExample">
  <TabItem value="w/o promise" label="Without handling the asynchronous result">

```js
function fetchUser(userId) {
  // Simulate a request for user information
  setTimeout(() => {
    const user = { id: userId, name: "John" };
    return user;
  }, 2000);
}

function fetchUserOrders() {
  // Simulate a request for user order information
  setTimeout(() => {
    const orders = [
      { id: 1, product: "Book" },
      { id: 2, product: "Pen" },
    ];
    return orders;
  }, 2000);
}

function fetchUserData() {
  // Get user information, then use it to request order information
  const user = fetchUser(1);
  const orders = fetchUserOrders();

  // Return the user and order information
  return { user, orders };
}

console.log(fetchUserData());

// output: 
// { user: undefined, orders: undefined }
```

If the requests ran in sequence, we'd expect to see this after about four seconds.

```text
{
  user: { id: 1, name: 'John' },
  orders: [ { id: 1, product: 'Book' }, { id: 2, product: 'Pen' } ]
}
```

What we actually see is **\{ user: undefined, orders: undefined \}** right away. Both timers start almost together and run their callbacks about two seconds later. `return user` and `return orders` return from those callbacks. By then, `fetchUser` and `fetchUserOrders` have already returned `undefined`.

  </TabItem>
  <TabItem value="w/promise" label="Handling operations with promises">

```js
function fetchUser(userId) {
  return new Promise((resolve, reject) => {
    // Simulate a request for user information
    setTimeout(() => {
      const user = { id: userId, name: "John" };
      resolve(user);
    }, 2000);
  });
}

function fetchUserOrders() {
  return new Promise((resolve, reject) => {
    // Simulate a request for user order information
    setTimeout(() => {
      const orders = [
        { id: 1, product: "Book" },
        { id: 2, product: "Pen" },
      ];
      resolve(orders);
    }, 2000);
  });
}

function fetchUserData() {
  return new Promise((resolve, reject) => {
    // Request user information
    fetchUser(1).then((user) => {
      fetchUserOrders().then((orders) => {
        // Return the user and order information
        resolve({ user, orders });
      });
    });
  });
}

// Use fetchUserData to retrieve user and order information
fetchUserData().then((data) => {
  const userData = data;
  console.log(userData);
});

// output:
// {
//   user: { id: 1, name: 'John' },
//   orders: [ { id: 1, product: 'Book' }, { id: 2, product: 'Pen' } ]
// }
```  

This prints the correct information after four seconds as expected. We put the action that must wait for the asynchronous work, `console.log`, inside `Promise.then()`. It runs once the promise becomes **fulfilled**.

  </TabItem>
</Tabs>

<br/>

## **Promise Basics** {#promise-的基本用法}

### **Creating a Promise** {#創建-promise-物件}

Use `new Promise()` with a callback called an *executor*. JavaScript passes the executor two functions, `resolve` and `reject`, for reporting the outcome.

### **resolve, reject, then, and catch** {#resolve-reject-與-then-catch-關鍵字}

Call `resolve(value)` to provide a result. If `value` is another promise, the outer promise follows its outcome, so it may stay pending for a while or end up rejected. `reject(reason)` puts the promise in the rejected state with the given reason.

After creating a promise, use `then` and `catch` to handle fulfillment and rejection. These handlers generally perform **work that can continue only after the asynchronous operation finishes**.

- The callback you pass to `then` receives the fulfillment value.
- The callback you pass to `catch` receives the rejection reason.

### **A Promise Example** {#promise-實例}

```js
const operationSucceeded = true; // Set to false to try the rejection path
const myPromise = new Promise((resolve, reject) => {
  setTimeout(() => {
    if (operationSucceeded) {
      resolve('success');
    } else {
      reject(new Error('Operation failed'));
    }
  }, 100);
});

myPromise
  .then(result => {
    console.log(result); // 'success'
  })
  .catch(error => {
    console.error(error); // Error: Operation failed
  });
```

Promises make asynchronous code easier to read. A promise settles only once, and you can attach several handlers or `await` it more than once to get that same result. To run the operation again, call the function that starts it again.

<br/>

## **How Promises, Callbacks, and Async/Await Relate** {#promise-callback-asyncawait-之間的關係}

### **Callbacks Versus Promises** {#callback-與-promise-的區別}

Both handle asynchronous work, but there are important differences. A callback is a function passed to an asynchronous function to run when the operation completes:

```js
function fetchData(callback) {
  setTimeout(() => {
    const data = "fetch data";
    callback(data);
  }, 1000);
}

fetchData((data) => {
  console.log(data);
});
```

Callbacks have drawbacks. Chaining several asynchronous operations can produce **callback hell**, with deeply nested functions that are hard to read and maintain. Callbacks also lack convenient promise methods such as Promise.all and Promise.race.

A promise wraps an asynchronous operation in an object, making it easier to manage. Compared with callbacks, promises improve readability and maintenance and provide methods such as **Promise.all** and **Promise.race**.

### **Async/Await and Promises** {#asyncawait-與-promise-的關聯}

Introduced in ES2017, `async/await` is syntactic sugar for promises, letting us **write asynchronous code in a synchronous style**.

- `async` turns a regular function into an **asynchronous function** that returns a **promise**.
- `await` waits for a promise's result: the value passed to its resolve function.

:::tip Comparing async/await with promises: async
**1. An async function corresponds to Promise.resolve() / Promise.reject():**  
When an `async` function returns a plain value, the promise from that call fulfills with the value. If the function returns another promise, the outer promise follows it. The caller can read the fulfillment value with `.then()`.

If the function throws, its promise rejects with the error, and the caller can handle it with `.catch()`. You can think of these outcomes as similar to `Promise.resolve()` and `Promise.reject()`.

```js
async function asyncFunc() {
  return 'Hello World';
}

asyncFunc()
  .then(result => console.log(result))  // logs 'Hello World'
  .catch(error => console.error(error)); 
```
:::

:::tip Comparing async/await with promises: await
**2. await is similar to .then():**  
`then` passes the resolved value to a callback for the next action. `await` retrieves that value directly, allowing an async function to read from top to bottom like synchronous code. For sequential asynchronous operations, it improves readability and avoids nesting.

`await` waits for and returns the promise's **resolved value**, much like **then()**.

```js
function fetchData() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve('Data fetched successfully!');
    }, 2000);
  });
}

async function processData() {
  try {
    const data = await fetchData();
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

processData();

// The same promise example using then()
fetchData().then((data) => {
  console.log(data);
}).catch((error) => {
  console.error(error);
});

```

If the promise rejects, `await` throws the rejection reason. You can handle it with `try/catch` as above or let it propagate to the caller.
:::

<br/>

## **More Advanced Promise Use** {#promise-的進階應用}

Sometimes we need the results of several promises, or only care about the first to finish. JavaScript provides three static methods for these cases: `Promise.all`, `Promise.race`, and `Promise.any`.

### **Promise.all** {#promiseall}

`Promise.all` takes an iterable, such as an array, and returns a promise. Once all the inputs fulfill, that promise fulfills with an array of their values in input order. If an input rejects, the returned promise rejects with that reason. Operations that have already started keep running.

```js
const promise1 = Promise.resolve(1);
const promise2 = Promise.resolve(2);
const promise3 = Promise.resolve(3);

Promise.all([promise1, promise2, promise3])
  .then(results => {
    console.log(results); // [1, 2, 3]
  })
  .catch(error => {
    console.error(error);
  });

```

### **Promise.race** {#promiserace}

`Promise.race` returns a promise that follows the first input to settle. It fulfills with that input's value or rejects with its reason. Operations that have already started keep running.

```js
const promise1 = new Promise(resolve => setTimeout(resolve, 1000, 'foo'));
const promise2 = new Promise(resolve => setTimeout(resolve, 2000, 'bar'));

Promise.race([promise1, promise2])
  .then(result => {
    console.log(result); // 'foo'
  })
  .catch(error => {
    console.error(error);
  });
```

### **Promise.any** {#promiseany}

Added in ES2021, `Promise.any` returns a promise that fulfills with the first successful input's value. If every input rejects, it rejects with an **`AggregateError`** containing their rejection reasons.

```js
const promise1 = new Promise((resolve, reject) => setTimeout(reject, 1000, 'error1'));
const promise2 = new Promise((resolve, reject) => setTimeout(resolve, 2000, 'foo'));
const promise3 = new Promise((resolve, reject) => setTimeout(reject, 1500, 'error3'));

Promise.any([promise1, promise2, promise3])
  .then(result => {
    console.log(result); // 'foo'
  })
  .catch(error => {
    console.error(error); // AggregateError: All promises were rejected
  });
```

<br/>

## **Things to Watch For with Promises** {#使用-promise-需注意的事項}

### **Avoid Promise Hell** {#避免-promise-hell}

Multiple promises can still lead to deeply nested `then` handlers, or **promise hell**, making the code hard to maintain. `async/await` can make it shorter and easier to read.

```js
function getData() {
  return fetch('/data')
    .then(response => response.json())
    .then(data => {
      return fetch(`/details/${data.id}`)
        .then(response => response.json())
        .then(details => {
          return fetch(`/user/${details.userId}`)
            .then(response => response.json())
            .then(user => {
              return { data, details, user };
            });
        });
    });
}

// Rewritten with async/await
async function getDataWithAwait() {
  const response = await fetch('/data');
  const data = await response.json();
  
  const detailsResponse = await fetch(`/details/${data.id}`);
  const details = await detailsResponse.json();
  
  const userResponse = await fetch(`/user/${details.userId}`);
  const user = await userResponse.json();
  
  return { data, details, user };
}
```

### **Handle Errors Correctly** {#正確地處理錯誤}

Errors can occur during a promise's execution. Handle them in `then` or catch them with `catch`; otherwise, they can stop the program or lead to unclear failures.

```js
fetch('/data')
  .then(response => {
    if (response.status !== 200) {
      throw new Error('Fetch failed');
    }
    return response.json();
  })
  .then(data => {
    // handle data
  })
  .catch(error => {
    console.error(error);
  });

```

### **Use Promise.resolve and Promise.reject** {#使用-promiseresolve-和-promisereject}

These static methods create promises that are **already resolved or rejected**. They make code clearer and let us return such promises directly.

```js
// Rewritten with Promise.reject
function getData(id) {
  return id ? fetch(`/data/${id}`)
    .then(response => {
      if (response.status !== 200) {
        throw new Error('Fetch failed');
      }
      return response.json();
    })
    .then(data => {
      return { id, data };
    })
    : Promise.reject(new Error('Invalid ID'));
}
```

### **Avoid Race Conditions** {#避免競態條件race-condition}

When promises compete for a shared resource, such as updating the same variable, a **race condition** can produce unpredictable results.

For example:

```js
let count = 0;

function increment() {
  const current = count;
  return new Promise(resolve => {
    setTimeout(() => {
      count = current + 1;
      resolve(count);
    }, Math.random() * 1000);
  });
}

Promise.all([increment(), increment(), increment()])
  .then(results => console.log(results, count)) // [1, 1, 1] 1
  .catch(error => console.error(error));

```

All three calls read the same `count` before any timer callback runs, so they each read `0`. When the callbacks run, each writes back `1`, and the counter only goes up once. The race comes from **the asynchronous gap between reading and writing**.

Here are two approaches:

1. **Avoid shared state.** Don't use shared variables or resources inside promises. Pass resources to each promise instead so each has its own. Here, the initial count goes to the first promise, and each promise returns a new count for the next. No shared state means no race condition.

```js
function increment(count) {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve(count + 1);
    }, Math.random() * 1000);
  });
}

Promise.resolve(0)
  .then(count => increment(count))
  .then(count => increment(count))
  .then(count => increment(count))
  .then(results => console.log(results))
  .catch(error => console.error(error));
```

2. **Use async/await to sequence the work.** Inside an async **run** function, create count, call increment one at a time with await, and add each result. This keeps the operations sequential and avoids the race.

```js
function increment() {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve(1);
    }, Math.random() * 1000);
  });
}

async function run() {
  let count = 0;
  count += await increment();
  count += await increment();
  count += await increment();
  console.log(count);
}

run().catch(error => console.error(error));

```

<br/>

## **Reference** {#reference}

- [ECMAScript: Promise Objects](https://tc39.es/ecma262/multipage/control-abstraction-objects.html#sec-promise-objects)
- **[A Complete Introduction to JavaScript Promises](https://www.casper.tw/development/2020/02/16/all-new-promise/) (Casper's Blog)**
- **[What Is a JavaScript Promise, and Why Should You Understand It?](https://israynotarray.com/javascript/20211128/2950137358/#ES7-Async-x2F-Await) (Ray, Not Array)**
- **[JavaScript Promises Explained Simply](https://ithelp.ithome.com.tw/articles/10230214)**
- **[Promise Objects](https://es6.ruanyifeng.com/#docs/promise) (ECMAScript 6 Tutorial)**
- **[The Async Await Episode I Promised](https://www.youtube.com/watch?v=vn3tm0quoqE&ab_channel=Fireship)**
