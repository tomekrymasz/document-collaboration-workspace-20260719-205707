import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";
import Link from "next/link";
import { FileText, Database, ShieldAlert, Users } from "lucide-react";

export default async function WorkspaceDashboard() {
  const session = await getSession();
  
  // High-fidelity overview queries for user interface metrics
  const documentCount = await db.document.count({
    where: { ownerId: session?.id }
  });
  
  const teamCount = await db.team.count({
    where: { members: { some: { userId: session?.id } } }
  });

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Dashboard Hub</h1>
        <p className="text-slate-500 mt-2">Manage your documents, system API structures, and security settings.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-blue-50 rounded-lg text-blue-600">
            <FileText className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-sm text-slate-500">Total Documents</h3>
            <p className="text-2xl font-bold text-slate-900">{documentCount}</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-indigo-50 rounded-lg text-indigo-600">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-sm text-slate-500">Workspace Teams</h3>
            <p className="text-2xl font-bold text-slate-900">{teamCount}</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-amber-50 rounded-lg text-amber-600">
            <Database className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-sm text-slate-500">Node Status</h3>
            <p className="text-2xl font-bold text-slate-900">Active</p>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900 mb-4">Core System Alerts</h2>
        <div className="border border-amber-200 bg-amber-50 rounded p-4 flex gap-3">
          <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div className="text-sm text-amber-800">
            <strong>Security Boundary Warning:</strong> Webhook pipelines running externally must point 
            only to verified static endpoints to respect target SSRF security configurations.
          </div>
        </div>
      </div>
    </div>
  );
}
