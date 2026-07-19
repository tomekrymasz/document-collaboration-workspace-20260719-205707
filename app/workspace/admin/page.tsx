import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function AdminPage() {
  const session = await getSession();
  if (session?.role !== "ADMIN") {
    // Standard role-based access check
    return (
      <div className="p-6 bg-red-50 border border-red-200 text-red-800 rounded">
        Access Denied: Administrative permissions are required to view system auditing tools.
      </div>
    );
  }

  // Raw SQL Mitigation Showcase:
  // Using parameterized values via Prisma queryRaw avoids any SQLi vulnerabilities.
  const inputScopeName = "MEMBER";
  const systemUsers = await db.$queryRaw`SELECT id, email, role FROM "User" WHERE role = ${inputScopeName}`;

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 font-mono">Platform Admin Panel</h1>
        <p className="text-slate-500 mt-2">Active server-side diagnostics and system queries.</p>
      </div>

      <div className="bg-white border rounded-lg shadow-sm p-6">
        <h3 className="font-semibold text-slate-800 mb-4">Diagnostic SQL Isolation Query</h3>
        <p className="text-xs text-slate-400 mb-4">
          Executing parameterized query: <code className="bg-slate-100 p-1 rounded font-mono">SELECT id FROM User WHERE role = ?</code>
        </p>
        <div className="space-y-2">
          {Array.isArray(systemUsers) && systemUsers.map((user: any) => (
            <div key={user.id} className="flex justify-between border-b pb-2 text-sm font-mono">
              <span className="text-blue-600">{user.email}</span>
              <span className="bg-slate-100 px-2 py-0.5 rounded text-xs">{user.role}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
