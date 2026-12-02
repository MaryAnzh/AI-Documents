# AI development log

Model mistakes: what happened, how it was caught, how it was fixed.

## Phase 1: `npm create vite` arguments not passed

- **What happened:** The command `npm create vite@latest apps/web -- --template react-ts` failed in PowerShell with `EUNKNOWNCONFIG` ("Unknown cli flag: --template"). The model explained the failure as a known Windows PowerShell 5.1 issue that drops the `--` separator. This was stated as fact without verification. The root cause is still unconfirmed, and the command syntax matches the official Vite documentation.
- **How it was caught:** The user asked whether the explanation had been verified. It had not: there was no command output and no check of the documentation or the environment.
- **How it was fixed:** Used `npx create-vite@latest apps/web --template react-ts` instead. It worked: the project was scaffolded in `apps/web` with React and TypeScript. The `--template` arguments reached `create-vite` directly.
- **Lesson:** Present unverified causes as hypotheses. Ask for diagnostic output (`npm -v`, `$PSVersionTable.PSVersion`, `npm config list`) before stating a root cause.

## Phase 1: dependency conflicts from unverified peer dependencies

- **What happened:** I suggested pinning `typescript@~6.0.3` in the root install without checking the peer dependency ranges of the packages being installed. `madge@8.0.0` declares an optional peer `typescript@^5.4.4`, which conflicts with TypeScript 6. The earlier `ERESOLVE` error came from `@eslint/js` being installed without a version, which resolved to 10.x and conflicted with `eslint@^9`. I first gave the fix without checking the npm resolution report.
- **How it was caught:** The user ran the commands and pasted the `ERESOLVE` output. Each report named the conflicting package and version.
- **How it was fixed:** Pinned `@eslint/js@^9`, then chose to use TypeScript 5.9 across the project so that `madge` and `typescript-eslint` both resolve. Pending: the user runs the install and confirms that it succeeds.
- **Lesson:** Before pinning a version, check the peer dependencies of every package in the same install (`npm view <pkg> peerDependencies`). Read the `ERESOLVE` report before proposing a fix.
