# Contributing to Xgo API Tester Lite

Thanks for your interest. This is a Joel Garland / Xgo project with a
simple rule: **ask first**.

## Ask-first, pull-request-only

1. **Ask first.** Open an issue describing what you want to change and
   wait for moelzy (Joel Garland) to say yes before writing code.
   Nobody codes on this project without asking first.
2. **Pull request only.** Approved changes arrive as a pull request from
   your fork/branch. Direct pushes to `main` are not accepted.
3. **moelzy merges.** Every pull request needs at least one approval from
   moelzy, and moelzy merges it himself. Please don't merge your own PR,
   even if checks pass.

## Ground rules

- Keep it a single local/offline `index.html`: no external scripts,
  fonts, links, trackers or network calls. This tool generates code
  only — it must never call or send API requests itself.
- Never add fields that invite real secrets, tokens or passwords.
  Auth stays placeholder-only.
- Keep honest limits in the UI and README, and the US$19 suggested price.
- Phone-first, dark terminal style, left scrolling icon rail, everything
  in line, and every button must work.
- Run the tests before opening a PR and make sure they pass:

  ```sh
  node test.js
  ```

- By contributing, you agree your contribution is licensed to
  Joel Garland / Xgo under the project licence (All Rights Reserved).
