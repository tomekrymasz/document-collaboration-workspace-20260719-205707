import { NextRequest, NextResponse } from "next/server";
import { safeFetch } from "@/lib/security";

/**
 * SSRF Protection Sandbox Endpoint:
 * Standard integration webhook router that validates target routes securely 
 * and prohibits requests destined to resolve loopback or metadata subnets.
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const destination = body.destination;

    if (!destination) {
      return NextResponse.json({ error: "Missing request destination" }, { status: 400 });
    }

    const externalResponse = await safeFetch(destination, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ event: "document.published", timestamp: Date.now() }),
    });

    return NextResponse.json({ success: true, status: externalResponse.status });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
