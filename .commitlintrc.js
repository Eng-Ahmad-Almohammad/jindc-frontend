// commitlint.config.js
module.exports = {
  extends: ["@commitlint/config-conventional"],
  ignores: [
    (commit) => commit.startsWith("Merge"),
  ],
  rules: {
    "type-enum": [
      2,
      "always",
      [
        "feat",
        "fix",
        "hotfix",
        "docs",
        "refactor",
        "test",
        "chore",
        "revert",
        "release",
      ],
    ],
    "type-case": [2, "always", "kebab-case"],
    "scope-case": [
      2,
      "always",
      ["kebab-case", "sentence-case", "pascal-case", "lower-case"],
    ],
    "scope-empty": [2, "never"],
    "subject-case": [
      2,
      "always",
      ["sentence-case", "start-case", "pascal-case", "upper-case"],
    ],
    "header-max-length": [2, "always", 100],
  },
};
