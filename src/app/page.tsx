
import { redirect } from "next/navigation";

export default function Root() {
  // In a real app, check auth state here
  redirect("/");
}
