import { Key, Eye } from "lucide-react";
import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";

export default async function ApiKeysPage() {
  const session = await getSession();
  
  const apiKeys = await db.apiKey.findMany({
    where: { userId: session?.id },
  });

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Developer Integrations</h1>
          <p className="text-slate-500 mt-2">Issue credentials to connect your document editing layer with automated integrations.</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm font-semibold">
          Create Integration Key
        </button>
      </div>

      <div className="bg-white border rounded-lg shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b text-slate-400 font-semibold text-xs uppercase">
              <th className="p-4">Name</th>
              <th className="p-4">Identifier Signature</th>
              <th className="p-4">Created Date</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {apiKeys.length === 0 ? (
              <tr>
                <td colSpan={3} className="p-4 text-center text-slate-400">
                  No api tokens created yet.
                </td>
              </tr>
            ) : (
              apiKeys.map((item) => (
                <tr key={item.id} className="border-b hover:bg-slate-50">
                  <td className="p-4 font-medium text-slate-800">{item.name}</td>
                  <td className="p-4 font-mono text-xs flex items-center gap-2">
                    <span>{item.keyHash.substring(0, 16)}...</span>
                    <Eye className="w-4 h-4 text-slate-400 cursor-pointer" />
                  </td>
                  <td className="p-4 text-slate-500">{item.createdAt.toLocaleDateString()}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
