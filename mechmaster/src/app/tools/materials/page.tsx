"use client";

import { Card, CardContent, CardFooter } from "@heroui/react";
import Link from "next/link";
import { materialsData } from "@/data/tools/materials";
import { ArrowLeft, ArrowRight, ShieldAlert } from "lucide-react";

export default function MaterialsPage() {
  return (
    <div className="content-wrapper py-10 space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col gap-2">
        <Link
          href="/tools"
          className="inline-flex items-center text-sm text-default-500 hover:text-accent transition-colors gap-1.5 font-medium w-fit"
        >
          <ArrowLeft size={16} />
          Back to Tools
        </Link>
        <h1 className="text-3xl font-bold tracking-tight text-foreground flex items-center gap-2">
          <ShieldAlert size={28} className="text-accent" />
          Engineering Materials Handbook
        </h1>
        <p className="text-base text-default-500 max-w-2xl leading-relaxed">
          Reference guides for mechanical metals, structural alloys, heat treatments, and hardness conversions.
        </p>
      </div>

      {/* List */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {materialsData.map((topic) => (
          <Link key={topic.id} href={`/tools/materials/${topic.slug}`} className="block h-full">
            <Card className="card-hover h-full border border-divider bg-background cursor-pointer flex flex-col justify-between">
              <CardContent className="p-6 space-y-3">
                <h3 className="font-bold text-lg text-foreground">{topic.title}</h3>
                <p className="text-xs text-default-500 leading-relaxed">
                  {topic.description}
                </p>
              </CardContent>
              <CardFooter className="border-t border-divider px-6 py-3 bg-default-50/50">
                <span className="inline-flex items-center text-accent text-xs font-semibold gap-1">
                  Start Lesson
                  <ArrowRight size={12} />
                </span>
              </CardFooter>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
