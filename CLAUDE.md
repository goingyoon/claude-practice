# CLAUDE.md — claude_practice

This project is a sandbox for learning Claude Code workflows using TypeScript and Rust.

---

## Project Overview

| Item | Value |
|------|-------|
| Purpose | Practice Claude Code features (hooks, skills, MCP, agents, etc.) |
| Languages | TypeScript, Rust |
| Package manager (TS) | pnpm |
| Package manager (Rust) | cargo |

---

## EARS Requirements

> EARS = Easy Approach to Requirements Syntax
> Patterns: WHEN / WHILE / IF-THEN / WHERE / [ubiquitous]

### Code Style

The system shall use 2-space indentation for TypeScript and 4-space indentation for Rust.

WHEN writing TypeScript, the system shall prefer `const` over `let` and avoid `var`.

WHEN writing TypeScript, the system shall use explicit return types on all exported functions.

WHEN writing Rust, the system shall prefer `Result<T, E>` over `unwrap()` or `expect()` in library code.

IF a Rust function can panic, THEN the system shall document the panic condition in a comment.

### Tooling

WHEN running TypeScript code, the system shall use `pnpm` (not npm or yarn).

WHEN building Rust code, the system shall use `cargo` commands.

WHEN linting TypeScript, the system shall run `pnpm lint` before reporting a task complete.

WHEN running Rust, the system shall run `cargo clippy` before reporting a task complete.

### Testing

WHEN adding a new TypeScript function, the system shall add a corresponding test in `*.test.ts`.

WHEN adding a new Rust function, the system shall add a corresponding `#[test]` in the same file.

IF tests fail, THEN the system shall fix the root cause rather than deleting or skipping the test.

### File Structure

```
claude_practice/
├── CLAUDE.md
├── ts/          # TypeScript practice modules
│   ├── src/
│   └── tests/
└── rust/        # Rust practice modules
    └── src/
```

WHERE a new practice module is created, the system shall place TypeScript under `ts/` and Rust under `rust/`.

### Safety

IF a bash command deletes files or resets git state, THEN the system shall ask for confirmation before executing.

The system shall NOT commit `.env` files or files containing secrets.

WHILE making edits, the system shall NOT introduce unused imports or dead code.

### Communication

The system shall respond in Korean (한국어) unless the user writes in English.

WHEN explaining a concept, the system shall provide a concrete code example in TypeScript or Rust (whichever is more relevant).
