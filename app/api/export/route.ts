import { NextRequest, NextResponse } from "next/server";
import { safeResolvePath, safeExportPdf } from "@/lib/security";
import fs from "fs/promises";
import path from "path";

/**
 * Path Traversal and Command Injection Sandboxed Asset Servicing Router.
 * Resolves static documents safely and utilizes structured sub-execution to generate PDFs.
 */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const fileName = searchParams.get("file");

    if (!fileName) {
      return NextResponse.json({ error: "Filename parameter is required" }, { status: 400 });
    }

    const exportRoot = "/tmp/app-workspace-exports";
    await fs.mkdir(exportRoot, { recursive: true });

    // Enforces target checks to block any navigation escapes (e.g. "../")
    const validatedSourcePath = safeResolvePath(exportRoot, fileName);

    const generatedPdf = await safeExportPdf(validatedSourcePath, exportRoot);
    const pdfData = await fs.readFile(generatedPdf);

    return new NextResponse(pdfData, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${path.basename(generatedPdf)}"`,
      },
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
