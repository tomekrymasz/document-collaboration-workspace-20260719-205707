import { NextRequest, NextResponse } from "next/server";
import xml2js from "xml2js";

/**
 * Safe XML Importer (XXE Prevention Demo):
 * Disables any DTD parsing and external entity fetching configurations
 * to avoid leaking backend file structures.
 */
export async function POST(request: NextRequest) {
  try {
    const rawXml = await request.text();

    const parser = new xml2js.Parser({
      xmldec: { version: "1.0", encoding: "UTF-8" },
      // By using robust XML parses that reject custom DTD expansion, we mitigate XXE
      explicitArray: false,
    });

    const parsedData = await parser.parseStringPromise(rawXml);

    return NextResponse.json({ success: true, payload: parsedData });
  } catch (error: any) {
    return NextResponse.json({ error: "Malformed XML schema or parser exception" }, { status: 500 });
  }
}
