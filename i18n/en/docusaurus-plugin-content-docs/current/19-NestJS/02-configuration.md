---
title: "Configuration in NestJS: From .env Files to Typed Settings"
sidebar_label: Configuration
description: Learn how ConfigModule loads .env files, when to use forRoot or forRootAsync, how to group settings with registerAs, and how to validate and convert environment values.
last_update:
  date: 2026-01-02
keywords: [NestJS, Configuration, ConfigModule, ConfigService, registerAs, forRoot, forRootAsync, dotenv, environment variables]
tags: [NestJS]
---

:::note[Version notes]
The examples use **NestJS v10** and **@nestjs/config v3.3**. The core patterns also apply to v4, but v4 changes the lookup order when custom configuration and environment variables use the same key.
:::

Database connection strings, API keys for third-party services, and feature flags that vary by environment all need to live outside the code. If you build backends, you'll have to decide how to manage them sooner or later.

NestJS's `@nestjs/config` package gives you a way to organize those values and work with typed configuration. I'll start with what a `.env` file actually does, then work up to namespaces, startup validation, and type conversion.

![Overview of how ConfigModule loads configuration](@site/docs/19-NestJS/assets/configmodule-overview.svg)

<br/>


## **Before We Start: .env and process.env** {#開始之前理解-env-與-processenv}

Before getting into `ConfigModule`, it's worth clearing up one easy-to-miss detail. **Node.js doesn't load a `.env` file automatically.**

### **How Node.js Reads Environment Variables** {#nodejs-如何讀取環境變數}

A Node.js process gets environment variables from its environment. For example, you can export them in your shell before starting the app.

```bash
# Set environment variables in the shell
export PORT=3000
export DATABASE_URL="postgres://localhost:5432/mydb"

# Start the Node.js application
node app.js
```

Your code can then read those values from the global `process.env` object.

```typescript
console.log(process.env.PORT);         // '3000'
console.log(process.env.DATABASE_URL); // 'postgres://localhost:5432/mydb'
```

This gets old in practice. You have to set the shell variables again when you switch environments. Settings scattered across shells are easy to lose and hard to track in version control.

### **Why Use a .env File?** {#為什麼需要-env-檔案}

That's where `.env` files come in. You can keep the environment settings together in one file instead of setting them in the shell every time.

```env title=".env"
PORT=3000
DATABASE_URL=postgres://localhost:5432/mydb
JWT_SECRET=my-super-secret-key
```

**`.env` is just a text file.** To get its values into `process.env`, something has to parse it. One common option is [dotenv](https://github.com/motdotla/dotenv). Node.js v20.6.0 and later also have a built-in `--env-file` flag, which we'll get to below.

```typescript
// Load dotenv manually
import * as dotenv from 'dotenv';

dotenv.config(); // Read .env and populate process.env

console.log(process.env.PORT); // '3000'
```

### **What ConfigModule Does** {#configmodule-幫我們做了什麼}

![ConfigModule Process Flow](@site/docs/19-NestJS/assets/env-process-flow.svg)

NestJS's `ConfigModule` uses dotenv under the hood and adds a few conveniences of its own. Here's what happens when you call `ConfigModule.forRoot()`.

1. **Load.** Look for `.env` in the current working directory by default.
2. **Parse.** Turn the `KEY=VALUE` entries into a JavaScript object.
3. **Assign.** Copy values into `process.env` for keys that aren't already set.
4. **Expose.** Register `ConfigService` so application code can read environment values and other configuration in one place.

:::warning[Reading settings through ConfigService]
`ConfigModule` loads the `.env` values into `process.env`, but I generally read settings through `ConfigService` in application code.

- **Types.** A raw `process.env` value is always `string | undefined`. Typed configuration gives you a clearer contract.
- **Centralized settings.** You can set defaults and pair `ConfigService` with validation and conversion.
- **Easier tests.** You can mock `ConfigService` when testing a service.
:::

### **What If You Skip ConfigModule?** {#如果沒有用-configmodule-呢}

You can still read environment variables without `ConfigModule`. A plain Node.js invocation sees variables that are already in the environment. To read values from `.env`, load the file separately.

```typescript
// No configuration package or env-file flag
console.log(process.env.PORT); // undefined unless PORT was already set
```

Taking care of those steps and providing one place to read settings is what makes `ConfigModule` a basic building block in so many NestJS projects.

<br/>


## **Getting Started** {#快速開始安裝與基本設定}

### **Install the Package** {#安裝套件}

```bash
npm install @nestjs/config
```

### **Import It in AppModule** {#在-appmodule-中導入}

```typescript title="src/app.module.ts"
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    // highlight-next-line
    ConfigModule.forRoot(),
  ],
})
export class AppModule {}
```

That one call is enough to get `ConfigModule` working.

- It reads `.env` from the current working directory.
- It parses the file and adds missing keys to `process.env`.
- It registers `ConfigService` for other parts of the app to use.

### **Create a .env File** {#建立-env-檔案}

```env title=".env"
# Application settings
PORT=3000
NODE_ENV=development

# Database settings
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_NAME=myapp
```

:::tip[Values in .env are always strings]
Here's an easy detail to miss. **Every value in `.env` starts out as a string.** Write `PORT=3000`, and the environment value you read is `'3000'`, even though it looks like a number.

```typescript
const port = process.env.PORT;
console.log(typeof port); // 'string'
console.log(Object.is(port, 3000)); // false
console.log(port === '3000'); // true
```

We'll use validation and conversion later on to take care of this at startup.
:::

### **Read Settings with ConfigService** {#使用-configservice-讀取設定}

Wherever you need to read a setting, inject `ConfigService`.

```typescript title="src/app.service.ts"
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AppService {
  constructor(
    // highlight-next-line
    private readonly configService: ConfigService,
  ) {}

  getDatabaseConfig() {
    // highlight-start
    return {
      host: this.configService.get<string>('DATABASE_HOST'),
      port: Number(this.configService.get<string>('DATABASE_PORT', '5432')),
      name: this.configService.get<string>('DATABASE_NAME'),
    };
    // highlight-end
  }
}
```

The type parameter on `get<T>()` tells TypeScript what to expect. It doesn't convert the value at runtime. The second argument is an optional default.

```typescript
// With a default
const port = Number(this.configService.get<string>('PORT', '3000'));

// Without a default, the value can be undefined
const secret = this.configService.get<string>('JWT_SECRET');
```

<br/>


## **Understanding forRoot and forRootAsync** {#理解-forroot-與-forrootasync}

We used `ConfigModule.forRoot()` to initialize the configuration in AppModule. Why call `.forRoot()` when we could just write `imports: [ConfigModule]`?

### **forRoot() and Dynamic Module Options** {#forroot-的用途動態傳遞配置}

Importing a module directly gives you its declared behavior. Sometimes you need to pass options at the point of import. That's the pattern `.forRoot()` gives us.

```typescript title="src/app.module.ts"
@Module({
  imports: [
    // Call forRoot() to pass options to the module
    // highlight-start
    ConfigModule.forRoot({
      envFilePath: '.env.production',  // Set the .env file path
      isGlobal: true,                  // Make the module global
      cache: true,                     // Enable caching
    }),
    // highlight-end
  ],
})
export class AppModule {}
```

This pattern shows up all over NestJS. `TypeOrmModule` uses `forRoot()`, while `JwtModule` and `PassportModule` use `register()` to take configuration options.

### **forRootAsync() When Options Depend on a Provider** {#forrootasync當配置需要依賴其他-provider}

Sometimes the options have to come from somewhere else. For example, if the database settings are in `.env` and you want to read them through `ConfigService`, the module needs access to that provider.

```typescript title="src/app.module.ts"
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),

    // highlight-start
    // TypeOrmModule needs ConfigService to read the environment values
    // forRootAsync lets Nest inject it into the options factory
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get<string>('DATABASE_HOST'),
        port: Number(configService.get<string>('DATABASE_PORT', '5432')),
        database: configService.get<string>('DATABASE_NAME'),
        // ... other options
      }),
    }),
    // highlight-end
  ],
})
export class AppModule {}
```

With `forRootAsync()`, Nest runs `useFactory` **after resolving the providers the factory depends on**. The sequence below shows how that differs from supplying options directly.

```mermaid
sequenceDiagram
    participant App as NestJS App
    participant DI as DI Container
    participant Config as ConfigModule
    participant Other as OtherModule

    App->>Config: Call forRoot() with options
    Config-->>DI: Register ConfigService
    App->>Other: Register the forRootAsync() factory
    App->>DI: Initialize the DI container
    DI->>Other: Call useFactory with ConfigService
    Other-->>DI: Return the module options
    Note over Other: The factory can now read configuration
```

:::tip[When to use forRootAsync]
A simple rule of thumb is to use the module's async configuration method, such as `forRootAsync()`, if its options need a provider like `ConfigService`.
:::

<br/>


## **Common ConfigModule Options** {#configmodule-的常用設定選項}

So far we've used `ConfigModule.forRoot()` with almost no options. It also takes an options object for cases where you want more control. Here are some common settings.

### **isGlobal: Skip Repeated Imports** {#isglobal不需要在每個模組中手動-import}

```typescript
ConfigModule.forRoot({
  isGlobal: true,
})
```

Set `isGlobal: true` to make `ConfigService` available across the app. Services in other modules can inject it directly **without importing ConfigModule in each one**.

```typescript title="src/users/users.service.ts"
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class UsersService {
  constructor(
    // highlight-next-line
    private readonly configService: ConfigService, // Inject it directly
  ) {}

  getApiUrl() {
    return this.configService.get<string>('API_URL');
  }
}
```

```typescript title="src/users/users.module.ts"
import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
// No ConfigModule import here

@Module({
  providers: [UsersService],
  exports: [UsersService],
})
export class UsersModule {}
```

Without `isGlobal: true`, import `ConfigModule` in each module that needs `ConfigService` so Nest can resolve the dependency.

### **envFilePath: Choose Which .env Files to Load** {#envfilepath指定-env-檔案路徑}

```typescript
// Load one file
ConfigModule.forRoot({
  envFilePath: '.env.development',
})

// Load multiple files, giving earlier entries priority
ConfigModule.forRoot({
  envFilePath: ['.env.development.local', '.env.development', '.env'],
})
```

When you list several files, **the first file that defines a given key wins**.

### **Choose .env Files Based on NODE_ENV** {#根據-node_env-自動載入對應的-env-檔案}

I often want different `.env` files for different environments. Set `NODE_ENV` in the shell or preload it, since this code uses it before ConfigModule reads the files.

```typescript title="src/app.module.ts"
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      // highlight-start
      envFilePath: [
        `.env.${process.env.NODE_ENV || 'development'}.local`,
        `.env.${process.env.NODE_ENV || 'development'}`,
        '.env.local',
        '.env',
      ],
      // highlight-end
    }),
  ],
})
export class AppModule {}
```

The app looks through these files in order. For `NODE_ENV=production`, that means the following.

1. `.env.production.local` (a local override, usually kept out of version control)
2. `.env.production`
3. `.env.local` (a local override shared across environments)
4. `.env` (defaults)

### **load: Load Custom Configuration** {#load載入自訂配置檔}

```typescript
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import databaseConfig from './config/database.config';
import jwtConfig from './config/jwt.config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      // highlight-next-line
      load: [databaseConfig, jwtConfig],
    }),
  ],
})
export class AppModule {}
```

Use `load` to register your own configuration factories. We'll look at those in more detail below.

### **expandVariables: Reference Other Variables** {#expandvariables支援變數展開}

```typescript
ConfigModule.forRoot({
  expandVariables: true,
})
```

With this option on, one value in `.env` can refer to another.

```env title=".env"
APP_DOMAIN=example.com
SUPPORT_EMAIL=support@${APP_DOMAIN}
# SUPPORT_EMAIL resolves to "support@example.com"
```

ConfigModule uses [dotenv-expand](https://github.com/motdotla/dotenv-expand) to do this.

### **cache: Cache Environment Lookups** {#cache啟用快取}

```typescript
ConfigModule.forRoot({
  cache: true,
})
```

With caching on, `ConfigService.get()` doesn't have to look up the same value in `process.env` every time. It makes sense to enable it when those values stay fixed for the lifetime of the app.

<br/>


## **Loading Environment Variables Before NestJS Starts** {#在-nestjs-啟動前載入環境變數}

`ConfigModule` reads `.env` when `forRoot()` runs. Sometimes you need those variables even earlier, before any application code loads. Node.js's `--env-file` option can do that.

### **The --env-file Flag** {#--env-file-選項}

Node.js added the `--env-file` command-line flag in v20.6.0.

```bash
node --env-file=.env dist/main.js
```

Node.js populates `process.env` from the file before loading any application code.

### **When This Comes in Handy** {#使用場景}

**1. A small service or script**

If your program is small enough to get by without NestJS's module system, you can use the Node.js flag directly.

```bash
node --env-file=.env scripts/migrate.js
```

**2. Values you need before NestJS bootstraps**

Some settings are needed to construct the options passed to `NestFactory`, before Nest resolves any providers. In this example, assume `AppModule` hasn't already loaded the file during import.

```typescript title="src/main.ts"
import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { AppModule } from './app.module';

async function bootstrap() {
  // Read REDIS_HOST and REDIS_PORT while building the bootstrap options
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    AppModule,
    {
      transport: Transport.REDIS,
      options: {
        // highlight-next-line
        host: process.env.REDIS_HOST, // Supply this before bootstrap
        port: Number(process.env.REDIS_PORT ?? '6379'),
      },
    },
  );
  await app.listen();
}
bootstrap();
```

You can make the variables available in time with `--env-file`.

```bash
node --env-file=.env dist/main.js
```

**3. Reducing configuration-related circular dependencies**

In a more complex setup, you might have a module that needs `ConfigService` while the configuration setup depends on that same module. Preloading values into `process.env` gives the early code another way to read them and can remove that dependency.

:::note
On Node.js versions earlier than v20.6.0, you can use [dotenv-cli](https://www.npmjs.com/package/dotenv-cli) for the same kind of startup step.

```bash
npx dotenv -e .env -- node dist/main.js
```
:::

<br/>


## **registerAs: Group Configuration into Namespaces** {#registeras命名空間配置}

So far we've read settings by string key, as in `configService.get('DATABASE_HOST')`. As the project and its list of environment variables grow, that can get awkward.

- **Typos slip through.** If you write `DATAABSE_HOST` instead of `DATABASE_HOST`, TypeScript won't flag it.
- **Related settings are hard to spot.** Dozens of variables are all in one place.
- **There's no autocomplete.** The IDE can't tell which keys are available.

`registerAs()` lets you group related settings under a namespace and inject the result as a typed object.

### **The registerAs() Signature** {#registeras-的-api-格式}

Here’s a simplified signature showing the two arguments and the configuration factory you get back.

```typescript
declare function registerAs<T extends Record<string, unknown>>(
  namespace: string,
  configFactory: () => T,
): (() => T) & { KEY: string };
```

- **namespace** is the name you'll use to access the configuration.
- **configFactory** returns the configuration object.

### **Create a Configuration Namespace** {#建立命名空間配置}

```typescript title="src/config/database.config.ts"
import { registerAs } from '@nestjs/config';

// highlight-start
export default registerAs('database', () => ({
  type: 'postgres' as const,
  host: process.env.DATABASE_HOST || 'localhost',
  port: Number(process.env.DATABASE_PORT ?? '5432'),
  database: process.env.DATABASE_NAME || 'myapp',
  username: process.env.DATABASE_USER,
  password: process.env.DATABASE_PASSWORD,
}));
// highlight-end
```

### **Load the Namespace** {#載入命名空間配置}

```typescript title="src/app.module.ts"
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import databaseConfig from './config/database.config';
import jwtConfig from './config/jwt.config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      // highlight-next-line
      load: [databaseConfig, jwtConfig],
    }),
  ],
})
export class AppModule {}
```

### **Option 1: Read Values Through ConfigService** {#使用方式一透過-configservice-存取}

```typescript title="src/app.service.ts"
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AppService {
  constructor(private configService: ConfigService) {}

  getDatabaseUrl() {
    // highlight-start
    // Use dot notation to read values from the namespace
    const host = this.configService.get<string>('database.host');
    const port = this.configService.get<number>('database.port');
    const name = this.configService.get<string>('database.database');
    // highlight-end

    return `postgres://${host}:${port}/${name}`;
  }
}
```

### **Option 2: Inject the Whole Configuration Object (Recommended)** {#使用方式二注入整個配置物件推薦}

This is the option I prefer because it gives you **type checking and IDE autocomplete**.

```typescript title="src/app.service.ts"
import { Injectable, Inject } from '@nestjs/common';
import { ConfigType } from '@nestjs/config';
import databaseConfig from './config/database.config';

@Injectable()
export class AppService {
  constructor(
    // highlight-start
    @Inject(databaseConfig.KEY)
    private dbConfig: ConfigType<typeof databaseConfig>,
    // highlight-end
  ) {}

  getDatabaseUrl() {
    // Type checking and autocomplete for each property
    // highlight-start
    return `postgres://${this.dbConfig.host}:${this.dbConfig.port}/${this.dbConfig.database}`;
    // highlight-end
  }
}
```

:::tip[Why inject the whole object?]
Pairing `@Inject(xxxConfig.KEY)` with `ConfigType<typeof xxxConfig>` helps in a few ways.

1. **Type checking.** An invalid property name is a compile-time error.
2. **Autocomplete.** The IDE suggests available properties.
3. **Easier refactors.** If you change the shape of the configuration, TypeScript flags the code that still expects the old shape.
:::

### **asProvider(): A Shortcut for forRootAsync** {#asprovider簡化-forrootasync-的寫法}

When another module's `forRootAsync()` needs a configuration namespace, `.asProvider()` can supply it. It passes the factory's object through as-is, so that object needs to match what the receiving module expects.

```typescript title="src/app.module.ts"
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import databaseConfig from './config/database.config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    // highlight-start
    // Pass the database configuration through with asProvider()
    TypeOrmModule.forRootAsync(databaseConfig.asProvider()),
    // highlight-end
  ],
})
export class AppModule {}
```

Here's the equivalent with the wiring written out.

```typescript
TypeOrmModule.forRootAsync({
  imports: [ConfigModule.forFeature(databaseConfig)],
  inject: [databaseConfig.KEY],
  useFactory: (config: ConfigType<typeof databaseConfig>) => config,
})
```

<br/>


## **Validating and Converting Configuration** {#驗證與轉型確保配置正確}

As we saw earlier, values in `.env` start out as strings, and a mistyped key won't cause an error on its own. A bad environment value can be surprisingly hard to track down. Imagine this one.

```env
PORT=three-thousand  # Typo: this should be 3000
```

Without validation, the app might start fine and fail in a less obvious way later. I prefer to **validate environment variables at startup**, while it's still clear what went wrong. ConfigModule gives you two ways to do it.

### **Validating with Joi** {#使用-joi-驗證}

[Joi](https://github.com/hapijs/joi) is a validation library that ConfigModule supports directly.

```bash
npm install joi
```

```typescript title="src/app.module.ts"
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import * as Joi from 'joi';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      // highlight-start
      validationSchema: Joi.object({
        NODE_ENV: Joi.string()
          .valid('development', 'production', 'test')
          .default('development'),
        PORT: Joi.number().port().default(3000),
        DATABASE_HOST: Joi.string().required(),
        DATABASE_PORT: Joi.number().port().default(5432),
        DATABASE_NAME: Joi.string().required(),
        JWT_SECRET: Joi.string().min(32).required(),
      }),
      validationOptions: {
        allowUnknown: true, // Allow environment variables outside the schema
        abortEarly: false, // Report all validation failures together
      },
      // highlight-end
    }),
  ],
})
export class AppModule {}
```

If validation fails, startup stops with an error that points to the invalid variables.

```bash
Error: Config validation error: "DATABASE_HOST" is required. "JWT_SECRET" length must be at least 32 characters long
```

### **Validating with class-validator and class-transformer** {#使用-class-validator-與-class-transformer-驗證}

If your team already uses class-validator for things like DTO validation, you can reuse it for environment variables.

```typescript title="src/config/env.validation.ts"
import { plainToInstance } from 'class-transformer';
import { IsEnum, IsInt, IsString, Max, Min, MinLength, validateSync } from 'class-validator';

// highlight-start
enum Environment {
  Development = 'development',
  Production = 'production',
  Test = 'test',
}

class EnvironmentVariables {
  @IsEnum(Environment)
  NODE_ENV!: Environment;

  @IsInt()
  @Min(0)
  @Max(65535)
  PORT!: number;

  @IsString()
  DATABASE_HOST!: string;

  @IsInt()
  @Min(0)
  @Max(65535)
  DATABASE_PORT!: number;

  @IsString()
  DATABASE_NAME!: string;

  @IsString()
  @MinLength(32)
  JWT_SECRET!: string;
}
// highlight-end

export function validate(config: Record<string, unknown>) {
  // highlight-start
  const validatedConfig = plainToInstance(EnvironmentVariables, config, {
    enableImplicitConversion: true, // Convert values using the class's types
  });
  // highlight-end

  const errors = validateSync(validatedConfig, {
    skipMissingProperties: false,
  });

  if (errors.length > 0) {
    throw new Error(errors.toString());
  }
  return validatedConfig;
}
```

```typescript title="src/app.module.ts"
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { validate } from './config/env.validation';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      // highlight-next-line
      validate,
    }),
  ],
})
export class AppModule {}
```

:::tip[Automatic type conversion]
With `enableImplicitConversion: true`, `plainToInstance()` converts values according to the types declared on the class.

That turns `PORT=3000` into the number `3000` in the object that `@IsInt()` validates. `ConfigService` can return that number from the validated configuration. The raw value in `process.env` is still a string.
:::

### **Joi and class-validator at a Glance** {#兩種驗證方式的比較}

| Feature              | Joi                         | class-validator                    |
| :------------- | :----------------- | :------------------------------ |
| What to learn        | Joi's schema syntax         | The same decorators used for DTO validation |
| Type conversion      | Enabled by default          | `enableImplicitConversion`         |
| NestJS integration   | Built-in support            | Provide your own `validate` function |
| Validation rules     | Wide range of built-in rules | Many rules, with support for custom ones |
| Where it fits        | Standalone use or a small project | A project already using class-validator |

<br/>


## **Putting It All Together** {#完整設定範例}

Here's how I'd put those pieces together in a typical project's ConfigModule setup.

### **Project Layout** {#專案結構}

```
src/
├── config/
│   ├── database.config.ts   # Database configuration
│   └── env.validation.ts    # Environment validation
├── app.module.ts
└── main.ts
```

### **Configuration Namespace** {#命名空間配置}

```typescript title="src/config/database.config.ts"
import { registerAs } from '@nestjs/config';

export default registerAs('database', () => ({
  host: process.env.DATABASE_HOST,
  port: Number(process.env.DATABASE_PORT ?? '5432'),
  name: process.env.DATABASE_NAME,
}));
```

### **Environment Validation** {#環境變數驗證}

```typescript title="src/config/env.validation.ts"
import { plainToInstance } from 'class-transformer';
import { IsInt, IsString, Max, Min, validateSync } from 'class-validator';

class EnvironmentVariables {
  @IsInt()
  @Min(0)
  @Max(65535)
  PORT!: number;

  @IsString()
  DATABASE_HOST!: string;

  @IsInt()
  @Min(0)
  @Max(65535)
  DATABASE_PORT!: number;
}

export function validate(config: Record<string, unknown>) {
  const validatedConfig = plainToInstance(EnvironmentVariables, config, {
    enableImplicitConversion: true,
  });
  const errors = validateSync(validatedConfig, { skipMissingProperties: false });
  if (errors.length > 0) {
    throw new Error(errors.toString());
  }
  return validatedConfig;
}
```

### **AppModule Setup** {#appmodule-整合}

```typescript title="src/app.module.ts"
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import databaseConfig from './config/database.config';
import { validate } from './config/env.validation';
import { UsersModule } from './users/users.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      cache: true,
      load: [databaseConfig],
      validate,
    }),
    UsersModule,
    // ... other modules
  ],
})
export class AppModule {}
```

### **Using the Configuration in Other Modules** {#在其他模組中使用配置}

```typescript title="src/users/users.service.ts"
import { Injectable, Inject } from '@nestjs/common';
import { ConfigType } from '@nestjs/config';
import databaseConfig from '../config/database.config';

@Injectable()
export class UsersService {
  constructor(
    // highlight-start
    @Inject(databaseConfig.KEY)
    private readonly dbConfig: ConfigType<typeof databaseConfig>,
    // highlight-end
  ) {}

  getDatabaseInfo() {
    // Type checking and autocomplete for each property
    return {
      host: this.dbConfig.host,
      port: this.dbConfig.port,
      name: this.dbConfig.name,
    };
  }
}
```

```typescript title="src/users/users.module.ts"
import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
// AppModule sets isGlobal: true, so there's no ConfigModule import here

@Module({
  providers: [UsersService],
  exports: [UsersService],
})
export class UsersModule {}
```

<br/>


## **References** {#reference}

- **[NestJS - Configuration](https://docs.nestjs.com/techniques/configuration)**
- **[@nestjs/config - npm](https://www.npmjs.com/package/@nestjs/config)**
- **[dotenv - GitHub](https://github.com/motdotla/dotenv)**
- **[Joi - GitHub](https://github.com/hapijs/joi)**
- **[class-validator - GitHub](https://github.com/typestack/class-validator)**
- **[class-transformer - GitHub](https://github.com/typestack/class-transformer)**
- **[Node.js CLI documentation for --env-file](https://nodejs.org/docs/latest/api/cli.html#--env-fileconfig)**
