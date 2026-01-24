import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { ROUTES } from "@/constants";

export default async function TimesheetsPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect(ROUTES.LOGIN);
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-lg shadow p-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            Welcome, {session.user?.name}!
          </h1>
          <p className="text-gray-600 mb-4">
            You are logged in as {session.user?.email}
          </p>
          <p className="text-gray-500">
            Dashboard will be implemented in Phase 3.
          </p>
        </div>
      </div>
    </div>
  );
}