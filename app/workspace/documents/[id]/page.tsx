import { db } from "@/lib/db";
import { RichEditor } from "@/components/editor/rich-editor";
import { saveDocument } from "@/app/actions/documents";
import { notFound } from "next/navigation";

interface EditorPageProps {
  params: { id: string };
}

export default async function DocumentEditorPage({ params }: EditorPageProps) {
  const documentItem = await db.document.findUnique({
    where: { id: params.id },
    include: {
      comments: { include: { user: true }, orderBy: { createdAt: "desc" } },
      versions: { orderBy: { createdAt: "desc" } },
    },
  });

  if (!documentItem) {
    notFound();
  }

  const handleSaveAction = async (content: string) => {
    "use server";
    await saveDocument(params.id, content);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
      <div className="lg:col-span-3 space-y-6">
        <div>
          <h1 className="text-2xl font-bold">{documentItem.title}</h1>
          <p className="text-xs text-slate-400">Created: {documentItem.createdAt.toLocaleDateString()}</p>
        </div>

        <RichEditor
          initialContent={documentItem.content}
          documentId={documentItem.id}
          onSaveAction={handleSaveAction}
        />
      </div>

      <div className="space-y-6">
        <div className="bg-white border rounded-lg p-4 shadow-sm">
          <h3 className="font-semibold text-sm border-b pb-2 mb-3">Live Comments</h3>
          <div className="space-y-4 max-h-60 overflow-y-auto">
            {documentItem.comments.length === 0 ? (
              <p className="text-xs text-slate-400">No comments resolved on this document yet.</p>
            ) : (
              documentItem.comments.map((comment) => (
                <div key={comment.id} className="text-xs bg-slate-50 p-2 rounded">
                  <p className="font-semibold">{comment.user.email}</p>
                  <p className="text-slate-600 mt-1">{comment.content}</p>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="bg-white border rounded-lg p-4 shadow-sm">
          <h3 className="font-semibold text-sm border-b pb-2 mb-3">Audit Logs (Versions)</h3>
          <ul className="text-xs space-y-2">
            {documentItem.versions.map((version) => (
              <li key={version.id} className="flex justify-between text-slate-500 border-b pb-1">
                <span>{version.createdAt.toLocaleDateString()}</span>
                <span>Original State</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
