import { redirect } from "next/navigation";

export default function StudentsPageRedirect() {
  redirect("/dashboard/students");
}