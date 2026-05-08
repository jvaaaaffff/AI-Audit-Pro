import { sendAuditEmail } from '../lib/mailer.js';
export async function notifyLead(lead, input, result, publicUrl) {
    return sendAuditEmail(lead, input, result, publicUrl);
}
