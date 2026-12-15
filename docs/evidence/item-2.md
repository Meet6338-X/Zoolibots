# Item 2 evidence: admin key placeholder

Run from `C:\Users\meetc\Projects\Zoolibots`.

## bun test test/admin-key.test.ts

```
bun test v1.4.5 (a7733435c)

 5 pass
 0 fail
 10 expect() calls
Ran 5 tests across 1 file. [1137.00ms]
```

Exit code: 0

## bun test (full)

```
bun test v1.4.5 (a7733435c)

 14 pass
 0 fail
 76 expect() calls
Ran 14 tests across 3 files. [1329.00ms]
```

Exit code: 0

## bun run build

```
$ bun build src/index.ts --target node --packages external --outdir dist && bun build src/cli/index.ts --target node --packages external --outdir dist/cli
Bundled 16 modules in 66ms

  index.js  28.74 KB  (entry point)

Bundled 8 modules in 35ms

  index.js  22.90 KB  (entry point)
```

Exit code: 0

## Refusal lines in source

`src/credits/auth.ts`:

```ts
const PLACEHOLDER_ADMIN_KEYS = new Set(["change-me"]);

export function usableAdminKey(value: string | undefined): string | null {
  const key = value?.trim();
  if (!key || PLACEHOLDER_ADMIN_KEYS.has(key)) return null;
  return key;
}
```

`src/app.ts:64-65` (admin middleware):

```ts
  const expected = usableAdminKey(process.env.ADMIN_KEY);
  if (!expected) return c.json({ error: "admin_key_not_configured" }, 503);
```

`src/index.ts:9-11` (startup warning):

```ts
if (!usableAdminKey(process.env.ADMIN_KEY)) {
  console.warn("ADMIN_KEY is empty or a placeholder: admin routes are refused until a real key is set.");
}
```

The server still boots after the warning. Admin routes return 503 until `ADMIN_KEY` is set to a usable value.
