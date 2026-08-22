# Quality

Quality passes when code is formatted, linted,
type-checked, free of dead code, and builds cleanly.

Run everything at once:

```sh
npm run qualitycheck
```

It runs every check, in sequence and keeps going even if one fails,
so all the problems show up in one pass instead of one at a time.

> [!NOTE]
> A `pre-push` hook runs `verify` automatically
> via Lefthook, no separate setup is needed.

## Formatting

Prettier handles spacing, quotes, and other style
details across TypeScript, CSS, JSON, and Markdown.

Don't fix these by hand:

```sh
npm run format
```

## Linting

ESLint catches real bugs that Prettier
won't and also lints Markdown files.

Most issues can be fixed automatically:

```sh
npm run lint:fix
```

## Styles

Stylelint checks CSS with `stylelint-config-standard`. CSS Modules
are exempt from the standard kebab-case class naming rule, since
their classes are accessed as JS properties, so camelCase is the
natural convention there. Plain CSS files still use kebab-case.

```sh
npm run stylelint:fix
```

## Type checking

```sh
npm run typecheck
```

This runs `tsc -b`, which builds the project's TypeScript
references. Plain `tsc --noEmit` won't work here since the root
`tsconfig.json`only declares references and has no files of its own.

There's no auto-fix.

## Dead code

Knip flags unused files, exports, and dependencies:

```sh
npm run knip
```

No auto-fix here either. If it flags something,
either delete it or confirm it's a false positive.

## CI

CI runs the same checks on every push and PR to `main` and `dev`,
gated to when the relevant files change, plus a production
build to catch anything the individual checks miss.

Running `verify` locally means catching problems before
CI does, instead of waiting on a check to fail.
