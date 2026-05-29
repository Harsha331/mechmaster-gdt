"use client";

import { Card, CardContent, CardFooter, Chip } from "@heroui/react";
import Link from "next/link";
import { Award, Laptop, Target, Settings, Clock, ArrowRight, BookOpen } from "lucide-react";
import { learningPathsData } from "@/data/learning-paths";

export default function LearnPathsPage() {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "foundation":
        return <Award size={24} className="text-blue-500" />;
      case "design":
        return <Laptop size={24} className="text-violet-500" />;
      case "quality":
        return <Target size={24} className="text-emerald-500" />;
      case "machining":
        return <Settings size={24} className="text-amber-500" />;
      default:
        return <BookOpen size={24} className="text-accent" />;
    }
  };

  const getColorClass = (iconName: string) => {
    switch (iconName) {
      case "foundation":
        return "bg-blue-500/10 border-blue-500/20";
      case "design":
        return "bg-violet-500/10 border-violet-500/20";
      case "quality":
        return "bg-emerald-500/10 border-emerald-500/20";
      case "machining":
        return "bg-amber-500/10 border-amber-500/20";
      default:
        return "bg-default-100 border-divider";
    }
  };

  return (
    <div className="content-wrapper py-10 space-y-10 animate-fade-in">
      {/* Header */}
      <div className="space-y-4 max-w-3xl">
        <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-engineering-500 via-blueprint-500 to-neon-cyan bg-clip-text text-transparent w-fit">
          Structured Learning Paths
        </h1>
        <p className="text-lg text-default-500 leading-relaxed font-medium">
          Skip the guesswork. Select a targeted curriculum tailored specifically to your professional role. Follow sequenced lessons and test your knowledge step-by-step.
        </p>
      </div>

      {/* Paths Grid */}
      <div className="grid sm:grid-cols-2 gap-6">
        {learningPathsData.map((path) => (
          <Link key={path.id} href={`/learn/${path.slug}`} className="block">
            <Card className="card-hover h-full border border-divider bg-background cursor-pointer flex flex-col justify-between">
              <CardContent className="p-6 space-y-5">
                <div className="flex justify-between items-start">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center border ${getColorClass(path.iconName)}`}>
                    {getIcon(path.iconName)}
                  </div>
                  <Chip variant="soft" size="sm" className="font-mono font-bold uppercase text-[10px]">
                    {path.role}
                  </Chip>
                </div>

                <div className="space-y-2">
                  <h3 className="font-bold text-xl text-foreground">{path.title}</h3>
                  <p className="text-sm text-default-500 leading-relaxed">
                    {path.description}
                  </p>
                </div>

                <div className="flex items-center gap-4 text-xs font-mono text-default-400">
                  <span className="flex items-center gap-1">
                    <Clock size={13} />
                    {path.estimatedTime}
                  </span>
                  <span>•</span>
                  <span>{path.steps.length} LESSON STEPS</span>
                </div>
              </CardContent>
              <CardFooter className="border-t border-divider px-6 py-3 bg-default-50/50">
                <span className="text-accent text-sm font-semibold inline-flex items-center gap-1">
                  Start Learning Path
                  <ArrowRight size={14} />
                </span>
              </CardFooter>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
