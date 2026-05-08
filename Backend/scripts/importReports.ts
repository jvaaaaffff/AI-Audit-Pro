import { promises as fs } from 'node:fs';
import path from 'node:path';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const dataPath = path.resolve(process.cwd(), 'data', 'reports.json');
  try {
    const raw = await fs.readFile(dataPath, 'utf8');
    const parsed = JSON.parse(raw);
    const reports = parsed.reports ?? [];

    const existing = await prisma.report.count();
    if (existing > 0) {
      console.log('Database already has reports, skipping import.');
      return;
    }

    for (const r of reports.reverse()) {
      const created = await prisma.report.create({
        data: {
          id: r.id,
          createdAt: new Date(r.createdAt),
          input: JSON.stringify(r.input),
          result: JSON.stringify(r.result),
        },
      });

      if (r.lead) {
        await prisma.lead.create({
          data: {
            id: r.id,
            email: r.lead.email,
            company: r.lead.company ?? null,
            role: r.lead.role ?? null,
            teamSize: r.lead.teamSize ?? null,
            createdAt: new Date(r.lead.createdAt),
            report: { connect: { id: created.id } },
            reportId: created.id,
          },
        });
        // ensure report points to the lead
        await prisma.report.update({ where: { id: created.id }, data: { leadId: created.id } });
      }
    }

    console.log('Import complete:', reports.length, 'reports imported.');
  } catch (err) {
    console.error('No data file found or import failed:', err.message ?? err);
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
