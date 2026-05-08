import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
export async function connectDB() {
    try {
        await prisma.$connect();
        console.log('Database connected');
    }
    catch (err) {
        console.error('Database connection error', err);
        throw err;
    }
}
export async function createReport(report) {
    const created = await prisma.report.create({
        data: {
            input: JSON.stringify(report.input),
            result: JSON.stringify(report.result),
        },
    });
    return {
        id: created.id,
        createdAt: created.createdAt.toISOString(),
        input: JSON.parse(created.input),
        result: JSON.parse(created.result),
    };
}
export async function listReports() {
    const rows = await prisma.report.findMany({ orderBy: { createdAt: 'desc' }, include: { lead: true } });
    return rows.map((r) => ({
        id: r.id,
        createdAt: r.createdAt.toISOString(),
        input: JSON.parse(r.input),
        result: JSON.parse(r.result),
        lead: r.lead
            ? {
                email: r.lead.email,
                company: r.lead.company ?? undefined,
                role: r.lead.role ?? undefined,
                teamSize: r.lead.teamSize ?? undefined,
                createdAt: r.lead.createdAt.toISOString(),
            }
            : undefined,
    }));
}
export async function getReport(id) {
    const r = await prisma.report.findUnique({ where: { id }, include: { lead: true } });
    if (!r)
        return null;
    return {
        id: r.id,
        createdAt: r.createdAt.toISOString(),
        input: JSON.parse(r.input),
        result: JSON.parse(r.result),
        lead: r.lead
            ? {
                email: r.lead.email,
                company: r.lead.company ?? undefined,
                role: r.lead.role ?? undefined,
                teamSize: r.lead.teamSize ?? undefined,
                createdAt: r.lead.createdAt.toISOString(),
            }
            : undefined,
    };
}
export async function attachLead(reportId, lead) {
    await prisma.lead.upsert({
        where: { id: reportId },
        update: {
            email: lead.email,
            company: lead.company ?? null,
            role: lead.role ?? null,
            teamSize: lead.teamSize ?? null,
            createdAt: new Date(lead.createdAt),
            reportId,
        },
        create: {
            id: reportId,
            email: lead.email,
            company: lead.company ?? null,
            role: lead.role ?? null,
            teamSize: lead.teamSize ?? null,
            createdAt: new Date(lead.createdAt),
            reportId,
        },
    });
    const report = await prisma.report.findUnique({ where: { id: reportId }, include: { lead: true } });
    if (!report)
        return null;
    return {
        id: report.id,
        createdAt: report.createdAt.toISOString(),
        input: report.input,
        result: report.result,
        lead: report.lead
            ? {
                email: report.lead.email,
                company: report.lead.company ?? undefined,
                role: report.lead.role ?? undefined,
                teamSize: report.lead.teamSize ?? undefined,
                createdAt: report.lead.createdAt.toISOString(),
            }
            : undefined,
    };
}
