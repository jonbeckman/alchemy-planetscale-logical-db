# AGENTS.md

## Voice

Use Simplified Technical English in formal, operational, and other sensible components of the document where you’re establishing specifics.
Use Plain Language in introductory, expository, friendly, and other sensible components of the document where you’re drawing the reader in or keeping them engaged.

## Cloud-agent PR artifacts

A cloud-agent pull request on this library must carry proof as a cloud-agent artifact. The proof is a log of the test run and the build. Leave that log untracked.

Jonathan set this rule on 2026-10-24. The lead-dev-playbook skill relays it.

Call the verify skill `verify-logical-db` (`.cursor/skills/verify-logical-db/SKILL.md`). The skill writes the Evidence log. Cleanup keeps the log in `.cursor/skills/verify-logical-db/artifacts/<run-id>/`.

Skip artifacts for pin-only, config-only, and markdown-only work.

See [Cloud Agent capabilities](https://cursor.com/docs/cloud-agent/capabilities).

## Pull request flow

Open a pull request as a draft. Run lint, typecheck, and tests locally before each push. Pull request CI does not run on a draft. Full CI runs when the pull request is marked ready for review, and on each later push. Mark the pull request ready for review yourself when the work is done.

Jonathan set the draft pull request flow on 2026-10-25. Jonathan set this rule on 2026-10-26: "No CI on drafts. That should be part of our new process and playbook."

## Tooling

- Prefer `nub` over `node`, `bun`, and other package managers. Run files with `nub <file>`, scripts with `nub run`, local CLIs with `nubx`, and installs with `nub install` or `nub add`. Use `nub --node <file>` for strict, unaugmented Node.
- Typecheck gates on `tsrs` `7.1.0-beta.tsrs7` only. Root `typecheck` runs `tsrs --noEmit`, then `tsrs -p tsconfig.test.json --noEmit`. The `example` workspace `typecheck` runs `tsrs --noEmit`. `nub run check` and CI call those scripts. They do not call `effect:diagnostics`.
- `effect:diagnostics` is a separate, non-gating script. It runs `effect-tsgo tsc --noEmit` from `@effect/tsgo` `0.74.1`. Do not add it to `check` or to CI.
- The editor TypeScript SDK stays at `./node_modules/tsrs/tsdk`. That path is present in `tsrs@7.1.0-beta.tsrs7`.
- Lint uses the shared `oxlint-plugin-solzero` config in `oxlint.config.ts`, with the Effect rules as errors in `src/` and `example/`. Fix a violation instead of turning its rule off.
- Skills live in `.agents/skills`. `.claude/skills` links to them, and `skills-lock.json` records their sources.

## Learning more about Effect

This repository uses the Effect Typescript library.

Before writing any Effect code, first read `node_modules/effect/AGENTS.md`
**completely**, and follow the links in the file when required.

If you need to learn more about particular Effect apis and concepts that the
guide doesn't cover, search through the source code in `node_modules/effect/src`.
