import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export async function requireUserId() {
  const { userId } = await auth();

  if (!userId) {
    redirect("/");
  }

  return userId;
}
