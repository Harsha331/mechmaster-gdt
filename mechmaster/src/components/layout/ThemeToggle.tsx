"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Button } from "@heroui/react";
import { Sun, Moon } from "lucide-react";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <Button isIconOnly variant="tertiary" size="sm" aria-label="Toggle theme">
        <div className="w-4 h-4" />
      </Button>
    );
  }

  return (
    <Button
      isIconOnly
      variant="tertiary"
      size="sm"
      aria-label="Toggle theme"
      onPress={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="text-default-500 hover:text-foreground transition-colors"
    >
      {theme === "dark" ? (
        <Sun size={18} className="text-yellow-400" />
      ) : (
        <Moon size={18} className="text-graphite-600" />
      )}
    </Button>
  );
}
