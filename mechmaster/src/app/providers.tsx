"use client";

import { useEffect } from "react";
import { RouterProvider, I18nProvider, ToastProvider } from "@heroui/react";
import { ThemeProvider as NextThemesProvider } from "next-themes";
import { useRouter } from "next/navigation";
import { AuthProvider } from "@/contexts/AuthContext";

export function Providers({ children }: { children: React.ReactNode }) {
  const router = useRouter();

  useEffect(() => {
    if (typeof window !== "undefined" && "serviceWorker" in navigator) {
      window.addEventListener("load", () => {
        navigator.serviceWorker.register("/sw.js").then(
          (reg) => console.log("Service Worker registered with scope:", reg.scope),
          (err) => console.error("Service Worker registration failed:", err)
        );
      });
    }
  }, []);

  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem
      disableTransitionOnChange={false}
    >
      <I18nProvider locale="en-US">
        <RouterProvider navigate={router.push}>
          <ToastProvider placement="top end">
            <AuthProvider>
              {children}
            </AuthProvider>
          </ToastProvider>
        </RouterProvider>
      </I18nProvider>
    </NextThemesProvider>
  );
}
