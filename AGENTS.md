# Project guide

## Project overview

Mastermind (Fekr Bekr) is a React 18 and TypeScript game built with Create React App. The same web app is packaged for Android with Capacitor. The UI is Persian-language and styled with styled-components.

## Structure

- `src/App.tsx` owns the menu/game screen switch and selected difficulty.
- `src/components/main-menu/` contains difficulty selection, game start, help, and the Android exit action.
- `src/components/game/` contains the game board, guess entry, feedback, scoring, and replay flow.
- `src/components/help-modal/` contains the shared game instructions modal.
- `src/utils/` contains color/model definitions, random selection, score calculation, and localStorage best scores.
- `android/` contains the Capacitor Android project; `public/` and `src/assets/` contain app imagery.

## Development

- Install locked dependencies with `npm ci`.
- Run the web development server with `npm start` (Create React App, port 3000).
- Build the web app with `npm run build`.
- Run tests with `npm test -- --watchAll=false`.
- Keep TypeScript strictness and the existing package lockfile. Do not run Capacitor Android sync/build unless the task concerns Android packaging.

## Feature and review workflow

- Implement every new feature on its own branch. Do not implement feature work directly on `main` or `master`, or combine unrelated features on one branch.
- Name branches descriptively, using `feature/<short-description>` for features and an appropriate prefix such as `fix/` for bug fixes.
- When a feature is complete, push its branch and open a GitHub Pull Request targeting the repository's default branch. Send the user the Pull Request link for review; do not merge it unless the user explicitly asks.
- If branch creation, pushing, or opening a Pull Request is unavailable, report the blocker and provide the branch/changes for the user rather than claiming a request was sent.
- Before editing, inspect `git status` and preserve existing user changes. Do not overwrite unrelated work.

## Implementation notes

- Keep game rules and scoring in `src/utils/` where practical, and keep presentation in the corresponding component and styles files.
- Difficulty currently changes only the number of attempts (10/8/6); the secret contains four distinct colors selected from six.
- Best scores are stored per difficulty in browser `localStorage` under `mastermind-best-score`.
- Existing game logic is concentrated in `Game.tsx`; take care with nested state updates and stale mutations when changing it.
- There is no dedicated unit test directory visible in the project. Add or update tests when behavior changes, and run the relevant checks.
