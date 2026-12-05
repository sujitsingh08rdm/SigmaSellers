"use client";

import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useSelector } from "react-redux";
import { RootState } from ".";

export default function RoleBasedRedirect() {
  const router = useRouter();
  const pathname = usePathname();

  const user = useSelector((state: RootState) => state.auth.user);

  useEffect(() => {
    if (!user) return;
    if (pathname.startsWith("/auth")) {
      router.replace(user.role === "admin" ? "/admin" : "/app");
      return;
    }

    if (user.role === "admin" && pathname.startsWith("/app")) {
      router.replace("/admin");
    }
    if (user.role === "user" && pathname.startsWith("/admin")) {
      router.replace("/app");
    }
  }, [user, pathname, router]);

  return null;
}
