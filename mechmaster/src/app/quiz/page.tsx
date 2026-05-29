"use client";

import { Card, CardContent, CardFooter, Chip } from "@heroui/react";
import Link from "next/link";
import { HelpCircle, Clock, BookOpen, ArrowRight } from "lucide-react";
import { gdandtQuizzes } from "@/data/quizzes/gdandt-quiz";

export default function QuizHubPage() {
  const getDifficultyColor = (diff: string) => {
    switch (diff) {
      case "beginner":
        return "bg-blue-500/10 border-blue-500/20 text-blue-500";
      case "intermediate":
        return "bg-amber-500/10 border-amber-500/20 text-amber-500";
      case "advanced":
        return "bg-danger-500/10 border-danger-500/20 text-danger-500";
      default:
        return "bg-default-100 border-divider text-default-500";
    }
  };

  return (
    <div className="content-wrapper py-10 space-y-10 animate-fade-in">
      {/* Header */}
      <div className="space-y-4 max-w-3xl">
        <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-engineering-500 via-blueprint-500 to-neon-cyan bg-clip-text text-transparent w-fit">
          Engineering Quiz Center
        </h1>
        <p className="text-lg text-default-500 leading-relaxed font-medium">
          Validate your expertise. Take standard multiple-choice quizzes on geometric dimensions and tolerances, MMC virtual boundaries, and blueprint reading standards.
        </p>
      </div>

      {/* Quizzes Grid */}
      <div className="grid sm:grid-cols-2 gap-6">
        {gdandtQuizzes.map((quiz) => (
          <Link key={quiz.id} href={`/quiz/${quiz.id}`} className="block">
            <Card className="card-hover h-full border border-divider bg-background cursor-pointer flex flex-col justify-between">
              <CardContent className="p-6 space-y-5">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-mono font-bold text-accent uppercase tracking-wider">
                    {quiz.module}
                  </span>
                  <Chip
                    variant="soft"
                    size="sm"
                    className={`font-mono font-bold uppercase text-[9px] border ${getDifficultyColor(
                      quiz.difficulty
                    )}`}
                  >
                    {quiz.difficulty}
                  </Chip>
                </div>

                <div className="space-y-2">
                  <h3 className="font-bold text-xl text-foreground">{quiz.title}</h3>
                  <p className="text-sm text-default-500 leading-relaxed">
                    {quiz.description}
                  </p>
                </div>

                <div className="flex items-center gap-4 text-xs font-mono text-default-400">
                  <span className="flex items-center gap-1">
                    <HelpCircle size={13} />
                    {quiz.questions.length} QUESTIONS
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Clock size={13} />
                    {quiz.questions.length * 2} MINS EST.
                  </span>
                </div>
              </CardContent>
              <CardFooter className="border-t border-divider px-6 py-3 bg-default-50/50">
                <span className="text-accent text-sm font-semibold inline-flex items-center gap-1">
                  Start Practice Quiz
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
