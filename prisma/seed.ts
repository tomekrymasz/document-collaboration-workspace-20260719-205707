import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding core tenant datasets...");

  // Generate safe credential hashing
  const salt = await bcrypt.genSalt(10);
  const passwordHash = await bcrypt.hash("collab_admin_pass_2026", salt);

  const demoUser = await prisma.user.create({
    data: {
      email: "admin@collab.com",
      passwordHash,
      name: "Default Admin",
      role: "ADMIN",
    },
  });

  const demoTeam = await prisma.team.create({
    data: {
      name: "Global Workspace Enterprise",
      tier: "ENTERPRISE",
    },
  });

  await prisma.teamMember.create({
    data: {
      userId: demoUser.id,
      teamId: demoTeam.id,
      role: "OWNER",
    },
  });

  const demoFolder = await prisma.folder.create({
    data: {
      name: "Strategic Assets",
      teamId: demoTeam.id,
    },
  });

  await prisma.document.create({
    data: {
      title: "Core Operating Plan",
      content: "<p>Enterprise operations must validate secure inputs across all boundaries.</p>",
      ownerId: demoUser.id,
      teamId: demoTeam.id,
      folderId: demoFolder.id,
    },
  });

  console.log("Datastore populated with system seeds.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
