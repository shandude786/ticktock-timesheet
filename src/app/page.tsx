import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { ROUTES } from "@/constants";

export default async function Home() {
  const session = await getServerSession(authOptions);

  if (session) {
    // Redirect authenticated users to dashboard
    redirect(ROUTES.DASHBOARD);
  } else {
    // Redirect unauthenticated users to login
    redirect(ROUTES.LOGIN);
  }
}