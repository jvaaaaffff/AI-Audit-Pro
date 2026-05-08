# Backend

This backend uses Node.js + Express and Prisma + SQLite for persistence.

Quick start:

1. Install dependencies:

```bash
cd Backend
npm install
```

2. Create the database and generate the Prisma client:

```bash
# On Windows PowerShell
$Env:DATABASE_URL='file:./dev.db'
npx prisma generate
npx prisma db push --accept-data-loss
```

3. (Optional) Import existing JSON data into the DB:

```bash
npm run db:seed
```

4. Run the dev server:

```bash
npm run dev
```

Notes:
- The project is configured to be independent: no external LLM or email APIs are called by default.
- To enable external integrations, add provider-specific environment variables and wire them in the lib modules explicitly.
