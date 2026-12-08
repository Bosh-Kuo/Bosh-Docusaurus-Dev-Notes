---
title: "Pause, Then Carry On: A Practical Guide to JavaScript Generators"
sidebar_label: "Generator"
description: "Explore how JavaScript generators pause and resume execution, from yield, yield*, and return to practical patterns for clearer synchronous and asynchronous flows."
last_update:
  date: 2024-12-28
keywords:
  [JavaScript, Generator, AsyncGenerator, yield, yield*, return, Iterator]
tags: [Javascript]
---

## **What Is a Generator?** {#什麼是-generator}

### **The Basic Idea** {#generator-的基本概念}

We do this all the time. Do a bit of work, pause, then pick up where you left off.

- **Filling out a questionnaire.** Answer a few questions, take a break, and come back once you know what you want to say next.
- **Cooking.** Prep the ingredients, put them in the pan, and let them cook before moving on.

In code, a **generator** gives us that pause-and-resume behavior. Declare a function with `*`, as in `function* myGenerator()`, and put `yield` where it should pause. We can then control its execution step by step.

:::tip function* and yield
- **`function*`** declares a generator function. Use `yield` inside it to pause and resume execution.
- **`yield`** means “pause this stage, hand out the current result, and wait to be called again.” Execution stops there until someone calls `next()`.
:::

Let's start with a simple counter generator:

```jsx
function* counter() {
  let count = 0;
  while (true) {
    yield count; // Pause and yield the current count
    count++;
  }
}

const c = counter();
console.log(c.next()); // { value: 0, done: false }
console.log(c.next()); // { value: 1, done: false }
console.log(c.next()); // { value: 2, done: false }
```

Each `c.next()` is like telling the counter, “Take another step and tell me the number.”

### **Why Use Generators?** {#為什麼需要-generator}

Pausing and resuming sounds useful, but where does it help? Here are some common cases:

1. **Sequential data production**  
   Suppose a program needs to produce a long series of numbers or records, like a production line handing each item to its consumer. A generator can yield them one at a time rather than generate everything before returning.
2. **Lazy computation**  
   For large datasets or expensive calculations, doing all the work up front can take too much time or memory. A generator computes the next step only when its result is needed.

   > Think of a restaurant kitchen. It sends out the appetizer as soon as it's ready, then brings out the next course when the table is ready for it. The kitchen has less to juggle at once.

3. **More readable code**  
   A staged process can become messy or need many flags without a generator. Each yield provides a natural pause point, making the steps and structure easier to follow.

<br/>

## **How Generators Work** {#generator-的運作原理}

### **Iterators and Generators** {#迭代器與生成器的關係}

Before we get into how generators work, let's take a quick look at **iterators**.

- An iterator is an object following the [**iteration protocols**](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols). It supplies data one item at a time until exhausted.
- In JavaScript, it implements `next()`, returning `{ value, done }`: the current value and whether iteration has reached the end.

Here's a manually implemented iterator for an array:

```jsx
function createIterator(array) {
  let index = 0;
  return {
    [Symbol.iterator]() {
      return this;
    },
    next() {
      if (index < array.length) {
        return { value: array[index++], done: false };
      } else {
        return { value: undefined, done: true };
      }
    },
  };
}

const myIterator = createIterator([1, 2, 3]);

console.log(myIterator.next()); // { value: 1, done: false }
console.log(myIterator.next()); // { value: 2, done: false }
console.log(myIterator.next()); // { value: 3, done: false }
console.log(myIterator.next()); // { value: undefined, done: true }
```

_Looks just like using the generator in the previous section, right?_ A generator function returns a generator object, which is itself an iterator.

Generators handle the tedious parts of that interface for us. With `function*` and `yield`, the resulting object already has `next()`. We get the same `{ value, done }` shape without having to implement `next()` ourselves.

```jsx
function* myGenerator() {
  yield "Hello";
  yield "World";
}

const genObj = myGenerator();

console.log(genObj.next()); // { value: 'Hello', done: false }
console.log(genObj.next()); // { value: 'World', done: false }
console.log(genObj.next()); // { value: undefined, done: true }
```

`genObj` is an iterator because it has a `next()` method that returns `{ value, done }`. It's also iterable because its `Symbol.iterator` method returns the generator itself, so you can use it with `for...of`.

:::note
For more about iterator requirements and usage, see [MDN: Iterator](https://developer.mozilla.org/zh-TW/docs/Web/JavaScript/Guide/Iterators_and_Generators#iterators).
:::

### **yield and return** {#yield-與-return}

These are the two most important generator keywords. Both can output a value, but their meanings and behavior differ.

**yield: one-way and two-way communication**

- **One way.** When a call to `next()` reaches `yield "Hello"`, it gives `"Hello"` back to the caller.
- **Both ways.** An argument to `next()`, as in `genObj.next("some data")`, becomes the value of the `yield` expression where the generator was paused. On the first call there's no suspended `yield`, so any argument is ignored.
- A two-way example:

  ```jsx
  function* twoWayGenerator() {
    const firstData = yield "Send me something";
    console.log("I received:", firstData);

    const secondData = yield "One more time?";
    console.log("I received:", secondData);
  }

  const gen = twoWayGenerator();

  console.log(gen.next()); // { value: 'Send me something', done: false }
  console.log(gen.next("Hi there")); // Pass a value here
  // Console output: I received: Hi there
  // => { value: 'One more time?', done: false }
  console.log(gen.next("Yes!"));
  // Console output: I received: Yes!
  // => { value: undefined, done: true }
  ```

---

**What return does in a generator**

1. **A final return value**
   - `return someValue` ends the generator immediately, returning `{ value: someValue, done: true }`.
   - Subsequent calls to `next()` still report `done: true` and produce no new values.
2. **How return differs from yield**
   - yield pauses the function with the possibility of resuming it.
   - return ends it for good: the generator is done with its work.
   - The final call returns `{ value, done: true }`, and no new output follows.
3. **Comparing yield and return**

   ```jsx
   function* checkYieldAndReturn() {
     yield "First yield value"; // Pause for the first time
     yield "Second yield value"; // Pause again
     return "Final return value"; // Finish and return
     // Code below this point never runs
     yield "This will never show";
   }

   const gen = checkYieldAndReturn();

   console.log(gen.next()); // { value: 'First yield value', done: false }
   console.log(gen.next()); // { value: 'Second yield value', done: false }
   console.log(gen.next()); // { value: 'Final return value', done: true }
   // Further calls produce no new results
   console.log(gen.next()); // { value: undefined, done: true }
   ```

   Reaching `return 'Final return value'` ends the generator.

:::tip A reminder
- Don't use return if you want to keep yielding more values.
- Use return when a condition should end the generator and supply a final value.
:::

<br/>

## **More Generator Techniques** {#generator-的進階應用與技巧}

### **`yield*`** {#yield}

Besides yield, there's another useful operator: **`yield*`**. It delegates value production to another generator or any iterable, like handing a stretch of driving to a second driver or passing a task to someone else.

**1. What is yield*?**

- **Delegation to another generator or iterable:**  
  Say `A` and `B` are generator functions and `A` wants to hand off part of the work to `B`. Use `yield* B()` inside `A` to pass along the values from `B()` one at a time.
- **Recursive structures, such as flattening a tree:**  
  To traverse a tree or deeply nested structure as a flat sequence, delegate to child nodes with yield*.

  A small example:

  ```jsx
  function* subGenerator() {
    yield "A";
    yield "B";
  }

  function* mainGenerator() {
    yield "Start";
    yield* subGenerator(); // Delegate to subGenerator
    yield "End";
  }

  for (const value of mainGenerator()) {
    console.log(value);
  }
  // Output:
  // Start
  // A
  // B
  // End
  ```

  `yield* subGenerator()` delegates to subGenerator. Once it finishes, mainGenerator resumes. This makes the structure flexible without manually writing each `yield 'A'` and `yield 'B'` in the main generator.

**2. Where yield* helps**

1. **Simplifying nested generators**
   - Without it, we might call another generator's next() manually, retrieve each value, and yield it again.
   - `yield*` does that forwarding automatically.
2. **Combining generators**
   - Chain `yield* gen1()`, `yield* gen2()`, and `yield* gen3()` without repeating the forwarding code.
   - For example, one iteration can combine a heading list, content list, and footnote list from separate generators by delegating to each in sequence.

### **Passing Values and Handling Errors** {#傳遞參數與錯誤處理}

We've seen that `next()` can send something back in, so a generator can receive values as well as produce them. Its `throw()` method lets the caller send an exception in the same direction.

1. **Passing values through yield**
   - Calling `next(someValue)` makes the resumed yield expression receive someValue.
   - For example:

     ```jsx
     function* twoWayGenerator() {
       const firstInput = yield "First output";
       console.log("Received:", firstInput);

       const secondInput = yield "Second output";
       console.log("Received again:", secondInput);
     }

     const gen = twoWayGenerator();
     console.log(gen.next()); // { value: 'First output', done: false }
     console.log(gen.next("Hello")); // "Received: Hello"
     // { value: 'Second output', done: false }
     console.log(gen.next("World")); // "Received again: World"
     // { value: undefined, done: true }
     ```

     I drew a sequence diagram to make the console output order easier to follow:

     ```mermaid
     sequenceDiagram
         participant Main as Main Program
         participant Generator as Generator Function (twoWayGenerator)

         Main->>Generator: Create twoWayGenerator() (const gen = twoWayGenerator())
         activate Generator
         Generator-->>Main: Generator object created

         Main->>Generator: gen.next()
         activate Generator
         Generator-->>Main: Log: { value: 'First output', done: false }
         deactivate Generator

         Main->>Generator: gen.next('Hello')
         activate Generator
         Generator->>Generator: Log in Generator 'Received: Hello'
         Generator-->>Main: Log: { value: 'Second output', done: false }
         deactivate Generator

         Main->>Generator: gen.next('World')
         activate Generator
         Generator->>Generator: Log in Generator 'Received again: World'
         Generator-->>Main: Log: { value: undefined, done: true }
         deactivate Generator

     ```

   - This supports more flexible interactions, such as two-way request/response communication.
2. **Handling errors with throw**
   - Calling `gen.throw(new Error("Error details"))` from outside throws into the generator function.
   - A try/catch inside can handle it:

     ```jsx
     function* errorHandlerGen() {
       try {
         yield "Start";
       } catch (err) {
         console.log("Caught error:", err.message);
       }
       yield "End";
     }

     const g = errorHandlerGen();
     console.log(g.next()); // { value: 'Start', done: false }
     console.log(g.throw(new Error("Oops")));
     // "Caught error: Oops"
     // => { value: 'End', done: false }
     console.log(g.next()); // { value: undefined, done: true }
     ```

     Here's another sequence diagram showing when the error is printed:

     ```mermaid
     sequenceDiagram
         participant Main as Main Program
         participant Generator as Generator Function (errorHandlerGen)

         Main->>Generator: Create errorHandlerGen() (const g = errorHandlerGen())
         activate Generator
         Generator-->>Main: Generator object created

         Main->>Generator: g.next()
         activate Generator
         Generator-->>Main: Log: { value: 'Start', done: false }
         deactivate Generator

         Main->>Generator: g.throw(new Error('Oops'))
         activate Generator
         Generator->>Generator: Catch error "Oops"
         Generator->>Generator: Log in Generator: 'Caught error: Oops'
         Generator-->>Main: Log: { value: 'End', done: false }
         deactivate Generator

         Main->>Generator: g.next()
         activate Generator
         Generator-->>Main: Log: { value: undefined, done: true }
         deactivate Generator
     ```

   - When a generator is paused at a `yield`, calling `throw()` from outside raises the exception at that point. If a surrounding `try...catch` handles it, the generator can keep going. An uncaught exception ends it.

### **AsyncGenerator** {#asyncgenerator}

Before going further into control flow and asynchronous work, let's look at **AsyncGenerator**.

Async generators arrived in ECMAScript 2018 (ES9). They let you use `await` inside the generator and consume the resulting stream with `for await...of`.

Here's a minimal example:

```tsx
// Wait one second before yielding each number
async function* asyncGen() {
  let i = 0;
  while (i < 3) {
    await new Promise((resolve) => setTimeout(resolve, 1000)); // Simulate asynchronous work
    yield i++;
  }
}

// Using for await...of
(async function () {
  for await (const num of asyncGen()) {
    console.log(num);
  }
  console.log("All done!");
})();
```

- **`async function*`** declares an asynchronous generator and permits await inside it.
- **`for await...of`** consumes asynchronous iteration results, receiving a value from each yield before continuing.
- **Timing**: await waits for promises directly inside the generator, giving the code a synchronous-looking structure while it runs asynchronously.

### **Asynchronous Control Flow with an Ordinary Generator** {#一般同步generator-的非同步控制流程}

Now let's use an **ordinary synchronous generator** to control asynchronous work. If you're thinking “Didn't we just introduce async generators? Why use a synchronous one?”, here's where the older approach comes in.

Before async/await, multiple asynchronous steps often meant deeply nested callbacks. If you aren't using async/await but want a clearer structure, a generator can provide step-by-step control.

Here's how nested callbacks can become a generator flow.

**The callback version: callback hell**

```jsx
function doStep1(data, callback) {
  setTimeout(() => {
    callback(null, data + " Step1 done.");
  }, 1000);
}

function doStep2(data, callback) {
  setTimeout(() => {
    callback(null, data + " Step2 done.");
  }, 1000);
}

// Run doStep1 -> doStep2 -> ... in sequence
doStep1("Start...", (err, result1) => {
  if (err) throw err;
  console.log(result1);
  doStep2(result1, (err, result2) => {
    if (err) throw err;
    console.log(result2);
    // Continue with further steps...
  });
});
```

---

**Controlling the flow with a generator**

Together with promises or similar wrappers, the same logic can read like synchronous code:

```jsx
function doStep1(data) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(data + " Step1 done.");
    }, 1000);
  });
}

function doStep2(data) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(data + " Step2 done.");
    }, 1000);
  });
}

function* flowController() {
  let result1 = yield doStep1("Start...");
  console.log(result1);

  let result2 = yield doStep2(result1);
  console.log(result2);

  // Continue with further steps...
}

// A runner automatically handles promises returned by yield
function run(genFunc) {
  const gen = genFunc();

  function nextStep(input) {
    let { value, done } = gen.next(input);
    if (done) return;
    if (value instanceof Promise) {
      value
        .then((res) => {
          nextStep(res);
        })
        .catch((err) => {
          gen.throw(err);
        });
    }
  }

  nextStep();
}

run(flowController);
```

Async/await later made this even simpler, but it shows how generators turn nested callbacks into sequential steps, improving readability and avoiding callback hell.

### **Ordinary Generators Versus AsyncGenerator for Asynchronous Flows** {#淺談與一般同步generator-與-asyncgenerator-實作非同步流程的差異}

The example uses a **regular generator** (`function*`) with promises. You may be thinking: **“Shouldn't asynchronous work use async function*?”**

Not necessarily. We're so used to async/await that seeing promises without it can feel unfamiliar. The **ordinary generator + promise + helper** pattern was popular before async/await, giving nested callbacks a more readable, synchronous-looking structure.

Why can a synchronous generator handle asynchronous control flow?

- **A generator yields values without dictating whether they're synchronous or asynchronous.**
  - It yields a value, pauses, and continues to the next yield when next() is called.
  - The value may be available immediately or be a promise that resolves later.
  - Its job is simply to yield that value and wait for the next call to `next()`.
- **An external helper, such as run, handles promises.**
  - When the generator yields a promise, the outside code takes over:
    1. Wait for fulfillment, then send the result back with `next(result)` to resume.
    2. On rejection, call `gen.throw(error)` so an internal try/catch can handle it.
  - Each asynchronous step finishes before the generator continues, much like sequential synchronous code.

AsyncGenerator allows await and for await...of directly, removing the need for a helper such as run and making the code easier to follow. It requires ES2018+ or Babel/TypeScript transpilation. Use it if your environment supports it; otherwise, ordinary generators with promises and a helper remain an option.

### **An Asynchronous Example** {#非同步操作的範例}

Let's put the two approaches side by side by fetching data from several APIs and processing the results in order.

> Scenario:  
> Three sources, API1, API2, and API3, each require a server request, a little processing, and console output. They have a logical order, so the next request must wait for the previous data.

**1. An ordinary generator + promises + a helper**

Start with the older approach: yield promises one step at a time, and write a runner to connect the asynchronous work.

**1.1 Mock the API request**

```jsx
function mockRequest(apiName) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Simulate receiving data from the server after one second
      if (Math.random() < 0.9) {
        // 90% chance of success
        resolve(`Fetched data from ${apiName}`);
      } else {
        // 10% chance of failure
        reject(new Error(`Failed to fetch ${apiName}`));
      }
    }, 1000);
  });
}
```

This simulates a network request with a chance of success or failure so we can test both paths.

**1.2 Implement the generator**

```jsx
function* fetchDataFlow() {
  try {
    const data1 = yield mockRequest("API1");
    console.log(data1);

    const data2 = yield mockRequest("API2");
    console.log(data2);

    const data3 = yield mockRequest("API3");
    console.log(data3);

    console.log("All data fetched successfully!");
    return "Done!";
  } catch (error) {
    console.error("Something went wrong:", error.message);
  }
}
```

- Each yield supplies a **promise** created by mockRequest for the caller to handle.
- If any step rejects, try/catch catches it for error handling or recovery.

**1.3 Write the runner**

```jsx
function run(genFunc) {
  const gen = genFunc();

  function handleNextStep(input) {
    const { value, done } = gen.next(input);
    if (done) return; // Stop if already finished (done: true)

    // If the yielded value is a promise, wait for it before advancing
    if (value instanceof Promise) {
      value.then((res) => handleNextStep(res)).catch((err) => gen.throw(err));
    }
  }

  handleNextStep(); // Start from the beginning
}
```

- When the `value` returned by `gen.next()` is a promise, `then()` waits for it and sends its result back to `gen.next(...)`.
- On rejection, `gen.throw(err)` sends the error into the generator's try/catch.

**1.4 Run the flow**

```jsx
run(fetchDataFlow);
```

This calls API1, API2, and API3 in order, advancing to the next yield after each success. A failure is caught and printed to the console.

> **Advantages:**
>
> - Easier to read than callbacks, with control over asynchronous work one line at a time.
>
> **Drawbacks:**
>
> - Requires an extra runner to handle promises.
> - More verbose than modern async/await.

---

**2. AsyncGenerator**

Now the newer approach: AsyncGenerator and for await...of. Introduced in ES2018 (ES9), it is more direct when the environment supports it.

**2.1 Mock the API request**

Reuse the same mockRequest:

```jsx
function mockRequest(apiName) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.9) {
        resolve(`Fetched data from ${apiName}`);
      } else {
        reject(new Error(`Failed to fetch ${apiName}`));
      }
    }, 1000);
  });
}
```

**2.2 Implement AsyncGenerator**

```jsx
async function* asyncFetchDataFlow() {
  // Store the API names in an array
  const apis = ["API1", "API2", "API3"];

  for (const apiName of apis) {
    // Await asynchronous work inside the generator
    const result = await mockRequest(apiName);
    yield result; // Yield the data from each step
  }
}
```

Asynchronous requests now read like synchronous logic without manually managing next() or throw().

**2.3 Run it with for await...of**

```jsx
(async function () {
  try {
    for await (const data of asyncFetchDataFlow()) {
      console.log(data);
    }
    console.log("All data fetched successfully! (AsyncGenerator)");
  } catch (err) {
    console.error("Something went wrong:", err.message);
  }
})();
```

- `for await...of` waits for the next iteration result. In this example the generator awaits the request, then yields the data to the loop.
- If any await rejects, try/catch catches it and ends the flow.
- No manual runner is needed to advance the generator.

> **Advantages:**
>
> - Modern syntax with direct await and no extra helper.
> - Clearer structure and more straightforward error handling.
>
> **Drawback, though hardly one at this point:**
>
> - Requires an ES2018-capable runtime/compiler or Babel/TypeScript transpilation.

<br/>

## **Practical Examples** {#實戰案例}

### **Example 1: A Custom Data Generator** {#案例一自定義的數據生成器}

Start with a lightweight **synchronous** generator for the **Fibonacci sequence**:

> **A Fibonacci refresher**
>
> - The first two terms are 0 and 1. Some definitions start with 1 and 1; adjust as needed.
> - Each subsequent term is the sum of the previous two:
>   $$
>   F(0)=0, F(1)=1, F(n)=F(n−1)+F(n−2) (n \ge 2)
>   $$

For example:

```jsx
function* fibonacciGenLimit(n = 10) {
  let [prev, curr] = [0, 1];
  for (let i = 0; i < n; i++) {
    yield prev;
    [prev, curr] = [curr, prev + curr];
  }
}

// Generate only the first six terms
for (const num of fibonacciGenLimit(6)) {
  console.log(num);
}
// Output: 0, 1, 1, 2, 3, 5
```

> A generator is useful any time you want **one value at a time**, whether it's a number in a sequence or the result of one step in a larger calculation. Put the calculation around `yield` and do the work as each result is requested.
>
> This avoids storing every value in memory up front, which is useful for potentially long sequences, such as large Fibonacci sequences or other expensive computations.

### **Example 2: Simulating Chunked Downloads with AsyncGenerator** {#案例二模擬分段下載以-asyncgenerator-示範}

To show AsyncGenerator in a practical setting, let's simulate downloading and processing a file in chunks. This reduces the resource load of downloading everything at once and supports a better experience, such as progress reporting and pausing/resuming.

**1. Simulate a large-file download**

First, a simple function that downloads one chunk at a time:

```jsx
function mockFileDownloader(fileSize, chunkSize = 1024) {
  let downloaded = 0;
  return async function downloadChunk() {
    // Each downloadChunk call simulates downloading one chunk
    return new Promise((resolve) => {
      setTimeout(() => {
        if (downloaded < fileSize) {
          const remaining = fileSize - downloaded;
          const currentChunk = Math.min(chunkSize, remaining);
          downloaded += currentChunk;
          resolve({
            chunkSize: currentChunk,
            downloaded,
            fileSize,
          });
        } else {
          // The file is fully downloaded
          resolve(null);
        }
      }, 200);
    });
  };
}
```

- `fileSize` is the total size. Use the same unit for the file and its chunks, for example KB or bytes.
- `chunkSize`: Size of each simulated download.
- Each `downloadChunk()` call returns a promise. After 200ms of simulated download time, it supplies progress information, or null when everything is downloaded.

**2. Download chunks with AsyncGenerator**

Wrap the chunk-by-chunk logic in an AsyncGenerator:

```jsx
async function* fileDownloadFlowAsync(fileSize, chunkSize = 1024) {
  const downloader = mockFileDownloader(fileSize, chunkSize);

  while (true) {
    const chunkInfo = await downloader();
    // Await this downloadChunk result

    if (!chunkInfo) {
      // null means the download is complete
      return "Download complete!";
    }

    // Process the chunk or print progress here
    yield chunkInfo;
  }
}
```

- The while loop awaits each download promise directly.
- When `chunkInfo === null`, return ends the AsyncGenerator.
- Otherwise, `yield chunkInfo` sends each completed chunk's information to the caller.

**3. Run it and display progress**

Use for await...of to iterate the download flow. Each iteration represents a completed chunk:

```jsx
(async function () {
  const fileSize = 5000; // 5000KB in total
  const chunkSize = 1024; // Download 1024KB per chunk
  const downloader = fileDownloadFlowAsync(fileSize, chunkSize);

  try {
    for await (const chunkInfo of downloader) {
      console.log(
        `Downloaded ${chunkInfo.downloaded}/${chunkInfo.fileSize} (chunk size: ${chunkInfo.chunkSize})`
      );
    }
    // The loop ends when AsyncGenerator returns "Download complete!"
    console.log("All done! (AsyncGenerator)");
  } catch (error) {
    console.error("Download failed:", error.message);
  }
})();
```

- for await...of waits for each yielded chunkInfo, then prints progress.
- To simulate a failure, give the promise executor in `mockFileDownloader` a `reject` parameter and call `reject(new Error(...))` in the failure branch. The error reaches the `catch` here.

**4. Practical extensions**

- **Chunked file processing**: Useful for uploads and streaming playback as well as downloads.
- **Progress monitoring**: Update progress or the UI at each yield.
- **Pause/resume**: Stop requesting the generator's next step to pause. Design resumption as needed, potentially recreating the generator and recording the interruption point.
- **Concurrency control**: Extend it with multiple AsyncGenerators or use Promise.all outside them, combining approaches to fit the task.

> **Benefits of AsyncGenerator:**
>
> - **No helper**: No separate controller as in a synchronous generator + runner.
> - **Intuitive structure**: Each chunk finishes before the next begins, like synchronous code.
> - **Straightforward errors**: A try/catch around for await...of avoids manually forwarding errors.

<br/>

## **Common Questions and Best Practices** {#常見問題與最佳實踐}

### **Common Questions** {#常見問題}

1. What happens if I call next() after the generator finishes?
   - After return or normal completion, further calls give `{ value: undefined, done: true }`: the generator has finished its work.
   - Once done is true, every subsequent next() returns that same shape.
2. When should I use yield*?
   - **Readability and structure**
     - If A only forwards many values from B, manually retrieving and yielding each one is tedious and adds maintenance work.
     - yield* automatically forwards B's values through A.
   - **Recursion and trees**
     - Traversing a node often also means processing its children.
     - yield* naturally delegates to a child generator recursively, without manual next() calls.
3. When should I choose generators instead of alternatives such as async/await?
   - **Staged flows that can pause midway**
     - Resuming later is useful for cases such as audio streams and dynamic data generation.
     - For ordinary asynchronous work, async/await is more direct when supported.
   - **Iterable data pipelines**
     - Generators clearly express producing a sequence of numbers or objects, potentially huge or infinite, for ordered consumption.
     - Use one when a large list should arrive item by item instead of being fully computed before returning.

### **Best Practices** {#最佳實踐}

1. **Naming and conventions**
   - Use descriptive sequence names such as `function* fibonacciGenerator()` or `function* userDataStream()`.
   - Use `async function*` to declare an async generator. If you want the name to give readers the same clue, call it something like `asyncFibonacciGenerator`.
   - Both `function *myGen()` and `function* myGen()` are used. Follow the team's style.
2. **Use for...of and destructuring**
   - Generators created with function* have the default iterable interface and work directly with for...of, naturally processing batches like array iteration:

     ```jsx
     for (const val of myGenerator()) {
       console.log(val);
     }
     ```

   - If a generator yields `{ a, b }`, destructure during iteration for readability:

     ```jsx
     for (const { a, b } of myObjectGenerator()) {
       console.log(a, b);
     }
     ```

3. **Avoid unnecessary generators**
   - **Just returning data?**
     - An array or a fixed one-time result doesn't need a generator.
     - Use generators for incremental production or controlled flow, not a simple return-value function.
   - **Just reading a file or calling an API asynchronously?**
     - For “call API → receive data → display” with one or two steps, async/await is enough.
     - A generator only adds complexity.
   - **Deeply nested yields?**
     - Generators allow yields throughout the function, but deeply nested or complicated flows can still become hard to maintain.
     - Split complex logic into modules or consider a state machine or another more explicit flow design.

## **Reference** {#reference}

- [**MDN - Iterators and generators**](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Iterators_and_generators)
- [**MDN - function\***](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/function*)
- [**MDN - Generator**](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Generator)
- [**MDN - yield**](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/yield)
- [**MDN - \*yield**](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/yield*)
- [**JavaScript.info - Generators**](https://javascript.info/generators)
- [**JavaScript.info - Async iteration and generators**](https://javascript.info/async-iterators-generators)
- [**JavaScript ES6 Generators**](https://www.fooish.com/javascript/ES6/generators.html)
