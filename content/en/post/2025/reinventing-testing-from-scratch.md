---
title: 'Implementing a testing framework from scratch: Hope project practice record'
date: 2025-07-16 19:33:26+08:00
draft: false
author: ''
tags:
- Tech
- Testing
categories:
- Blog
series:
- Blog
description: An engineering record that records how to implement the JavaScript unit testing framework Hope from scratch, covering core content such as design motivation, module division, hook mechanism, execution sequence, and architectural thinking.
featured: false
toc: true
---
# Implement a testing framework from scratch: Hope project practice record

## Origin

Why implement a testing framework yourself?

> Read ["Reinventing the Wheel Series (1): Unit Testing Framework"](https://ramsayleung.github.io/zh/post/2025/reinvent_unit_test/). This project is the practice of this article. Because I have also used Jest and Mocha and understand the functions of these two test frameworks, I tried to implement a new test framework myself, which did not solve other pain points. In order to learn js code and CLI architecture.

## Project directory structure overview

```
hope-test/
├── src/
│   ├── hope.ts      // core test framework
│   └── pray.ts      // command-line interface
├── tests/           // test cases
├── package.json
```

- `hope.ts`: The core of the test framework, responsible for test registration, hook execution, assertions, error classification and other logic
- `pray.ts`: CLI entry, responsible for parameter parsing, result display, and report generation

## Core Design Concept

### Hope class

Core attributes include:

- `suites`: complete test suite tree structure
- `currentSuite`: the suite currently being registered
- `passes/fails/errors`: Execution result classification

### Test registration mechanism

The basic form of registering a test case in a test file is as follows:

```ts
import { test } from "../src/hope";
test("my first test", () => {
  // some logic
});
```

These registration codes are executed "when the module is loaded", and Hope will register the test information into `currentSuite.tests`.

### Suite nesting and tree structure

```ts
describe("Suite A", () => {
  test("Test A1", () => {});

  describe("Suite B", () => {
    test("Test B1", () => {});
  });
});
```

This structure ultimately forms a tree:

```
root
├── Suite A
│   ├── Test A1
│   └── Suite B
│       └── Test B1
```

### Hook system and execution sequence

Supports four hooks: `beforeAll`, `beforeEach`, `afterEach`, `afterAll`

Execution sequence:

```text
A beforeAll
A beforeEach
Test A1
A afterEach
B beforeAll
A beforeEach
B beforeEach
Test B1
B afterEach
A afterEach
B afterAll
A afterAll
```

> The beforeEach hook will be executed from the parent to the child. The specific code for collecting hooks is a while loop that continuously collects from the parent node.
> Special note: The execution order of `afterEach` is reversed, so `reverse()` is required

## 📂 CLI module (pray.ts)

- Use `minimist` to parse command line arguments
- Determine the output mode (terse/JSON/future HTML) based on parameters

## Error handling mechanism

The framework distinguishes between two types of errors:

| Classification | Description | Example |
| ------- | -------- | ------------------- |
| `fail` | Assertion failed | `assert(false)` |
| `error` | Exception interrupt | `throw new Error()` |

> The runHooks method does not handle the exception, and the exception will be caught by try...catch in `runSuite()`.

## life cycle

```
[load tests] => [register describe/test] => [build suite tree]
         ↓
     [hope.run()]
         ↓
[runSuite recursively: beforeAll → tests → afterAll at each level]
         ↓
  [generate report: console/json]
```

## Summary

I have read this article a hundred times without actually writing one myself.
