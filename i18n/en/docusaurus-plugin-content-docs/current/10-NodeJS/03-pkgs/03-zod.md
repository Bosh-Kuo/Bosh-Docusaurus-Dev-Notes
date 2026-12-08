---
title: Data Validation with Zod v4
sidebar_label: Zod
description: Zod v4 is a TypeScript-first schema validation library with static type inference. This guide covers basic usage, primitives, objects, arrays, unions, transformations, and error handling, along with schema design patterns and practical examples.
last_update:
  date: 2025-11-26
keywords: [npm libraries, npm packages, zod, zod v4, schema validation, TypeScript, type inference]
tags: [npm packages]
---

:::note
These notes are based on **Zod v4**. Released in 2025, Zod 4 brought substantial performance improvements, a smaller bundle size, and features such as built-in JSON Schema conversion and recursive object support.
:::

## **Basic Usage** {#基本用法}

### **Defining a Schema** {#定義-schema}

A **schema** is Zod's central concept. It serves two roles: a **runtime validator** and a **compile-time type definition**.

In TypeScript it's common to write an `interface` or `type` for the compiler, then write a second set of checks for runtime data. Those might be handwritten `if` statements or rules in another library. Whenever the data structure changes, you have to remember to update both. Miss one, and the compiler and the validator can disagree about what counts as valid data.

Zod solves this with a **single source of truth**. Define a schema once, and you get both:

1. **Runtime validation**: Check that data has the expected structure while the program runs.
2. **Compile-time types**: Infer the corresponding TypeScript type automatically with `z.infer`.

Change the schema and the inferred type changes with it. There's one less place to remember to make the same edit.

```typescript
import { z } from "zod";

const UserSchema = z.object({
  username: z.string(),
  age: z.number(),
});
```

### **Parsing Data (parse)** {#解析資料-parse}

Use `.parse()` to validate data. On success, it returns a validated **deep copy**, protecting the original data from accidental changes and allowing TypeScript to infer the return type correctly.

```typescript
const user = UserSchema.parse({ username: "john", age: 25 });
// => { username: "john", age: 25 }

// Invalid data throws a ZodError
UserSchema.parse({ username: 123, age: "25" }); // throws ZodError
```

### **Safe Parsing (safeParse)** {#安全解析-safeparse}

`.parse()` throws on invalid input. `.safeParse()` returns a discriminated union, so you can branch on `result.success` with an ordinary `if`. That's usually what I want for forms and API inputs, where invalid data is something I expect to handle.

```typescript
const result = UserSchema.safeParse({ username: "john", age: 25 });

if (!result.success) {
  console.log(result.error); // ZodError
} else {
  console.log(result.data); // { username: string; age: number }
}
```

### **Asynchronous Parsing** {#非同步解析}

If a schema includes asynchronous operations, such as async refinements or transforms, you must use the asynchronous parsing methods. Common examples include database checks to see whether an email is already registered or a username is available.

```typescript
await UserSchema.parseAsync(data);
await UserSchema.safeParseAsync(data);
```

### **Type Inference** {#型別推導-type-inference}

One of Zod's most useful features is inferring TypeScript types from schemas. A single schema gives you both runtime validation and compile-time type checking.

```typescript
const UserSchema = z.object({
  username: z.string(),
  age: z.number(),
});

// Extract the type with z.infer
type User = z.infer<typeof UserSchema>;
// => { username: string; age: number }

// This type is now available wherever you need it
const user: User = { username: "john", age: 25 };
```

When a schema includes transformations, its input and output types can differ. Use `z.input` and `z.output` to extract them separately:

```typescript
const schema = z.string().transform((val) => val.length);

type SchemaInput = z.input<typeof schema>;  // string
type SchemaOutput = z.output<typeof schema>; // number (equivalent to z.infer)
```

---

## **Primitives** {#原始型別-primitives}

Zod provides schemas for JavaScript's primitive types. These are the building blocks for more complex schemas.

```typescript
// Basic types
z.string();
z.number();
z.bigint();
z.boolean();
z.date();
z.symbol();

// Empty-value types
z.undefined();
z.null();
z.void(); // Accepts undefined

// Catch-all types
z.any();
z.unknown();

// Never type
z.never();
```

### **Literals** {#字面值-literals}

Literal schemas validate specific, fixed values. They are useful for building discriminated unions and defining constant types.

```typescript
const tuna = z.literal("tuna");
const twelve = z.literal(12);
const isTrue = z.literal(true);

// Read the literal value
tuna.value; // "tuna"
```

---

## **String Validation** {#字串驗證-strings}

Strings are among the most common values to validate. Zod provides built-in checks for length, format, content, and other everyday requirements.

### **Length and Content Checks** {#長度與內容驗證}

```typescript
z.string().min(5);                    // At least 5 characters
z.string().max(10);                   // At most 10 characters
z.string().length(5);                 // Exactly 5 characters
z.string().regex(/^[a-z]+$/);         // Regular expression
z.string().includes("hello");         // Contains a substring
z.string().startsWith("https://");    // Starts with a specific string
z.string().endsWith(".com");          // Ends with a specific string
```

### **Format Validation** {#格式驗證}

Zod includes validators for many common formats. In v4, these are also available as top-level functions for better tree-shaking support.

```typescript
// Common formats
z.email();                   // Email format
z.url();                     // URL format
z.uuid();                    // UUID format
z.union([z.ipv4(), z.ipv6()]);                      // IPv4 or IPv6

// Identifier formats
z.nanoid();
z.cuid();
z.cuid2();
z.ulid();

// Date and time formats
z.iso.datetime();                // Full ISO 8601 format
z.iso.date();                    // YYYY-MM-DD
z.iso.time();                    // HH:mm:ss

// Encoding formats
z.base64();
```

### **String Transformations** {#字串轉換}

These methods transform a string during validation, so the output contains the transformed value. For example, `.trim()` removes leading and trailing whitespace from user input, avoiding validation failures or inconsistent data caused by extra spaces.

```typescript
z.string().trim();                    // Remove leading and trailing whitespace
z.string().toLowerCase();             // Convert to lowercase
z.string().toUpperCase();             // Convert to uppercase
```

### **Custom Error Messages** {#自訂錯誤訊息}

Clear error messages matter to the user experience. Zod lets you specify a message for each validation rule.

```typescript
z.string().min(5, { error: "At least 5 characters are required" });
z.email({ error: "Invalid email format" });
z.url({ error: "Invalid URL" });
```

---

## **Number Validation** {#數字驗證-numbers}

Number validation covers range checks, integers, positive and negative values, and other common requirements.

```typescript
// Range checks
z.number().gt(5);                     // > 5
z.number().gte(5);                    // >= 5 (alias: .min(5))
z.number().lt(5);                     // < 5
z.number().lte(5);                    // <= 5 (alias: .max(5))

// Integers and positive/negative values
z.number().int();                     // Integer
z.number().positive();                // > 0
z.number().nonnegative();             // >= 0
z.number().negative();                // < 0
z.number().nonpositive();             // <= 0

// Other checks
z.number().multipleOf(5);             // Multiple of 5 (alias: .step(5))
z.number().finite();                  // Finite number (not Infinity)
z.number().safe();                    // Within the safe integer range
```

### **Custom Error Messages** {#自訂錯誤訊息-1}

```typescript
z.number().lte(100, { error: "The value must not exceed 100" });
```

---

## **Objects** {#物件-objects}

Objects are Zod's most commonly used composite type. Its object methods let you combine, modify, and reuse schemas flexibly.

### **Basic Definition** {#基本定義}

```typescript
const UserSchema = z.object({
  name: z.string(),
  age: z.number(),
});

type User = z.infer<typeof UserSchema>;
// => { name: string; age: number }
```

### **Extending (extend)** {#擴展-extend}

`.extend()` is the recommended way to extend an object schema. It can add properties or override existing property schemas. Unlike `z.intersection()`, it still returns a `ZodObject`, preserving object methods such as `.pick()` and `.omit()`.

```typescript
const UserWithEmail = UserSchema.extend({
  email: z.email(),
});
```

### **Merging (merge)** {#合併-merge}

Zod v4 deprecates `.merge()`. To add the fields of another object, use `.extend(Other.shape)`. On a key collision, the incoming field wins. The outer object keeps its own policy for unknown keys.

```typescript
const BaseUser = z.object({ name: z.string() });
const WithAge = z.object({ age: z.number() });

const User = BaseUser.extend(WithAge.shape);
// => { name: string; age: number }
```

### **Picking and Omitting Properties (pick / omit)** {#選取-pick-與-省略-omit}

Inspired by TypeScript's `Pick` and `Omit` utility types, these methods create subsets of existing schemas. Suppose a full `User` schema contains `id`, `name`, `email`, and `passwordHash`, but the frontend should only receive `id`, `name`, and `email`. You can use `.omit({ passwordHash: true })` to create a safe public version.

```typescript
const UserSchema = z.object({
  id: z.string(),
  name: z.string(),
  email: z.string(),
});

// Keep only the specified properties
const NameOnly = UserSchema.pick({ name: true });
// => { name: string }

// Remove the specified properties
const WithoutId = UserSchema.omit({ id: true });
// => { name: string; email: string }
```

### **Making Properties Optional (partial)** {#部分可選-partial}

`.partial()` makes all properties optional, like TypeScript's `Partial<T>`. This is useful for validating PATCH requests: a user might update `name` without changing `email`, so every field should be optional.

```typescript
const PartialUser = UserSchema.partial();
// => { id?: string; name?: string; email?: string }

// Make only selected properties optional
const PartialName = UserSchema.partial({ name: true });
// => { id: string; name?: string; email: string }
```

### **Making Nested Properties Optional (deepPartial)** {#深層部分可選-deeppartial}

Zod v4 removed `.deepPartial()`. For nested updates, use `.partial()` explicitly at the levels you want to make optional. Here, we make the top-level fields optional and do the same for the fields inside `address`.

```typescript
const user = z.object({
  name: z.string(),
  address: z.object({
    city: z.string(),
    country: z.string(),
  }),
});

const deepPartialUser = user.extend({
  address: user.shape.address.partial(),
}).partial();
/*
{
  name?: string;
  address?: {
    city?: string;
    country?: string;
  }
}
*/
```

### **Required Properties (required)** {#必填-required}

`.required()` reverses `.partial()`, making all optional properties required.

```typescript
const RequiredUser = PartialUser.required();
```

### **Handling Unknown Keys** {#未知鍵處理}

By default, Zod **strips** keys that are not defined in the schema. This is an important security feature that helps prevent unexpected data injection. You can change the behavior as needed:

```typescript
// Default: strip unknown keys (recommended for API inputs)
const user = z.object({ name: z.string() });
user.parse({ name: "john", extra: "ignored" }); // => { name: "john" }

// Strict mode: reject unknown keys when exact control is needed
const strictUser = z.strictObject({ name: z.string() });
strictUser.parse({ name: "john", extra: "error" }); // throws ZodError

// Preserve unknown keys when data needs to pass through
const looseUser = z.looseObject({ name: z.string() });
looseUser.parse({ name: "john", extra: "kept" }); 
// => { name: "john", extra: "kept" }
```

---

## **Arrays** {#陣列-arrays}

### **Basic Definition** {#基本定義-1}

Zod offers two equivalent ways to define an array schema. The choice is mostly a matter of style, though `.array()` is more concise in method chains.

```typescript
const StringArray = z.array(z.string());
// Or
const StringArrayViaMethod = z.string().array();

type StringArray = z.infer<typeof StringArray>; // string[]
```

### **Array Validation** {#陣列驗證}

```typescript
z.array(z.string()).min(1);           // At least 1 element
z.array(z.string()).max(10);          // At most 10 elements
z.array(z.string()).length(5);        // Exactly 5 elements
z.array(z.string()).nonempty();       // Nonempty array
```

### **Accessing the Element Schema** {#元素存取}

The `.element` property gives you the schema for the array's elements, which is useful when working with schemas dynamically.

```typescript
const schema = z.array(z.string());
schema.element; // z.string()
```

---

## **Tuples** {#元組-tuples}

A tuple represents a fixed-length array with a specific type at each position. It maps directly to TypeScript's tuple type and works well for structured data such as coordinates `[x, y]` or RGB values `[r, g, b]`.

```typescript
const athleteSchema = z.tuple([
  z.string(),  // name
  z.number(),  // jersey number
  z.object({ pointsScored: z.number() }),
]);

type Athlete = z.infer<typeof athleteSchema>;
// => [string, number, { pointsScored: number }]
```

### **Variadic Tuples** {#可變長度元組}

Use `.rest()` to define a variadic tuple, similar to a TypeScript rest element.

```typescript
const variadicTuple = z.tuple([z.string()]).rest(z.number());
// => [string, ...number[]]

variadicTuple.parse(["hello", 1, 2, 3]); // ✅
```

---

## **Unions** {#聯合型別-unions}

### **Basic Unions** {#基本聯合}

A union accepts one of several types. Zod tries the options in order and returns the first successful result.

```typescript
const stringOrNumber = z.union([z.string(), z.number()]);
// Or use the shorter syntax
const stringOrNumberViaMethod = z.string().or(z.number());

type StringOrNumber = z.infer<typeof stringOrNumber>; // string | number
```

### **Discriminated Unions** {#區分聯合-discriminated-union}

When objects share a **discriminator key**, `z.discriminatedUnion()` offers **significantly better performance** and **more precise error messages**. Zod checks the discriminator first and validates only the matching schema, instead of trying every option.

Common uses include API responses, state machines, and Redux actions.

```typescript
const ResultSchema = z.discriminatedUnion("status", [
  z.object({ status: z.literal("success"), data: z.string() }),
  z.object({ status: z.literal("error"), message: z.string() }),
]);

type Result = z.infer<typeof ResultSchema>;
// => { status: "success"; data: string } | { status: "error"; message: string }

ResultSchema.parse({ status: "success", data: "hello" }); // ✅
```

---

## **Records** {#記錄-records}

`z.record()` validates objects with dynamic keys, matching TypeScript's `Record<K, V>`. Use it when you do not know the keys in advance but know the type of every value. Examples include mappings from user IDs to user data and key-value configuration objects.

```typescript
const UserMap = z.record(z.string(), z.number());
type UserMap = z.infer<typeof UserMap>; // Record<string, number>

UserMap.parse({ alice: 25, bob: 30 }); // ✅
```

---

## **Sets and Maps** {#集合-sets-與-映射-maps}

Zod also supports JavaScript's `Set` and `Map` data structures.

```typescript
// Set
const NumberSet = z.set(z.number());
type NumberSet = z.infer<typeof NumberSet>; // Set<number>

// Map
const UserMap = z.map(z.string(), z.number());
type UserMap = z.infer<typeof UserMap>; // Map<string, number>
```

---

## **Enums** {#列舉-enums}

### **Zod Enum** {#zod-enum}

`z.enum()` creates a union of string literals. Its `.enum` property exposes the values with autocomplete support, while `.options` gives you an array of all options.

```typescript
const FishEnum = z.enum(["Salmon", "Tuna", "Trout"]);
type Fish = z.infer<typeof FishEnum>; // "Salmon" | "Tuna" | "Trout"

// Access enum values with autocomplete
FishEnum.enum.Salmon; // "Salmon"
FishEnum.options; // ["Salmon", "Tuna", "Trout"]
```

### **Native Enum** {#native-enum}

If you already have a TypeScript enum, pass it to `z.enum()` in Zod v4. This replaces the older `z.nativeEnum()` API.

```typescript
enum Fruits {
  Apple = "apple",
  Banana = "banana",
}

const FruitEnum = z.enum(Fruits);
type Fruit = z.infer<typeof FruitEnum>; // Fruits

FruitEnum.parse("apple"); // ✅
FruitEnum.parse(Fruits.Apple); // ✅
```

---

## **Optional and Nullable Values** {#可選與可空-optional--nullable}

These three modifiers handle common kinds of missing or empty values in JavaScript. Understanding the differences helps you model API and database fields correctly.

```typescript
// Optional: accepts undefined (for fields that can be omitted)
const optionalString = z.string().optional();
type OptionalString = z.infer<typeof optionalString>; // string | undefined

// Nullable: accepts null (for nullable database fields)
const nullableString = z.string().nullable();
type NullableString = z.infer<typeof nullableString>; // string | null

// Nullish: accepts both undefined and null (the most permissive option)
const nullishString = z.string().nullish();
type NullishString = z.infer<typeof nullishString>; // string | null | undefined
```

### **Order Affects the Type** {#順序影響型別}

The order of modifiers changes the resulting type. This is an easy trap to fall into:

```typescript
z.string().optional().array(); // (string | undefined)[]
z.string().array().optional(); // string[] | undefined
```

### **Accessing the Inner Schema** {#取得內部-schema}

Use `.unwrap()` to retrieve the original wrapped schema.

```typescript
const optionalString = z.string().optional();
optionalString.unwrap(); // z.string()
```

---

## **Type Coercion** {#型別強制轉換-coercion}

The `z.coerce` methods convert inputs to the target type before validation. With form data, URL parameters, and environment variables, values arrive as strings; `z.coerce` handles the conversion.

```typescript
z.coerce.string();    // String(input)
z.coerce.number();    // Number(input)
z.coerce.boolean();   // Boolean(input)
z.coerce.bigint();    // BigInt(input)
z.coerce.date();      // new Date(input)
```

```typescript
const schema = z.coerce.number();
schema.parse("42");   // => 42
schema.parse(true);   // => 1
```

:::caution
`z.coerce.boolean()` uses JavaScript's `Boolean()` conversion, which may be surprising. Any truthy value becomes `true`, including the string `"false"`:

```typescript
z.coerce.boolean().parse("false"); // => true (a nonempty string is truthy)
z.coerce.boolean().parse(0);       // => false
```

To convert the strings `"true"` and `"false"` to booleans, use `z.stringbool()` or a custom transform instead.
:::

---

## **Transforms** {#轉換-transforms}

Transforms change data during validation. Common uses include normalization, format conversion, and calculating derived values.

### **Basic Transformation** {#基本轉換}

```typescript
const schema = z.string().transform((val) => val.length);

type Input = z.input<typeof schema>;   // string
type Output = z.output<typeof schema>; // number

schema.parse("hello"); // => 5
```

### **Validation Within a Transform** {#轉換中驗證}

A transform can use its second argument, `ctx`, to report validation errors through `ctx.issues.push()`. This is useful when more complex processing needs to validate and transform data together.

```typescript
const numberInString = z.string().transform((val, ctx) => {
  const parsed = parseInt(val, 10);
  if (isNaN(parsed)) {
    ctx.issues.push({
      code: "custom",
      message: "Not a number",
    });
    return z.NEVER; // Special marker that ends processing early
  }
  return parsed;
});

numberInString.parse("42");    // => 42
numberInString.parse("hello"); // throws ZodError
```

### **Preprocessing (preprocess)** {#預處理-preprocess}

`z.preprocess()` transforms data **before validation**, whereas `.transform()` runs **after validation**. Use preprocessing to clean up or normalize input before checking it.

```typescript
const castToString = z.preprocess((val) => String(val), z.string());
castToString.parse(123); // => "123"
```

---

## **Custom Validation (Refinements)** {#自訂驗證-refinements}

When built-in checks are not enough, refinements let you add custom validation logic.

### **refine** {#refine}

`.refine()` is the most common method for this. It takes a function returning a boolean; returning `false` fails validation.

```typescript
const nonEmptyString = z.string().refine((val) => val.length > 0, {
  error: "String cannot be empty",
});

// Object-level validation across fields
const passwordForm = z
  .object({
    password: z.string(),
    confirm: z.string(),
  })
  .refine((data) => data.password === data.confirm, {
    error: "Passwords don't match",
    path: ["confirm"], // The field where the error should appear
  });
```

### **superRefine** {#superrefine}

For finer control, use `.superRefine()`. Its callback receives `ctx` (context), whose `addIssue()` method can report multiple errors with different error codes.

```typescript
const uniqueArray = z.array(z.string()).superRefine((val, ctx) => {
  if (val.length > 3) {
    ctx.addIssue({
      code: "too_big",
      maximum: 3,
      origin: "array",
      inclusive: true,
      message: "Too many items",
    });
  }

  if (val.length !== new Set(val).size) {
    ctx.addIssue({
      code: "custom",
      message: "No duplicates allowed",
    });
  }
});
```

---

## **Error Handling** {#錯誤處理-error-handling}

Good error handling is central to the user experience. Zod provides structured errors so you can tell users precisely what went wrong.

### **ZodError Structure** {#zoderror-結構}

`ZodError` contains an `issues` array. Each issue includes a code, a path, and a message. Some codes include other fields. An `invalid_type` issue, for example, includes the expected type.

```typescript
try {
  UserSchema.parse({ username: 42, age: "25" });
} catch (error) {
  if (error instanceof z.ZodError) {
    console.log(error.issues);
    /*
    [
      {
        code: 'invalid_type',
        expected: 'string',
        path: ['username'],
        message: 'Invalid input: expected string, received number'
      },
      {
        code: 'invalid_type',
        expected: 'number',
        path: ['age'],
        message: 'Invalid input: expected number, received string'
      }
    ]
    */
  }
}
```

### **Formatting Errors (format)** {#格式化錯誤-format}

`z.treeifyError()` builds an error tree that follows the schema, which is handy when your UI needs to show messages next to nested fields. Each node holds its messages in `errors`. Follow `properties` or `items` to go deeper.

```typescript
const result = UserSchema.safeParse({ username: 42, age: 25 });

if (!result.success) {
  const formatted = z.treeifyError(result.error);
  /*
  {
    errors: [],
    properties: {
      username: { errors: ['Invalid input: expected string, received number'] }
    }
  }
  */
  
  formatted.properties?.username?.errors; // ['Invalid input: expected string, received number']
}
```

### **Flattening Errors (flatten)** {#扁平化錯誤-flatten}

`z.flattenError()` produces a simpler, two-level structure suited to flat forms. `formErrors` contains top-level errors, and `fieldErrors` contains errors for individual fields.

```typescript
const result = UserSchema.safeParse({ username: 42, age: 25 });

if (!result.success) {
  const flattened = z.flattenError(result.error);
  /*
  {
    formErrors: [],
    fieldErrors: {
      username: ['Invalid input: expected string, received number']
    }
  }
  */
}
```

### **Custom Error Messages** {#自訂錯誤訊息-2}

Zod supports several ways to customize messages, from plain strings to functions with access to the error details.

```typescript
// Pass a message directly
z.string().min(5, "At least 5 characters are required");

// Use an object
z.string().min(5, { error: "At least 5 characters are required" });

// Use a function with access to the error details
z.string().min(5, {
  error: (issue) => `At least ${issue.minimum} characters are required`,
});
```

---

## **Readonly** {#唯讀-readonly}

`.readonly()` marks the schema's inferred type as readonly, helping catch accidental writes at compile time. At runtime, it calls `Object.freeze()` on the parsed result, which freezes it shallowly.

```typescript
z.object({ name: z.string() }).readonly();
// => { readonly name: string }

z.array(z.string()).readonly();
// => readonly string[]

z.tuple([z.string(), z.number()]).readonly();
// => readonly [string, number]

z.map(z.string(), z.date()).readonly();
// => ReadonlyMap<string, Date>

z.set(z.string()).readonly();
// => ReadonlySet<string>
```

---

## **Default Values** {#預設值-default}

`.default()` supplies a value for an `undefined` input. Zod uses the default when the input is `undefined`; otherwise, it uses the provided input.

```typescript
const stringWithDefault = z.string().default("hello");

stringWithDefault.parse(undefined); // => "hello"
stringWithDefault.parse("world");   // => "world"
```

---

## **New in Zod v4** {#zod-v4-新功能}

Zod v4 introduces several important improvements and features.

### **Built-in JSON Schema Conversion** {#內建-json-schema-轉換}

v4 adds `z.toJSONSchema()` to convert a Zod schema to JSON Schema. This lets Zod schemas generate API documentation directly or integrate with OpenAPI.

```typescript
const mySchema = z.object({
  name: z.string(),
  age: z.number(),
});

z.toJSONSchema(mySchema);
// => {
//   $schema: "https://json-schema.org/draft/2020-12/schema",
//   type: "object",
//   properties: {
//     name: { type: "string" },
//     age: { type: "number" },
//   },
//   required: ["name", "age"],
//   additionalProperties: false,
// }
```

### **Recursive Object Support** {#遞迴物件支援}

v4 supports recursive object types through getter syntax for self-referencing schemas.

```typescript
const User = z.object({
  name: z.string(),
  get friend() {
    return User; // Recursive reference
  },
});
```

---

## **Schema Design Practices** {#schema-設計最佳實踐}

### **Prefer extend to intersection** {#使用-extend-而非-intersection}

When extending an object schema, prefer `.extend()` to `z.intersection()`. `.extend()` returns a `ZodObject`, retaining all object methods. `z.intersection()` returns a `ZodIntersection`, which lacks methods such as `.pick()` and `.omit()`.

```typescript
// ✅ Recommended
const ExtendedUser = BaseUser.extend({ email: z.string() });

// ❌ Not recommended
const IntersectedUser = z.intersection(BaseUser, z.object({ email: z.string() }));
```

### **Use Discriminated Unions** {#善用-discriminated-union}

When several possible object structures share a discriminator key, `z.discriminatedUnion()` provides better performance and error messages.

```typescript
// ✅ Recommended: discriminatedUnion
const Result = z.discriminatedUnion("type", [
  z.object({ type: z.literal("success"), data: z.string() }),
  z.object({ type: z.literal("error"), code: z.number() }),
]);

// ❌ Slower: a regular union
const ResultWithUnion = z.union([
  z.object({ type: z.literal("success"), data: z.string() }),
  z.object({ type: z.literal("error"), code: z.number() }),
]);
```

### **Schema Reuse and Composition** {#schema-重用與組合}

Extract common schemas into separate definitions, then combine them into more complex schemas. This makes maintenance easier and keeps types consistent.

```typescript
// Define base schemas
const EmailSchema = z.email();
const PasswordSchema = z.string().min(8);
const TimestampSchema = z.iso.datetime();

// Compose them
const UserSchema = z.object({
  email: EmailSchema,
  password: PasswordSchema,
  createdAt: TimestampSchema,
});
```

---

## **Practical Examples** {#實用範例}

### **Validating API Responses** {#api-response-驗證}

Validate API responses on the frontend to check that the data has the expected structure and get full type safety.

```typescript
const ApiResponseSchema = z.object({
  status: z.enum(["success", "error"]),
  data: z.object({
    users: z.array(
      z.object({
        id: z.uuid(),
        name: z.string().min(1),
        email: z.email(),
        createdAt: z.iso.datetime(),
      })
    ),
  }),
  meta: z.object({
    total: z.number().int().nonnegative(),
    page: z.number().int().positive(),
  }),
});

type ApiResponse = z.infer<typeof ApiResponseSchema>;

// Usage example
const response = await fetch("/api/users");
const json = await response.json();

const result = ApiResponseSchema.safeParse(json);
if (result.success) {
  console.log(result.data.data.users[0]?.name); // string | undefined
  console.log(result.data.meta.total);         // number
} else {
  console.log(z.flattenError(result.error));
  // { formErrors: [], fieldErrors: { ... } }
}
```

### **Form Validation** {#表單驗證}

Combine Zod with a form library such as React Hook Form for real-time form validation.

```typescript
const LoginFormSchema = z.object({
  email: z.email("Please enter a valid email address"),
  password: z.string().min(8, "The password must be at least 8 characters long"),
  rememberMe: z.boolean().default(false),
});

// Usage example
const formData = { email: "test@example.com", password: "12345678" };
const result = LoginFormSchema.safeParse(formData);

if (result.success) {
  console.log(result.data);
  // { email: "test@example.com", password: "12345678", rememberMe: false }
} else {
  console.log(z.flattenError(result.error).fieldErrors);
  // { email: ["Please enter a valid email address"], password: ["The password must be at least 8 characters long"] }
}

// Cross-field validation example
const RegisterFormSchema = z
  .object({
    email: z.email(),
    password: z.string().min(8),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    error: "Passwords do not match",
    path: ["confirmPassword"],
  });

const registerResult = RegisterFormSchema.safeParse({
  email: "test@example.com",
  password: "12345678",
  confirmPassword: "87654321",
});

if (!registerResult.success) {
  console.log(z.flattenError(registerResult.error).fieldErrors);
}
// { confirmPassword: ["Passwords do not match"] }
```

### **Environment Variable Validation** {#環境變數驗證}

Validate environment variables at startup to check that all required settings are configured correctly. This is a common and important use of Zod.

```typescript
const EnvSchema = z.object({
  NODE_ENV: z.enum(["development", "production", "test"]),
  PORT: z.coerce.number().default(3000),
  DATABASE_URL: z.url(),
  API_KEY: z.string().min(1),
});

// Validate at application startup
const env = EnvSchema.parse(process.env);

// env is now fully type-safe
console.log(env.PORT); // number
```

### **Recursive JSON Validation** {#遞迴-json-驗證}

A JSON value can contain more JSON values, so it's a handy example of a recursive schema.

```typescript
const literalSchema = z.union([z.string(), z.number(), z.boolean(), z.null()]);
type Literal = z.infer<typeof literalSchema>;
type Json = Literal | { [key: string]: Json } | Json[];

const jsonSchema: z.ZodType<Json> = z.lazy(() =>
  z.union([literalSchema, z.array(jsonSchema), z.record(z.string(), jsonSchema)])
);

// Usage example
const data = { nested: { data: [1, "two", true] } };
const result = jsonSchema.parse(data);
console.log(result);
// { nested: { data: [1, "two", true] } }

// Invalid example: functions are not valid JSON
const invalid = { fn: () => {} };
jsonSchema.parse(invalid); // throws ZodError
```

---

## **Reference** {#reference}

- **[Zod Documentation](https://zod.dev/)**
- **[Zod GitHub](https://github.com/colinhacks/zod)**
- **[Zod v4 Release Notes](https://zod.dev/v4)**
