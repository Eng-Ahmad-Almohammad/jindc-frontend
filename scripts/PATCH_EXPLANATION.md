# Understanding PNPM Patches - Simple Explanation

## What is a Patch?

A **patch** is like a "correction" file that tells pnpm: _"When you install flexmonster, fix this bug in the code before using it."_

Think of it like:

- 📦 You buy a book (flexmonster package)
- 📝 You find a typo on page 5
- 🔧 You write a note with the correction (the patch file)
- ✅ Everyone who uses your copy of the book gets the correction automatically

---

## Files Involved

1. **`patches/flexmonster@2.9.120-1.patch`** - The correction file (saved in your repo)
2. **`package.json`** - Has this section that tells pnpm to use the patch:
   ```json
   "pnpm": {
     "patchedDependencies": {
       "flexmonster@2.9.120-1": "patches/flexmonster@2.9.120-1.patch"
     }
   }
   ```

---

## For Your Team Members (When They Pull Your Code)

### ✅ **They DON'T need to do anything special!**

1. They pull your code (gets the patch file)
2. They run: `pnpm install`
3. **pnpm automatically applies the patch** ✨
4. They continue working - everything works!

**No scripts to run. No manual steps. Just `pnpm install` like normal!**

---

## When Installing New Packages

### ✅ **The patch still works automatically!**

When you run:

```bash
pnpm add some-new-package
# or
pnpm install
```

What happens:

1. pnpm installs the new package
2. pnpm **also** automatically applies the flexmonster patch (because it's in `package.json`)
3. Everything works

**You don't need to run the fix script again!** The script was only needed **once** to create the patch file.

---

## When Do You Need to Run the Script Again?

### Only in these cases:

1. **If Flexmonster updates to a new version:**
   - Example: `2.9.120-1` → `2.9.121`
   - You need to:

     ```bash
     # 1. Update the package
     pnpm update flexmonster

     # 2. Run the fix script again
     node scripts/fix-flexmonster-utf8.js

     # 3. Create a new patch
     pnpm patch flexmonster
     # (follow the instructions it gives you)

     # 4. Delete old patch file
     rm patches/flexmonster@2.9.120-1.patch
     ```

2. **If the patch gets corrupted or doesn't work:**
   - Delete the patch
   - Run the script again
   - Create a new patch

### But for normal development? **Never!** ✅

---

## How It Works (Step by Step)

### First Time Setup (What You Just Did):

```
1. You run: node scripts/fix-flexmonster-utf8.js
   → Fixes the bug in node_modules

2. You run: pnpm patch flexmonster
   → Creates patches/flexmonster@2.9.120-1.patch

3. pnpm automatically updates package.json
   → Adds the patch configuration

4. You commit both files:
   → patches/flexmonster@2.9.120-1.patch
   → package.json (with patchedDependencies)
```

### Every Time Someone Installs (Automatic):

```
1. Developer runs: pnpm install
2. pnpm installs flexmonster from npm
3. pnpm sees patchedDependencies in package.json
4. pnpm reads the patch file
5. pnpm automatically applies the fix to flexmonster
6. Developer continues - everything works!
```

---

## Example Scenarios

### Scenario 1: New Team Member Joins

```
New developer:
1. git clone <repo>
2. pnpm install
3. ✅ Done! Patch applied automatically
```

### Scenario 2: You Install a New Package

```
You:
1. pnpm add axios
2. ✅ flexmonster patch still applied automatically
```

### Scenario 3: CI/CD Build

```
CI/CD:
1. git clone <repo>
2. pnpm install --frozen-lockfile
3. ✅ Patch applied automatically
4. Build succeeds
```

### Scenario 4: Flexmonster Updates (Rare)

```
You:
1. pnpm update flexmonster  # Version changes
2. ❌ Old patch doesn't work anymore
3. Run: node scripts/fix-flexmonster-utf8.js
4. Run: pnpm patch flexmonster
5. Commit new patch file
6. ✅ Everyone gets the new patch automatically
```

---

## Key Points to Remember

✅ **Team members:** Just `pnpm install` - that's it!

✅ **Installing new packages:** No extra steps needed - patch still works

✅ **Daily development:** Forget the patch exists - it works automatically

❌ **Don't delete** the `patches/` folder or the patch file

❌ **Don't modify** `package.json`'s `patchedDependencies` section manually

✅ **Commit the patch file** - it's important for your team

---

## Summary

| Situation              | What to Do                       |
| ---------------------- | -------------------------------- |
| Team member pulls code | `pnpm install` (automatic)       |
| Installing new package | `pnpm add <package>` (automatic) |
| Normal development     | Nothing! (automatic)             |
| Flexmonster updates    | Re-run script + create new patch |
| CI/CD build            | `pnpm install` (automatic)       |

**The patch is like an automatic correction that pnpm applies every time it installs dependencies. Once created, it works forever (until the package updates).**
