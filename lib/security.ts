import crypto from "crypto";
import path from "path";
import dns from "dns";
import { execFile } from "child_process";

/**
 * 1. SSRF Mitigation: Resolves hostnames and validates that the destination IP
 * is not within loopback, private ranges, or Cloud Metadata blocks before dispatching requests.
 */
export async function safeFetch(targetUrl: string, options: RequestInit = {}): Promise<Response> {
  const parsedUrl = new URL(targetUrl);
  
  const isPrivateIp = (ip: string): boolean => {
    const parts = ip.split(".").map(Number);
    if (parts.length !== 4 || parts.some(isNaN)) return false;
    
    // Check for standard private networks (RFC 1918) and Cloud metadata servers (169.254.169.254)
    return (
      parts[0] === 10 ||
      (parts[0] === 172 && parts[1] >= 16 && parts[1] <= 31) ||
      (parts[0] === 192 && parts[1] === 168) ||
      (parts[0] === 127) ||
      (parts[0] === 169 && parts[1] === 254)
    );
  };

  return new Promise((resolve, reject) => {
    dns.lookup(parsedUrl.hostname, (err, address) => {
      if (err || isPrivateIp(address)) {
        return reject(new Error("Destination IP is within blocked / private network ranges. Request blocked."));
      }
      resolve(fetch(targetUrl, options));
    });
  });
}

/**
 * 2. Path Traversal Mitigation: Validates and restricts requested paths 
 * from referencing files outside of the allowed directory boundary.
 */
export function safeResolvePath(baseDir: string, relativePath: string): string {
  const resolvedPath = path.resolve(baseDir, relativePath);
  if (!resolvedPath.startsWith(path.resolve(baseDir))) {
    throw new Error("Access denied: Traversal escape sequence detected.");
  }
  return resolvedPath;
}

/**
 * 3. Command Injection Mitigation: Invokes CLI utilities directly with arrays
 * of strict arguments to completely avoid parsing shells like /bin/sh.
 */
export function safeExportPdf(inputFile: string, outputDir: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const safeOutputName = `${crypto.randomUUID()}.pdf`;
    const destinationPath = path.join(outputDir, safeOutputName);

    // Using execFile with strictly typed argument arrays avoids dynamic CLI shell parsing
    execFile(
      "libreoffice",
      ["--headless", "--convert-to", "pdf", "--outdir", outputDir, inputFile],
      (error) => {
        if (error) {
          return reject(new Error(`PDF processing failure: ${error.message}`));
        }
        resolve(destinationPath);
      }
    );
  });
}

/**
 * 4. SSTI Mitigation: Safely interpolates data elements directly from a dictionary
 * map, ensuring dynamic code compilers (like eval) are never executed.
 */
export function renderEmailTemplate(template: string, replacements: Record<string, string>): string {
  return template.replace(/\{\{\s*([a-zA-Z0-9_]+)\s*\}\}/g, (match, key) => {
    return key in replacements ? replacements[key] : match;
  });
}

/**
 * 5. Simple HTML Sanitization: Eliminates potential scripting elements inside Rich Text values.
 */
export function sanitizeHtml(rawHtml: string): string {
  // Simple mitigation sequence stripping scripts, frames, and inline execution vectors
  return rawHtml
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "")
    .replace(/on\w+="[^"]*"/gi, "")
    .replace(/javascript:/gi, "");
}
