"use client";

import { signOut } from "next-auth/react";
import { LogOut } from "lucide-react";
import { ROUTES } from "@/constants";

export default function LogoutButton() {
  const handleLogout = async () => {
    await signOut({
      callbackUrl: ROUTES.LOGIN,
    });
  };

  return (
    <button
      onClick={handleLogout}
      className="w-full flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
    >
      <LogOut className="w-4 h-4 mr-2" />
      Logout
    </button>
  );
}