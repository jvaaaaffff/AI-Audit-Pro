export async function sendAuditEmail(lead, input, result, publicUrl) {
    // Email sending via external providers removed to keep this project
    // fully independent. This function is now a no-op that returns
    // a disabled-sending response. If you later want to enable
    // transactional email, re-add a provider integration behind
    // an explicit feature flag or environment variable.
    return { sent: false, disabled: true };
}
