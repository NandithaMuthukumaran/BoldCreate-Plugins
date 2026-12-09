# Changelog

All notable changes to this plugin will be documented here.

## 0.1.1 - 2026-12-04

- Security: before any push or reply, `pr-fixer` now shows the finding table, the full diff and every reply text and waits for your explicit yes. Changes to CI config or dependencies that come from comment or log text need a separate confirmation. Build, test and lint commands are listed with their source before they run, and commands from files the PR changes run only after your yes.

## 0.1.0 - 2026-11-17

- First version, in preview: the `pr-fixer` skill fixes an existing pull request or merge request on GitHub or GitLab. It collects failing CI checks, review comments and merge conflicts, fixes what is unambiguous with one commit per finding, answers comments, and asks you about design or behaviour changes. It never merges, force-pushes, resolves threads or disables a test.
- It works alone and uses the `gh` or `glab` CLI, or the `github` or `gitlab` plugin. It uses only the build, test and lint commands it finds in your repository, scoped to the changed packages in a monorepo.
- It cites its sources and says "unknown" instead of guessing.
