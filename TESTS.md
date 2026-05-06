# Tests

## Backend Audit Engine

- `Backend/src/lib/auditEngine.test.ts`
- Covers Cursor downgrades, ChatGPT consolidation, API-spend review cases, generic overspend, and the zero-savings happy path.
- Run with `cd Backend && npm test`.

## Validation Used in This Workspace

- `cd Frontend && npm run lint`
- `cd Frontend && npm run build`
- `cd Backend && npm run lint`
- `cd Backend && npm run build`
- `cd Backend && npm test`
