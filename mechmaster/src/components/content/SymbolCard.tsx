"use client";

import { Card, CardContent, CardFooter, Chip } from "@heroui/react";
import { GDTSymbol } from "../svg/GDTSymbol";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface SymbolCardProps {
  name: string;
  category: string;
  symbol: string;
  slug: string;
  meaning: string;
}

export function SymbolCard({ name, category, symbol, slug, meaning }: SymbolCardProps) {
  const getCategoryColor = (cat: string) => {
    switch (cat.toLowerCase()) {
      case "form":
        return "bg-blue-500/10 text-blue-500 border-blue-500/20";
      case "orientation":
        return "bg-violet-500/10 text-violet-500 border-violet-500/20";
      case "location":
        return "bg-emerald-500/10 text-emerald-500 border-emerald-500/20";
      case "profile":
        return "bg-orange-500/10 text-orange-500 border-orange-500/20";
      case "runout":
        return "bg-rose-500/10 text-rose-500 border-rose-500/20";
      default:
        return "bg-default-100 text-default-500 border-divider";
    }
  };

  return (
    <Link href={`/gdandt/symbols/${slug}`} className="block h-full">
      <Card className="card-hover h-full border border-divider bg-background cursor-pointer flex flex-col">
        <CardContent className="p-6 flex-grow space-y-4">
          <div className="flex justify-between items-start">
            {/* Visual Symbol Box */}
            <div className="w-12 h-12 rounded-xl bg-default-100 dark:bg-graphite-800 border border-divider flex items-center justify-center text-accent">
              <GDTSymbol symbolName={slug} size={24} />
            </div>

            {/* Category Tag */}
            <span className={`text-[10px] uppercase font-mono font-bold tracking-wider px-2 py-0.5 rounded border ${getCategoryColor(category)}`}>
              {category}
            </span>
          </div>

          <div className="space-y-1.5">
            <h4 className="font-bold text-lg text-foreground flex items-center gap-1.5">
              {name}
              <span className="text-default-400 font-mono text-sm">({symbol})</span>
            </h4>
            <p className="text-xs text-default-500 leading-relaxed line-clamp-3">
              {meaning}
            </p>
          </div>
        </CardContent>

        <CardFooter className="border-t border-divider px-6 py-3 bg-default-50/50">
          <span className="inline-flex items-center text-accent text-xs font-semibold group-hover:text-accent-hover transition-colors gap-1">
            Learn Symbol
            <ArrowRight size={12} className="transition-transform group-hover:translate-x-1" />
          </span>
        </CardFooter>
      </Card>
    </Link>
  );
}
