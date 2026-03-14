# Raj Raorane Portfolio

## Overview
A personal portfolio website for Raj Raorane — a Polkadot Blockchain Academy graduate and software engineer specializing in Rust, TypeScript, and the Polkadot ecosystem.

## Project Structure
- `index.html` — Main HTML page with portfolio content (projects, lectures, education, footer)
- `style.css` — Main stylesheet
- `background.css` — Background animation styles
- `script.js` — Theme toggle and interactive features
- `background.js` — Animated tech background (canvas-based)

## Tech Stack
- Pure static HTML/CSS/JavaScript — no build system, no package manager
- Served in development via `npx serve` on port 5000

## Running the App
The workflow "Start application" runs:
```
npx --yes serve -s . -l 5000
```
This serves all static files from the project root on port 5000.

## Deployment
Configured as a **static** deployment with `publicDir: "."` — files are served directly with no build step needed.
