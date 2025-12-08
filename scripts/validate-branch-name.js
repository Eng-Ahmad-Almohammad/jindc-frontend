const { execSync } = require("child_process");

// Define regex for valid branch naming
const branchNameRegex =
  /^(feat|fix|hotfix|docs|refactor|test|chore|revert|release)\/((DOS|JINDC))-\d+-[a-z0-9-]+$/;

// Get the current branch name
const currentBranch = execSync("git branch --show-current", {
  encoding: "utf-8",
}).trim();

if (!branchNameRegex.test(currentBranch)) {
  console.error(`
❌ Invalid branch name: "${currentBranch}"
Branch names must follow the convention [Only English letters and numbers are allowed]:
  <TYPE>/<(JINDC|DOS)>-[digits]-<short-description>

Examples:
  - feat/JINDC-123-add-user-profile
  - fix/DOS-456-fix-login-error
  - hotfix/JINDC-563-fix-breaking-bug
  - release/DOS-789-v1.0.0

Please rename your branch and try again.
  `);
  process.exit(1); // Exit with an error code
}

console.log("✅ Branch name is valid!");
