# Grade Checker

[![release](https://img.shields.io/github/v/release/j4mesim/grading.svg)](https://github.com/j4mesim/grading/releases)
[![license](https://img.shields.io/github/license/j4mesim/grading.svg)](LICENSE)
[![CI](https://github.com/j4mesim/grading/actions/workflows/ci.yml/badge.svg)](https://github.com/j4mesim/grading/actions/workflows/ci.yml)

A mobile-first grading tool for teachers. Enter scores for your class roster assignment by assignment, see a summary with the class average, and copy all grades to your clipboard in one tap.

**Live app:** [grading.j4mesmcdonald.workers.dev](https://grading.j4mesmcdonald.workers.dev/)

## Limitations

- **One browser on one device.** Grades are kept only in its `localStorage`. There is no sync, backup or account.
- **Clearing the browser's data deletes every grade.** Copy them out first.
- **One class roster.**
- **No automated tests.** CI only checks types and lint.

## Features

- Manage a class roster (add/remove students)
- Name an assignment, set max points, and tap through each student's score
- Progress bar while grading so you can see how far you are
- Summary view: class average, graded vs. missing count, per-student breakdown
- Copy grades to clipboard as plain text (paste straight into a spreadsheet or email)
- Resume an in-progress grading session if you close the tab

**No account, no server.** All data lives in your browser's `localStorage` — nothing leaves your device.

## Stack

- [SvelteKit](https://kit.svelte.dev/) + Svelte 5
- Deployed to [Cloudflare Workers](https://workers.cloudflare.com/) via `@sveltejs/adapter-cloudflare`

## Running locally

```sh
bun install
bun run dev
```

## Deploying

```sh
bun run build
bunx wrangler deploy
```
