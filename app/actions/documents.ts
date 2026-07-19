"useserver";

import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { revalidatePath } from "next/cache";

export async function getDocuments(teamId: string) {
  const session = await getSession();
  if (!session) throw new Error("Unauthorized user request context");

  const member = await db.teamMember.findFirst({
    where: { teamId, userId: session.id },
  });
  if (!member) throw new Error("Unauthorized access to workspace team content");

  return await db.document.findMany({
    where: { teamId },
    orderBy: { updatedAt: "desc" },
  });
}

export async function createDocument(formData: FormData) {
  const session = await getSession();
  if (!session) return { error: "User unauthorized to access documents" };

  const title = formData.get("title") as string;
  const teamId = formData.get("teamId") as string;
  const folderId = formData.get("folderId") as string || undefined;
  const isTemplate = formData.get("isTemplate") === "true";

  if (!title || !teamId) {
    return { error: "Missing details required to build new document" };
  }

  const doc = await db.document.create({
    data: {
      title,
      content: "",
      teamId,
      ownerId: session.id,
      folderId,
      isTemplate,
    },
  });

  revalidatePath(`/workspace/documents`);
  return { success: true, documentId: doc.id };
}

export async function saveDocument(docId: string, content: string, title?: string) {
  const session = await getSession();
  if (!session) throw new Error("Session credentials not active");

  const currentDoc = await db.document.findUnique({ where: { id: docId } });
  if (!currentDoc) throw new Error("Document referenced was not found");

  // Validate edit authorization permissions
  const permissions = await db.permission.findFirst({
    where: { documentId: docId, userId: session.id, role: "EDITOR" },
  });
  const teamMembership = await db.teamMember.findFirst({
    where: { teamId: currentDoc.teamId, userId: session.id },
  });

  if (currentDoc.ownerId !== session.id && !permissions && !teamMembership) {
    throw new Error("Insufficient access role to write content updates");
  }

  // Record historical changes in Version system
  await db.version.create({
    data: {
      title: currentDoc.title,
      content: currentDoc.content,
      documentId: docId,
    },
  });

  await db.document.update({
    where: { id: docId },
    data: {
      content,
      title: title || currentDoc.title,
    },
  });

  revalidatePath(`/workspace/documents/${docId}`);
}
