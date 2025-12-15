# 🧠 Code Conventions

[🏠 Home Page](../README.md)

## Naming rules

- Files: `kebab-case`
- Directories: `kebab-case`
- Types & Interfaces: `PascalCase`
- Constants: `PascalCase`
- Hooks: `useCamelCase`
- Pages and Layouts' Components: `PascalCase`
- Enums:
  - Enum name: `PascalCase`
  - Enum value: `UPPER_SNAKE_CASE`

## Files rules

- The exported component **MUST** have the same name as its file's name

- File size **MUST** have less than 300 lines of code. Otherwise, split the code into readable pieces

- **Never** place types or constants inside the component's file or its body, always move them out to their dedicated directories (modules) or packages

- Whenever we create a new file, we export everything inside it using `export` **NOT** `export default`. We do that so we can have clean absolute imports

- Every directory in the repo **MUST** be a module with an `index.ts` file inside it that exports all files as: `export * from "./example";`

- **Never** use relative imports (e.g: `import { Example } from "../../example";`), always use absolute imports (e.g.: `import { Example } from "@workspace/types";`)

[⬅️ Previous Page](./code-structure.md) \_\_\_ [Next Page ➡️](./translations.md)
