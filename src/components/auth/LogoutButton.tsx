"use client";

import { signOut } from "next-auth/react";
import { Button } from "@/components/ui";
import { LogOut } from "lucide-react";
import { ROUTES } from "@/constants";

export default function LogoutButton() {
  const handleLogout = async () => {
    await signOut({
      callbackUrl: ROUTES.LOGIN,
    });
  };

  return (
    <Button variant="ghost" size="sm" onClick={handleLogout}>
      <LogOut className="w-4 h-4 mr-2" />
      Logout
    </Button>
  );
}