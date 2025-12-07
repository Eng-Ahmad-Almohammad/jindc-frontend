# JINDC Turborepo

## Getting started

To get started, follow the following guid:

- Clone the repo
- Install dependencies from the root:

```bash
pnpm install
```

- Run the project:

```bash
pnpm dev
```

## Contributions guide

### Branch name

> NOTE: creating a branch that doesn't follow the rules bellow will cause a failure at pushing your commits

Branch name must follow the following format:

`TYPE(SCOPE)/SUBJECT`

**Segments:**

- `TYPE`: is one of the following:
  - `feat`: adding a feature
  - `fix`: fixing a bug
  - `hotfix`: fixing a critical urgent bug
  - `docs`: adding a documentation
  - `refactor`: refactoring a piece of code
  - `test`: adding test cases
  - `chore`: adding a configuration
  - `revert`: reverting a logic
  - `release`: a release branch
- `SCOPE`: a two-terms identifier for the branch that relies on the ticket ID. e.g:
  - JIRA-452
  - ABC-123
  - JINDC-4
- `SUBJECT`: a short description of the purpose of the branch following the `kebab-case` structure, it should start with a **Capital-letter word**

**Correct examples:**

- `feat/JINDC-1323-add-login-page`
- `fix/JINDC-987-null-pointer-crash`
- `chore/JINDC-45-update-readme`
- `refactor/JINDC-2025-improve-performance`

### Commit message

> NOTE: providing a commit message that doesn't follow the rules bellow will cause a failure at registering your commit

Commit message must follow the following format (exactly as the branch name except for the spaces instead of the `kebab-case`):

`TYPE(SCOPE): SUBJECT`

## Code structure
