"useserver";

import { db } from "@/lib/db";
import { encrypt } from "@/lib/auth";
import bcrypt from "bcryptjs";
import { cookies } from "next/headers";

export async function login(formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  if (!email || !password) {
    return { error: "Missing required login parameters" };
  }

  const user = await db.user.findUnique({ where: { email } });
  if (!user) {
    return { error: "Invalid credential combination" };
  }

  const matches = await bcrypt.compare(password, user.passwordHash);
  if (!matches) {
    return { error: "Invalid credential combination" };
  }

  const sessionToken = await encrypt({
    id: user.id,
    email: user.email,
    role: user.role,
  });

  cookies().set("session", sessionToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
  });

  return { success: true };
}

export async function signup(formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  const name = formData.get("name") as string;

  if (!email || !password) {
    return { error: "Missing registration details" };
  }

  const existingUser = await db.user.findUnique({ where: { email } });
  if (existingUser) {
    return { error: "Email already exists in system" };
  }

  const passwordHash = await bcrypt.hash(password, 12);
  const createdUser = await db.user.create({
    data: {
      email,
      passwordHash,
      name,
    },
  });

  // Assign a default personal workspace team automatically on registration
  const team = await db.team.create({
    data: {
      name: `${name || "Personal"}'s Team`,
    },
  });

  await db.teamMember.create({
    data: {
      userId: createdUser.id,
      teamId: team.id,
      role: "OWNER",
    },
  });

  return { success: true };
}

export async function logout() {
  cookies().set("session", "", { expires: new Date(0) });
  return { success: true };
}
