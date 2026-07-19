"use client";

import { useState } from "react";
import { sanitizeHtml } from "@/lib/security";

interface EditorProps {
  initialContent: string;
  documentId: string;
  onSaveAction: (content: string) => Promise<void>;
}

export function RichEditor({ initialContent, documentId, onSaveAction }: EditorProps) {
  const [content, setContent] = useState(initialContent);
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    // Explicitly sanitizes dynamic payload inputs before submitting down to persistence
    const safeContent = sanitizeHtml(content);
    await onSaveAction(safeContent);
    setSaving(false);
  };

  return (
    <div className="flex flex-col gap-4 border rounded-lg p-4 bg-white shadow-sm">
      <div className="border-b pb-2 flex gap-2 items-center justify-between">
        <span className="text-sm text-gray-500 font-semibold">Editing Doc: {documentId}</span>
        <button
          onClick={handleSave}
          disabled={saving}
          className="bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 rounded text-xs transition"
        >
          {saving ? "Saving Draft..." : "Commit Update"}
        </button>
      </div>
      <textarea
        className="w-full h-80 p-3 font-mono border rounded outline-none focus:ring-1 focus:ring-blue-500"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Draft your thoughts using markdown or rich HTML syntax here..."
      />
    </div>
  );
}
