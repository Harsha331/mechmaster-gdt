"use client";

import { Sidebar } from "@/components/layout/Sidebar";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function GDNTLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  // Generate breadcrumbs from the pathname
  const generateBreadcrumbs = () => {
    const paths = pathname.split("/").filter(p => p !== "");
    const breadcrumbs = [{ label: "HOME", href: "/" }];

    let currentHref = "";
    paths.forEach((path, idx) => {
      currentHref += `/${path}`;
      let label = path.toUpperCase().replace(/-/g, " ");
      if (path === "gdandt") label = "GD&T HUB";
      breadcrumbs.push({ label, href: currentHref });
    });

    return breadcrumbs;
  };

  const breadcrumbs = generateBreadcrumbs();

  return (
    <div className="flex flex-col lg:flex-row min-h-[calc(100vh-4rem)]">
      {/* Sidebar - Collapsible on Mobile */}
      <Sidebar />

      {/* Main Lesson Pane */}
      <main className="flex-1 p-6 lg:p-8 space-y-6 overflow-y-auto">
        {/* Breadcrumb Trail */}
        <nav className="flex items-center gap-1.5 text-[10px] font-mono font-bold tracking-wider text-default-400">
          {breadcrumbs.map((crumb, idx) => {
            const isLast = idx === breadcrumbs.length - 1;
            return (
              <div key={crumb.href} className="flex items-center gap-1.5">
                {idx > 0 && <ChevronRight size={10} className="text-default-300" />}
                {isLast ? (
                  <span className="text-accent">{crumb.label}</span>
                ) : (
                  <Link href={crumb.href} className="hover:text-foreground transition-colors">
                    {crumb.label}
                  </Link>
                )}
              </div>
            );
          })}
        </nav>

        {/* Content */}
        <div className="max-w-6xl">
          {children}
        </div>
      </main>
    </div>
  );
}
