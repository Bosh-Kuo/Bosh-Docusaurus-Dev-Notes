---
title: "Logging in NestJS: From the Built-in Logger to Winston"
sidebar_label: Logging
description: Configure NestJS's built-in Logger, see when to implement LoggerService or extend ConsoleLogger, and integrate Winston with nest-winston.
last_update:
  date: 2025-12-26
keywords: [NestJS, Logging, Logger, Winston, nest-winston, LoggerService, ConsoleLogger]
tags: [NestJS]
---

:::note[Version notes]
These examples cover the Logger APIs shared by NestJS v10 and v11. The `ConsoleLogger` prefix example uses v11. The Winston examples use [`nest-winston` 1.10.2](https://github.com/gremo/nest-winston/tree/v1.10.2), which supports both NestJS versions.
:::

Logs are part of everyday backend work. When you're debugging, monitoring an app, or tracing a problem, a good log can save you a lot of time. NestJS comes with a simple logger and makes it easy to plug in a third-party one when you need it.

I'll start with the built-in Logger, walk through two ways to customize it, and then show how to integrate `Winston`, a popular logging library for Node.js.

![Overview of the NestJS logger](@site/docs/19-NestJS/assets/logger-overview.svg)

<br/>


## **The Built-in NestJS Logger** {#nestjs-內建-logger}

NestJS ships the `Logger` class in `@nestjs/common`, so there's nothing extra to install. It supports six log levels and colors them differently in the terminal. That's enough for most development work. A third-party logger starts to make sense when you need to write to files or send logs to a remote service.

### **Basic Usage** {#基本使用方式}

You can use the built-in Logger in a service, a controller, or anywhere else. Give the class a `private readonly logger` property and pass its name as the **context** when you create it. The context appears in brackets on each line, so you can tell at a glance where a message came from.

```typescript title="src/users/users.service.ts"
import { Injectable, Logger } from '@nestjs/common';

@Injectable()
export class UsersService {
  // highlight-next-line
  private readonly logger = new Logger(UsersService.name);

  findAll() {
    this.logger.log('Fetching all users');
    // ... business logic
  }

  findOne(id: string) {
    this.logger.debug(`Looking up user ID: ${id}`);
    // ...
  }

  create(dto: CreateUserDto) {
    this.logger.warn('This is a warning');
    this.logger.verbose('This is a verbose message');
  }
}
```

Your terminal output will look something like this, with a different color for each log level.

```bash
[Nest] 12345  - 12/24/2024, 2:30:00 PM     LOG [UsersService] Fetching all users
[Nest] 12345  - 12/24/2024, 2:30:00 PM   DEBUG [UsersService] Looking up user ID: abc123
[Nest] 12345  - 12/24/2024, 2:30:01 PM    WARN [UsersService] This is a warning
[Nest] 12345  - 12/24/2024, 2:30:01 PM VERBOSE [UsersService] This is a verbose message
```

:::tip[Choosing a context name]
The string you pass to the `Logger` constructor is the **context**. NestJS's convention is to use `ClassName.name`, so the context updates automatically if you rename the class.
:::

### **Log Levels** {#日誌等級說明}

The built-in Logger supports these six levels, from most severe to most detailed.

| Level     | Method             | When to use it                         |
| :-------- | :----------------- | :----------------------------- |
| `fatal`   | `logger.fatal()`   | A critical failure, such as when the application can no longer run |
| `error`   | `logger.error()`   | An operation failed                    |
| `warn`    | `logger.warn()`    | A potential problem the app can work through |
| `log`     | `logger.log()`     | General information or important application events |
| `debug`   | `logger.debug()`   | Details you need while debugging      |
| `verbose` | `logger.verbose()` | The finest detail, usually for tracing a problem |

:::note
One difference to keep in mind is that NestJS calls its general-purpose level `log`. Winston calls it `info`, so that's where NestJS's `log` messages go when we integrate the two.
:::

### **Passing a Stack Trace to error()** {#error-方法的特殊用法}

The `error()` method can take a message and a stack trace. That's especially handy when logging an exception.

```typescript
try {
  // An operation that might throw
  await this.dangerousOperation();
} catch (error) {
  // highlight-next-line
  this.logger.error('Operation failed', error instanceof Error ? error.stack : undefined);
}
```

If the caught value is an `Error` with a stack trace, the output includes it so you can see where the problem started.

```bash
[Nest] 12345  - 12/24/2024, 2:30:01 PM   ERROR [UsersService] Operation failed
Error: Something went wrong
    at UsersService.dangerousOperation (/app/src/users/users.service.ts:25:11)
    at UsersService.create (/app/src/users/users.service.ts:18:12)
    ...
```

<br/>


## **Configuring the Built-in Logger** {#調整內建-logger-的行為}

The built-in Logger has a few options you can adjust for each environment. You'll usually set them in `main.ts`, in the call to `NestFactory.create()`.

### **Setting Log Levels** {#設定日誌等級}

We usually don't need `debug` or `verbose` logs in production. The `logger` option lets us filter those out.

```typescript title="src/main.ts"
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    // highlight-start
    // Show log, warn, error, and fatal messages
    logger: ['error', 'warn', 'log'],
    // highlight-end
  });
  await app.listen(3000);
}
bootstrap();
```

In a real project, you can pick the levels based on the environment.

```typescript title="src/main.ts" {3-5}
const app = await NestFactory.create(AppModule, {
  logger:
    process.env.NODE_ENV === 'production'
      ? ['error', 'warn', 'log']              // Production: keep log and more severe levels
      : ['fatal', 'error', 'warn', 'log', 'debug', 'verbose'], // Development: show everything
});
```

:::note[How NestJS filters log levels]
NestJS enables the levels you list and every level more severe than the most severe one in the list. For example, `['error']` enables `error` and `fatal`. If you list `['debug', 'error']`, `log` and `warn` stay off because neither was listed. Winston's `level` option sets a single threshold.
:::

### **Disabling the Logger** {#完全停用-logger}

To turn logging off entirely, for instance when you want a quiet test run, set `logger` to `false`.

```typescript
const app = await NestFactory.create(AppModule, {
  logger: false,
});
```

### **Customizing ConsoleLogger** {#自定義-consolelogger-選項}

You can pass more options to the `ConsoleLogger` constructor. For example, NestJS v11 lets you change the prefix.

```typescript title="src/main.ts"
import { NestFactory } from '@nestjs/core';
import { ConsoleLogger } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    logger: new ConsoleLogger({
      // highlight-start
      prefix: 'MyApp',     // Change the prefix from its default, "Nest"
      timestamp: true,     // Show time elapsed between log entries
      logLevels: ['error', 'warn', 'log'],
      // highlight-end
    }),
  });
  await app.listen(3000);
}
bootstrap();
```

With `prefix: 'MyApp'`, the start of each log line changes like this. The example omits the elapsed-time suffix.

```bash
# Before (the default)
[Nest] 12345  - 12/24/2024, 2:30:00 PM     LOG [UsersService] Fetching users...

# After
[MyApp] 12345  - 12/24/2024, 2:30:00 PM     LOG [UsersService] Fetching users...
```

### **Showing Time Between Log Entries** {#啟用單條日誌的時間戳記}

You can turn on elapsed-time output for a logger by passing `{ timestamp: true }` as the second constructor argument. The suffix shows **the time since the previous ConsoleLogger text entry in the process**, which might come from a different logger instance.

```typescript
import { Logger } from '@nestjs/common';

class MyService {
  private readonly logger = new Logger(MyService.name, { timestamp: true });

  runStep() {
    // Log before and after the operation
    this.logger.log('Step one started');
    // ... some time-consuming work
    this.logger.log('Step one finished');
  }
}
```

If these are the first two log entries, the output looks like this. The `+125ms` on the second line is the time between them.

```bash
[Nest] 12345  - 12/24/2024, 2:30:00 PM     LOG [MyService] Step one started
[Nest] 12345  - 12/24/2024, 2:30:00 PM     LOG [MyService] Step one finished +125ms
```

This is handy for a quick look at performance bottlenecks. When the relevant lines are consecutive, you can see which step took the longest.

<br/>


## **Writing a Custom Logger** {#自定義-logger}

If the built-in Logger falls short, NestJS gives you two ways to customize it. Which one makes sense depends on how much behavior you want to change.

![Implementing LoggerService versus extending ConsoleLogger](@site/docs/19-NestJS/assets/logger-interface-vs-extends.svg)

### **Option 1: implements LoggerService** {#方式一implements-loggerservice}

`LoggerService` is NestJS's blueprint for a logger. It tells us which parts we need to supply, like `log`, `error`, and `warn`. How each part works is up to us.

This option gives you the most flexibility and works well for third-party loggers like Winston or Pino. Each method can call the library's API, which lets it handle the logs NestJS produces.

```typescript title="src/logger/my-custom.logger.ts"
import { LoggerService } from '@nestjs/common';

export class MyCustomLogger implements LoggerService {
  // highlight-start
  // Required methods
  log(message: any, context?: string) { /* ... */ }
  error(message: any, trace?: string, context?: string) { /* ... */ }
  warn(message: any, context?: string) { /* ... */ }

  // Optional methods
  debug?(message: any, context?: string) { /* ... */ }
  verbose?(message: any, context?: string) { /* ... */ }
  fatal?(message: any, context?: string) { /* ... */ }
  // highlight-end
}
```

You'll be responsible for formatting, colors, timestamps, and everything else that goes into a line of output. That gives you full control, and it means there are more details to take care of yourself.

### **Option 2: extends ConsoleLogger** {#方式二extends-consolelogger}

If you're only changing one or two things, like sending a notification when an error occurs, extending `ConsoleLogger` is quicker. It's like starting with a car that's already assembled and swapping out the parts you care about.

```typescript title="src/logger/my-extended.logger.ts"
import { ConsoleLogger } from '@nestjs/common';

export class MyExtendedLogger extends ConsoleLogger {
  // highlight-start
  // Override only the methods you want to change
  error(message: any, stack?: string, context?: string) {
    // Custom behavior, such as reporting the error to a tracking service
    this.sendToErrorTracker(message, stack);

    // Keep the built-in terminal output by calling the parent method
    super.error(message, stack, context);
  }
  // highlight-end

  private sendToErrorTracker(message: any, stack?: string) {
    // Send to a service like Sentry or Bugsnag
  }
}
```

This keeps the features you already get from `ConsoleLogger`, including colors, context labels, and timestamps. You only need to override the methods you want to change.

### **Which Approach Should You Use?** {#如何選擇}

| If you want to                         | Use                        |
| :------------------------------------ | :------------------------- |
| Integrate Winston, Pino, or another logger | `implements LoggerService` |
| Make a small change to existing behavior | `extends ConsoleLogger`    |
| Keep features like colors and context labels | `extends ConsoleLogger`    |
| Control the entire output format       | `implements LoggerService` |

:::tip
In my own projects, I usually reach for a community package like `nest-winston`. It saves time and gives me an integration that's already been used in other projects. I'll write my own when I have a requirement the existing packages don't cover.
:::

<br/>


## **Integrating Winston** {#整合-winston-日誌套件}

This is where a third-party logger comes in handy. If you need to write logs to files, send them to a cloud service, or define your own format, there are a few popular options in the Node.js ecosystem.

- **[Winston](https://github.com/winstonjs/winston)** has a wide range of features, a large community, and support for multiple transports.
- **[Pino](https://github.com/pinojs/pino)** focuses on performance, which makes it a good fit for high-traffic applications.
- **[Bunyan](https://github.com/trentm/node-bunyan)** uses JSON and works well for structured logging.

> I'll use **Winston** here because it's widely used and has plenty of documentation and community resources.

### **Winston's Building Blocks** {#winston-核心概念}

Before we wire it up, it helps to know three concepts Winston uses. A **level** controls what gets logged, a **format** controls how it looks, and **transports** control where it goes.

![How Winston levels, formats, and transports fit together](@site/docs/19-NestJS/assets/winston-architecture.svg)

### **Level: Which Messages Get Through** {#level過濾哪些日誌值得被處理}

Think of `level` as a filter for how serious a message has to be. With Winston's default npm levels, **lower numbers mean higher severity**.

```
error:   0  (most severe)
warn:    1
info:    2
http:    3
verbose: 4
debug:   5
silly:   6  (least severe)
```

Set `level: 'info'` and Winston processes `info` (2) and the more severe levels, `warn` (1) and `error` (0). Less severe levels such as `http` (3) and `debug` (5) are filtered out.

:::info[How NestJS levels map to Winston]
With `nest-winston`, NestJS's `log` maps to Winston's `info`, and `verbose` maps to `verbose`. The adapter also forwards `fatal`, so if you call it, use a level set that defines `fatal`. Winston's default npm levels don't include it.
:::

### **Format: What a Log Entry Looks Like** {#format日誌要長什麼樣子}

The `format` determines how Winston renders a log entry. You can use one of the built-in formats or combine several.

| Format               | What it does                      | Where it's useful     |
| :------------------- | :------------------------------- | :--------------------- |
| `format.simple()`    | Plain text such as `level: message` | Quick checks in development |
| `format.json()`      | JSON                              | Production and log analysis tools |
| `format.timestamp()` | Adds a timestamp                  | Any environment       |
| `format.colorize()`  | Adds color based on the level     | Terminal output       |
| `format.printf()`    | Lets you define the output        | A specific text layout |

A common pattern is to put several formats together with `format.combine()`.

```typescript
import * as winston from 'winston';

// Development: color, timestamp, and a custom layout
const devFormat = winston.format.combine(
  winston.format.timestamp({ format: 'HH:mm:ss' }),
  winston.format.colorize({ all: true }),
  // highlight-start
  winston.format.printf(({ timestamp, level, message, context }) => {
    return `${timestamp} ${level} [${context}] ${message}`;
  }),
  // highlight-end
);

// Production: JSON that's easy to parse
const prodFormat = winston.format.combine(
  winston.format.timestamp(),
  winston.format.json(),
);
```

### **Transports: Where Logs Go** {#transports日誌要送去哪裡}

Transports deliver your logs. Winston can use several at once, so **the same entry can go to multiple destinations**. You can see it in your terminal as it happens and still have a copy on disk.

| Transport         | What it does                         | Where it's useful      |
| :---------------- | :----------------------------------- | :--------------- |
| `Console`         | Writes to the terminal                | Seeing logs as you develop |
| `File`            | Writes to a single file              | Keeping a log history  |
| `DailyRotateFile` | Starts a new file each day (requires an additional package) | Keeping individual files from growing too large |
| `Http`            | Sends logs to an HTTP endpoint       | Using a remote logging service |

<br/>


## **Using nest-winston (Recommended)** {#使用-nest-winston推薦}

Integrating a third-party logger normally means implementing `LoggerService` and taking care of formatting, level mappings, and context yourself. There's already a package that handles that wiring.

[nest-winston](https://github.com/gremo/nest-winston) implements `LoggerService` for Winston. You can focus on configuring Winston, which makes it a straightforward way to bring Winston into a NestJS project.

### **Installation** {#安裝套件}

```bash
npm install nest-winston@1.10.2 winston

# Install this as well if you want daily log rotation
npm install winston-daily-rotate-file
```

### **Using the nestLike Format** {#使用-nestlike-格式}

The `utilities.format.nestLike()` helper gives Winston output the familiar look of NestJS's console logs, with colored levels, timestamps, and context in brackets.

```typescript title="src/main.ts"
import { NestFactory } from '@nestjs/core';
import { WinstonModule, utilities as nestWinstonModuleUtilities } from 'nest-winston';
import * as winston from 'winston';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    logger: WinstonModule.createLogger({
      transports: [
        new winston.transports.Console({
          // highlight-start
          format: winston.format.combine(
            winston.format.timestamp(),
            nestWinstonModuleUtilities.format.nestLike('MyApp', {
              prettyPrint: true,   // Format structured metadata for readability
              colors: true,        // Enable colors
            }),
          ),
          // highlight-end
        }),
      ],
    }),
  });

  await app.listen(3000);
}
bootstrap();
```

With `nestLike`, the output looks like this. The formatter displays Winston's `info` level as `LOG`, following the NestJS convention.

```bash
[MyApp] 12345  12/29/2024, 4:30:00 PM     LOG [UsersService] Fetching all users
[MyApp] 12345  12/29/2024, 4:30:01 PM   ERROR [UsersService] Database connection failed
```

Pass the **app name** first, to put it where `[Nest]` usually goes, and then an options object.

| Option        | What it does                     | Default |
| :------------ | :------------------------------- | :------ |
| `colors`      | Enables colored output           | On unless `NO_COLOR` is set |
| `prettyPrint` | Formats structured metadata with `util.inspect()` | `true` |
| `processId`   | Shows the process ID             | `true` |
| `appName`     | Shows the app name                | `true` |

:::tip[When to use nestLike]
If your team is used to the built-in Logger's output, `nestLike` makes the switch easier. The logs still look familiar, and you get Winston's features underneath.
:::

### **Two Ways to Register Winston** {#兩種註冊方式的差異}

`nest-winston` offers two registration methods. The difference is **who manages the logger's lifecycle**, which determines how early it can pick up NestJS startup logs and whether you can use dependency injection.

![When each nest-winston registration method takes effect](@site/docs/19-NestJS/assets/nest-winston-registration.svg)

The diagram shows how the timing changes in three setups.

1. **Register in main.ts.** Winston handles NestJS logs from the start, and the logger is created outside DI.
2. **Register in AppModule.** Winston takes over once it's ready in the DI container. NestJS uses its default Logger for startup messages in the meantime.
3. **Use bufferLogs.** NestJS holds on to the startup logs. We get Winston from DI, and the HTTP app sends the buffered logs through it as the server starts listening.

### **Option 1: Register in main.ts** {#方式一在-maints-註冊}

This catches the logs that go through NestJS's `Logger` during bootstrap, including messages about module loading and dependency injection.

```typescript title="src/main.ts"
import { NestFactory } from '@nestjs/core';
import { WinstonModule } from 'nest-winston';
import * as winston from 'winston';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    // highlight-start
    logger: WinstonModule.createLogger({
      transports: [
        new winston.transports.Console({
          format: winston.format.combine(
            winston.format.timestamp(),
            winston.format.colorize(),
            winston.format.simple(),
          ),
        }),
      ],
    }),
    // highlight-end
  });

  await app.listen(3000);
}
bootstrap();
```

- **Upside.** Winston captures NestJS bootstrap logs and uses the same format throughout the app.
- **Downside.** The logger is created outside dependency injection (DI), so you can't use `ConfigService` to read environment variables here.

### **Option 2: Register in AppModule** {#方式二在-appmodule-註冊}

This option lets you use `forRootAsync` and `ConfigService` together, which is handy if logger settings depend on environment variables.

```typescript title="src/app.module.ts"
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { WinstonModule, utilities as nestWinstonModuleUtilities } from 'nest-winston';
import * as winston from 'winston';

@Module({
  imports: [
    ConfigModule.forRoot(),
    // highlight-start
    WinstonModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        level: configService.get('LOG_LEVEL', 'info'),
        transports: [
          new winston.transports.Console({
            format: winston.format.combine(
              winston.format.timestamp(),
              nestWinstonModuleUtilities.format.nestLike('MyApp'),
            ),
          }),
          // Write to disk in production only
          ...(configService.get('NODE_ENV') === 'production'
            ? [new winston.transports.File({ filename: 'logs/app.log' })]
            : []),
        ],
      }),
    }),
    // highlight-end
  ],
})
export class AppModule {}
```

The logger is created when `AppModule` initializes. In `main.ts`, **get it from the DI container and attach it to the app**.

```typescript title="src/main.ts"
import { NestFactory } from '@nestjs/core';
import { WINSTON_MODULE_NEST_PROVIDER } from 'nest-winston';
import { AppModule } from './app.module';

async function bootstrap() {
  // highlight-next-line
  const app = await NestFactory.create(AppModule);

  // Get the Winston logger from DI and set it as the app logger
  // highlight-next-line
  app.useLogger(app.get(WINSTON_MODULE_NEST_PROVIDER));

  await app.listen(3000);
}
bootstrap();
```

- **Upside.** You can use DI and read settings from `ConfigService`.
- **Downside.** Messages logged before `app.useLogger()` use NestJS's default `ConsoleLogger`.


### **Registering in AppModule with bufferLogs** {#最佳實踐appmodule-註冊--bufferlogs}

Option two has one catch. Without buffering, the default `ConsoleLogger` writes startup messages about things like module loading and dependency injection until you attach Winston. Those lines look different from the later Winston output.

If you want to **use DI** for things like `ConfigService` and **send NestJS bootstrap logs through Winston**, add `bufferLogs: true`.

```typescript title="src/main.ts"
import { NestFactory } from '@nestjs/core';
import { WINSTON_MODULE_NEST_PROVIDER } from 'nest-winston';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    // highlight-next-line
    bufferLogs: true, // Hold startup logs until the logger is ready
  });

  // Set Winston as the app logger before the startup buffer is flushed
  // highlight-next-line
  app.useLogger(app.get(WINSTON_MODULE_NEST_PROVIDER));

  await app.listen(3000);
}
bootstrap();
```

Here's what happens during startup.

1. **`bufferLogs: true`** tells NestJS to hold startup logs in memory before writing them out.
2. **`app.get(WINSTON_MODULE_NEST_PROVIDER)`** retrieves the logger from the initialized DI container.
3. **`app.useLogger(...)`** sets the app logger. With automatic flushing enabled by default, `app.listen(...)` sends the buffered messages through Winston as the HTTP server starts listening. They use the same format as the rest of the logs.

:::tip[Why new Logger() still works]
Once you've called `app.useLogger()`, messages from `new Logger()` go through Winston. The built-in NestJS `Logger` acts as a **proxy**.

- When no custom logger is configured, it uses the default `ConsoleLogger`. With `bufferLogs: true`, NestJS queues startup messages until the buffer is flushed.
- After `app.useLogger(winstonLogger)`, it forwards them to Winston.

That means you can keep using `new Logger()` throughout the app without injecting a logger everywhere.
:::

<br/>


## **Using the Logger in Your Code** {#在程式碼中使用-logger}

Once Winston is in place, you have two ways to log from application code.

### **Option 1: Create a Logger Directly (Recommended)** {#方式一直接實體化推薦}

If you've set the app logger with `app.useLogger()`, you can instantiate NestJS's built-in `Logger` as usual.

```typescript title="src/users/users.service.ts"
import { Injectable, Logger } from '@nestjs/common';

@Injectable()
export class UsersService {
  // highlight-next-line
  private readonly logger = new Logger(UsersService.name);

  findAll() {
    this.logger.log('Fetching all users');
    this.logger.debug('Fetched 25 records');
  }
}
```

The code looks the same as it did with the built-in Logger, but the messages go through Winston now. That's the approach I usually use. What you see depends on Winston's format and log level.

```bash
# With the development format and debug logging enabled
14:30:00 info [UsersService] Fetching all users
14:30:00 debug [UsersService] Fetched 25 records
```

### **Option 2: Inject the Winston Instance** {#方式二注入-winston-原生實體}

If you want to use Winston's API directly, for example to pass extra metadata, inject the Winston instance. The injection token is available when you've registered `WinstonModule` with `forRoot()` or `forRootAsync()`.

```typescript title="src/users/users.service.ts"
import { Injectable, Inject } from '@nestjs/common';
import { WINSTON_MODULE_PROVIDER } from 'nest-winston';
import { Logger } from 'winston';

@Injectable()
export class UsersService {
  constructor(
    // highlight-next-line
    @Inject(WINSTON_MODULE_PROVIDER) private readonly winstonLogger: Logger,
  ) {}

  findAll() {
    // Call Winston directly to attach additional metadata
    this.winstonLogger.info('Fetching all users', {
      action: 'findAll',
      userId: 'user-123',
    });
  }
}
```

The output includes the metadata you passed. Here's what it looks like with the JSON format.

```json
{"level":"info","message":"Fetching all users","action":"findAll","userId":"user-123"}
```

<br/>


## **A Complete Winston Configuration** {#完整的-winston-設定範例}

Here's a Winston setup I often use in real projects, with different output for development and production.

```typescript title="src/logger/winston.config.ts"
import { WinstonModuleOptions } from 'nest-winston';
import * as winston from 'winston';
import 'winston-daily-rotate-file';

// Development: colored output that's easy to read
const devFormat = winston.format.combine(
  winston.format.timestamp({ format: 'HH:mm:ss' }),
  winston.format.colorize({ all: true }),
  // highlight-start
  winston.format.printf(({ timestamp, level, message, context }) => {
    return `${timestamp} ${level} [${context}] ${message}`;
  }),
  // highlight-end
);

// Production: JSON that's easy to parse
const prodFormat = winston.format.combine(
  winston.format.timestamp(),
  winston.format.json(),
);

export const createWinstonConfig = (
  nodeEnv: string,
  logLevel: string,
): WinstonModuleOptions => {
  const isDev = nodeEnv !== 'production';

  return {
    level: logLevel,
    format: isDev ? devFormat : prodFormat,
    transports: [
      new winston.transports.Console(),

      // highlight-start
      // Only write to files in production
      ...(isDev ? [] : [
        // Keep error logs in a separate file
        new winston.transports.File({
          filename: 'logs/error.log',
          level: 'error',
        }),
        // Rotate the combined log daily
        new winston.transports.DailyRotateFile({
          filename: 'logs/app-%DATE%.log',
          datePattern: 'YYYY-MM-DD',
          maxSize: '20m',
          maxFiles: '14d',
        }),
      ]),
      // highlight-end
    ],
  };
};
```

Here’s the colored console output in development with `logLevel` set to `debug`.

```
14:30:00 info [UsersService] Fetching all users
14:30:01 debug [UsersService] Fetched 25 records
14:30:02 error [UsersService] Database connection failed
```

In production, each entry is JSON, ready for log processing.

```json
{"level":"info","message":"Fetching all users","context":"UsersService","timestamp":"2024-12-24T06:30:00.000Z"}
{"level":"error","message":"Database connection failed","context":"UsersService","timestamp":"2024-12-24T06:30:02.000Z"}
```

<br/>


## **References** {#reference}

- **[NestJS - Logger](https://docs.nestjs.com/techniques/logger)**
- **[Winston - GitHub](https://github.com/winstonjs/winston)**
- **[nest-winston - GitHub](https://github.com/gremo/nest-winston)**
- **[winston-daily-rotate-file - GitHub](https://github.com/winstonjs/winston-daily-rotate-file)**
