"use client";

import { useLanguage } from "@/hooks/useLanguage";
import { Globe } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export function Header() {
  const { lang, setLang, t } = useLanguage();
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold text-sm">
              AI
            </div>
            <span className="font-heading font-semibold text-lg hidden sm:block">
              {t("title")}
            </span>
          </Link>
          <nav className="flex items-center gap-1">
            <Link
              href="/"
              className={cn(
                "px-3 py-1.5 text-sm rounded-md transition-colors",
                pathname === "/"
                  ? "bg-accent text-accent-foreground font-medium"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {t("dashboard")}
            </Link>
            <Link
              href="/feed"
              className={cn(
                "px-3 py-1.5 text-sm rounded-md transition-colors",
                pathname === "/feed"
                  ? "bg-accent text-accent-foreground font-medium"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {t("feed")}
            </Link>
          </nav>
        </div>
        <button
          onClick={() => setLang(lang === "en" ? "zh" : "en")}
          className="flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors hover:bg-accent"
        >
          <Globe className="h-4 w-4" />
          <span>{lang === "en" ? "CN" : "EN"}</span>
        </button>
      </div>
    </header>
  );
}
