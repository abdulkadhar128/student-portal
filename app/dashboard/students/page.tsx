import { auth } from "@/auth";
import { redirect } from "next/navigation";
import StudentsDashboardClient from "./students-dashboard-client";

export default async function StudentsDashboardPage() {
  const session = await auth();

  if (!session) {
    redirect("/login");
  }

  return <StudentsDashboardClient session={session} />;
}
