import type { RequestInput } from "@/lib/validate";

// Server-only. The real Towbook call is not implemented yet: the API shape is
// unverified (task T6, needs owner's credentials/docs). Until then this reports
// "not configured" so the route falls back to emailing dispatch.
export class TowbookUnavailable extends Error {}

export async function createTowbookCall(input: RequestInput): Promise<{ callId: string }> {
  if (!process.env.TOWBOOK_API_KEY || !process.env.TOWBOOK_BASE_URL) {
    throw new TowbookUnavailable("Towbook not configured");
  }
  void input;
  // TODO(T6/T7): map input to Towbook's call-creation payload once verified.
  throw new TowbookUnavailable("Towbook integration not implemented");
}
