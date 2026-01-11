/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require("fs");
const path = require("path");

// Find all instances of flexmonster.full.js in node_modules
function findFlexmonsterFiles(rootDir) {
  const files = [];

  // Standard location
  const standardPath = path.join(
    rootDir,
    "node_modules",
    "flexmonster",
    "flexmonster.full.js",
  );
  if (fs.existsSync(standardPath)) {
    files.push(standardPath);
  }

  // PNPM store location (.pnpm/flexmonster@*/node_modules/flexmonster/flexmonster.full.js)
  const pnpmDir = path.join(rootDir, "node_modules", ".pnpm");
  if (fs.existsSync(pnpmDir)) {
    try {
      const entries = fs.readdirSync(pnpmDir);
      for (const entry of entries) {
        if (entry.startsWith("flexmonster@")) {
          const flexmonsterPath = path.join(
            pnpmDir,
            entry,
            "node_modules",
            "flexmonster",
            "flexmonster.full.js",
          );
          if (fs.existsSync(flexmonsterPath)) {
            files.push(flexmonsterPath);
          }
        }
      }
    } catch (error) {
      // Ignore read errors
    }
  }

  return files;
}

const rootDir = path.join(__dirname, "..");
const filesToFix = findFlexmonsterFiles(rootDir);

if (filesToFix.length === 0) {
  console.error("Flexmonster file not found in node_modules");
  process.exit(1);
}

// Fix all instances
let fixedCount = 0;
for (const filePath of filesToFix) {
  try {
    // Read as raw bytes
    const buffer = fs.readFileSync(filePath);
    // Force UTF-8 decoding (invalid sequences are replaced)
    const fixedContent = buffer.toString("utf8");
    // Write back as valid UTF-8
    fs.writeFileSync(filePath, fixedContent, "utf8");
    fixedCount++;
  } catch (error) {
    console.warn(`Warning: Could not fix ${filePath}:`, error.message);
  }
}

console.log(`✔ ${fixedCount} flexmonster.full.js file(s) normalized to UTF-8`);

// Clear Next.js cache to ensure the fix is picked up
const nextCacheDir = path.join(__dirname, "..", ".next");
if (fs.existsSync(nextCacheDir)) {
  try {
    fs.rmSync(nextCacheDir, { recursive: true, force: true });
    console.log("✔ Next.js cache cleared (.next directory removed)");
  } catch {
    // Ignore errors - cache might be locked if dev server is running
    // User will need to restart the dev server
  }
}
