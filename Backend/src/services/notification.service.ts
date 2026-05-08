import { sendAuditEmail } from '../lib/mailer.js';
import { AuditInput, AuditResult, StoredLead } from '../lib/types.js';

export async function notifyLead(lead: StoredLead, input: AuditInput, result: AuditResult, publicUrl: string) {
  return sendAuditEmail(lead, input, result, publicUrl);
}