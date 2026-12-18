# Commit this revision

Keep a copy of any local edits before replacing files. Copy the revised src files into your existing Prac5_22142124 folder. Use the repository working copy containing your existing practicals, not the outer subject folder.

From your repository root, inspect the changes before staging:

```bash
git status
git diff -- Prac5_22142124/src
```

If Practical 5 is already tracked, this descriptive commit records the actual revision:

```bash
git add Prac5_22142124/src/App.jsx Prac5_22142124/src/components
git diff --cached --stat
git commit -m "Refactor Practical 5 product components" -m "Name the card conditions, expand the product data and statistics markup, and group each product list in a labelled section. Preserve the supplied stylesheet and existing exercise behaviour."
git push origin main
```

If this is the first addition of Practical 5, also stage its required project files before that commit:

```bash
git add Prac5_22142124/index.html Prac5_22142124/package.json Prac5_22142124/package-lock.json Prac5_22142124/vite.config.js Prac5_22142124/.gitignore Prac5_22142124/src
```

For that first addition, use a message describing an addition rather than a refactor, for example `Add Practical 5 React product directory`. Check the complete staged diff so any unrelated previously staged changes are not included unintentionally.

Notes can be committed separately after review. Keep existing commits; this package does not recreate a development history.
