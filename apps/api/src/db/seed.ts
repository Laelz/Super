import { auth } from "@/lib/auth";
import { db } from "@/db/client";
import { clinics, users } from "@/db/schema";
import { eq } from "drizzle-orm";

const run = async () => {
  const existingAdmin = await db.query.users.findFirst({
    where: eq(users.email, "admin@demo.local"),
  });

  if (existingAdmin) {
    console.log("Seed already applied.");
    process.exit(0);
  }

  const [clinic] = await db
    .insert(clinics)
    .values({
      name: "Clinica Demo",
      slug: "clinica-demo",
      email: "contato@demo.local",
      phone: "(11) 99999-0000",
    })
    .returning();

  await auth.api.signUpEmail({
    body: {
      name: "Admin Demo",
      email: "admin@demo.local",
      password: "12345678",
      clinicId: clinic.id,
      role: "admin",
    },
  });

  console.log("Seed created:");
  console.log("email: admin@demo.local");
  console.log("password: 12345678");
  process.exit(0);
};

run().catch((error) => {
  console.error("Seed failed", error);
  process.exit(1);
});
