"use client";

import { useState, useEffect } from "react";
import {
  Button,
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
  Drawer,
  DrawerTrigger,
  DrawerContent,
  DrawerHeader,
  DrawerBody,
  Kbd,
  Link as HeroLink,
  Separator,
} from "@heroui/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "./ThemeToggle";
import { SearchModal } from "./SearchModal";
import {
  ChevronDown,
  Search,
  LogIn,
  Menu,
  X,
} from "lucide-react";

const gdandtItems = [
  { label: "GD&T Overview", href: "/gdandt", icon: "📐" },
  { label: "Fundamentals", href: "/gdandt/fundamentals", icon: "📖" },
  { label: "Symbol Library", href: "/gdandt/symbols", icon: "🔣" },
  { label: "Material Conditions", href: "/gdandt/material-conditions", icon: "⚙️" },
  { label: "Datum System", href: "/gdandt/datum-system", icon: "📍" },
  { label: "Standards (ASME/ISO)", href: "/gdandt/standards", icon: "📋" },
];

const toolsItems = [
  { label: "Manufacturing", href: "/tools/manufacturing", icon: "🏭" },
  { label: "Materials", href: "/tools/materials", icon: "🔩" },
  { label: "Metrology", href: "/tools/metrology", icon: "📏" },
];

const mainNavItems = [
  { label: "GD&T", href: "/gdandt" },
  { label: "Calculators", href: "/calculators" },
  { label: "Tools", href: "/tools" },
  { label: "Drawings", href: "/drawing" },
  { label: "CAD", href: "/cad" },
  { label: "Learn", href: "/learn" },
];

export function Navbar() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Ctrl+K shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsSearchOpen(true);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          scrolled
            ? "bg-background/80 backdrop-blur-xl border-b border-divider shadow-sm"
            : "bg-background/60 backdrop-blur-md border-b border-transparent"
        }`}
      >
        <div className="content-wrapper">
          <nav className="flex items-center justify-between h-16 gap-4">
            {/* Brand */}
            <Link href="/" className="flex items-center gap-2 flex-shrink-0">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-engineering-500 to-blueprint-600 flex items-center justify-center">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 2v20M2 12h20" />
                  <circle cx="12" cy="12" r="4" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-sm sm:text-base tracking-tight leading-none">
                  MECHMASTER
                </span>
                <span className="text-[10px] text-default-400 tracking-widest leading-none hidden sm:block">
                  GD&T KNOWLEDGE HUB
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {/* GD&T Dropdown */}
              <Dropdown>
                <DropdownTrigger>
                  <Button
                    variant="tertiary"
                    size="sm"
                    className={`text-sm font-medium gap-1 items-center ${
                      isActive("/gdandt")
                        ? "text-accent"
                        : "text-foreground/80"
                    }`}
                  >
                    GD&T
                    <ChevronDown size={14} />
                  </Button>
                </DropdownTrigger>
                <DropdownMenu aria-label="GD&T Topics">
                  {gdandtItems.map((item) => (
                    <DropdownItem key={item.href} href={item.href}>
                      <span className="flex items-center gap-2">
                        <span>{item.icon}</span>
                        <span>{item.label}</span>
                      </span>
                    </DropdownItem>
                  ))}
                </DropdownMenu>
              </Dropdown>

              <Link
                href="/calculators"
                className={`inline-flex items-center justify-center text-sm font-medium h-9 px-3 rounded-lg hover:bg-default-100 transition-colors ${
                  isActive("/calculators")
                    ? "text-accent font-semibold"
                    : "text-foreground/80"
                }`}
              >
                Calculators
              </Link>

              {/* Tools Dropdown */}
              <Dropdown>
                <DropdownTrigger>
                  <Button
                    variant="tertiary"
                    size="sm"
                    className={`text-sm font-medium gap-1 items-center ${
                      isActive("/tools")
                        ? "text-accent"
                        : "text-foreground/80"
                    }`}
                  >
                    Tools
                    <ChevronDown size={14} />
                  </Button>
                </DropdownTrigger>
                <DropdownMenu aria-label="Engineering Tools">
                  {toolsItems.map((item) => (
                    <DropdownItem key={item.href} href={item.href}>
                      <span className="flex items-center gap-2">
                        <span>{item.icon}</span>
                        <span>{item.label}</span>
                      </span>
                    </DropdownItem>
                  ))}
                </DropdownMenu>
              </Dropdown>

              <Link
                href="/drawing"
                className={`inline-flex items-center justify-center text-sm font-medium h-9 px-3 rounded-lg hover:bg-default-100 transition-colors ${
                  isActive("/drawing")
                    ? "text-accent font-semibold"
                    : "text-foreground/80"
                }`}
              >
                Drawings
              </Link>

              {/* CAD */}
              <Link
                href="/cad"
                className={`inline-flex items-center justify-center text-sm font-medium h-9 px-3 rounded-lg hover:bg-default-100 transition-colors ${
                  isActive("/cad") ? "text-accent font-semibold" : "text-foreground/80"
                }`}
              >
                CAD
              </Link>

              {/* Learn */}
              <Link
                href="/learn"
                className={`inline-flex items-center justify-center text-sm font-medium h-9 px-3 rounded-lg hover:bg-default-100 transition-colors ${
                  isActive("/learn") ? "text-accent font-semibold" : "text-foreground/80"
                }`}
              >
                Learn
              </Link>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-1">
              {/* Search - Desktop */}
              <Button
                variant="secondary"
                size="sm"
                className="hidden sm:flex text-default-500 bg-default-100 items-center gap-2"
                onPress={() => setIsSearchOpen(true)}
              >
                <Search size={16} />
                <span className="hidden md:inline">Search...</span>
                <Kbd className="hidden md:inline-block">⌘K</Kbd>
              </Button>

              {/* Search - Mobile */}
              <Button
                isIconOnly
                variant="tertiary"
                size="sm"
                className="sm:hidden"
                onPress={() => setIsSearchOpen(true)}
                aria-label="Search"
              >
                <Search size={18} />
              </Button>

              {/* Theme Toggle */}
              <ThemeToggle />

              <Link
                href="/auth/login"
                className="hidden sm:flex inline-flex items-center justify-center text-sm font-medium h-9 px-3 bg-accent/10 text-accent hover:bg-accent/20 rounded-lg transition-colors gap-1.5"
              >
                <LogIn size={16} />
                Sign In
              </Link>

              {/* Mobile Menu Trigger */}
              <Drawer>
                <DrawerTrigger>
                  <Button
                    isIconOnly
                    variant="tertiary"
                    size="sm"
                    className="lg:hidden"
                    aria-label="Open menu"
                  >
                    <Menu size={20} />
                  </Button>
                </DrawerTrigger>
                <DrawerContent>
                  <DrawerHeader>
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-md bg-gradient-to-br from-engineering-500 to-blueprint-600 flex items-center justify-center">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                          <circle cx="12" cy="12" r="10" />
                          <path d="M12 2v20M2 12h20" />
                          <circle cx="12" cy="12" r="4" />
                        </svg>
                      </div>
                      <span className="font-bold text-sm">MECHMASTER GD&T</span>
                    </div>
                  </DrawerHeader>
                  <DrawerBody>
                    <div className="flex flex-col gap-2 py-4">
                      {mainNavItems.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className={`w-full text-lg font-medium py-2 px-3 rounded-lg transition-colors ${
                            isActive(item.href)
                              ? "text-accent bg-accent/10 font-semibold"
                              : "text-foreground/70 hover:bg-default-100"
                          }`}
                        >
                          {item.label}
                        </Link>
                      ))}
                      <Separator className="my-2" />
                      <Link
                        href="/auth/login"
                        className="inline-flex items-center justify-center text-sm font-medium h-10 w-full bg-accent/10 text-accent hover:bg-accent/20 rounded-lg transition-colors gap-1.5"
                      >
                        <LogIn size={16} />
                        Sign In
                      </Link>
                    </div>
                  </DrawerBody>
                </DrawerContent>
              </Drawer>
            </div>
          </nav>
        </div>
      </header>

      {/* Search Modal */}
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
}
