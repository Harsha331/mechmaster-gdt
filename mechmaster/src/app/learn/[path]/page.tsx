"use client";

import { useAuth } from "@/contexts/AuthContext";
import { learningPathsData } from "@/data/learning-paths";
import { Card, CardContent, Button } from "@heroui/react";
import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import { ArrowLeft, Clock, CheckCircle2, Circle, ArrowRight, Play, BookOpen } from "lucide-react";

export default function PathDetailsPage() {
  const { path: pathSlug } = useParams() as { path: string };
  const { profile, toggleCompletedTopic, isTopicCompleted } = useAuth();

  const path = learningPathsData.find((p) => p.slug === pathSlug);

  if (!path) {
    notFound();
  }

  // Calculate path completion progress
  const completedSteps = path.steps.filter((step) => isTopicCompleted(step.id)).length;
  const progressPercentage = Math.round((completedSteps / path.steps.length) * 100);

  return (
    <div className="content-wrapper py-10 space-y-8 animate-fade-in max-w-4xl">
      {/* Header */}
      <div className="space-y-4">
        <Link
          href="/learn"
          className="inline-flex items-center text-sm text-default-500 hover:text-accent transition-colors gap-1.5 font-medium w-fit"
        >
          <ArrowLeft size={16} />
          Back to Paths
        </Link>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-3xl font-bold tracking-tight text-foreground">{path.title}</h1>
            <p className="text-default-500 text-sm max-w-2xl">{path.description}</p>
          </div>
          <div className="flex items-center gap-2 font-mono text-xs text-default-400 bg-default-50 border border-divider px-3 py-1.5 rounded-lg shrink-0 w-fit">
            <Clock size={14} className="text-accent" />
            <span>EST: {path.estimatedTime}</span>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <Card className="border border-divider bg-background shadow-sm">
        <CardContent className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h4 className="text-sm font-bold text-foreground">Your Path Progress</h4>
            <p className="text-xs text-default-500">
              Complete all lessons to master this module curriculum.
            </p>
          </div>
          <div className="flex items-center gap-4 w-full sm:w-auto sm:min-w-[250px]">
            <div className="flex-grow space-y-1">
              <div className="w-full h-2 bg-default-100 rounded-full overflow-hidden border border-divider/50">
                <div
                  className="h-full bg-accent transition-all duration-300 rounded-full"
                  style={{ width: `${progressPercentage}%` }}
                />
              </div>
              <div className="flex justify-between font-mono text-[10px] text-default-400">
                <span>{progressPercentage}% DONE</span>
                <span>{completedSteps}/{path.steps.length} STEPS</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stepper Timeline */}
      <div className="relative border-l-2 border-divider ml-4 pl-8 space-y-8 py-2">
        {path.steps.map((step, idx) => {
          const isCompleted = isTopicCompleted(step.id);
          
          // Map target URL
          let stepUrl = "";
          if (step.module === "gdandt") {
            if (step.category === "fundamentals") {
              stepUrl = `/gdandt/fundamentals/${step.slug}`;
            } else if (step.category === "symbols") {
              stepUrl = `/gdandt/symbols/${step.slug}`;
            } else {
              stepUrl = `/gdandt/${step.slug}`;
            }
          } else if (step.module === "tools") {
            stepUrl = `/tools/${step.category}/${step.slug}`;
          } else {
            stepUrl = `/${step.module}/${step.slug}`;
          }

          return (
            <div key={step.id} className="relative group">
              {/* Stepper Pin */}
              <div className="absolute -left-[41px] top-1.5 flex items-center justify-center">
                <button
                  onClick={() => toggleCompletedTopic(step.id)}
                  title={isCompleted ? "Mark incomplete" : "Mark complete"}
                  className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all bg-background cursor-pointer hover:scale-110 ${
                    isCompleted
                      ? "border-success text-success bg-success/5"
                      : "border-divider text-default-400 hover:border-accent hover:text-accent"
                  }`}
                >
                  {isCompleted ? (
                    <CheckCircle2 size={14} className="fill-success/10 shrink-0" />
                  ) : (
                    <Circle size={10} className="shrink-0" />
                  )}
                </button>
              </div>

              {/* Step Card */}
              <Card className={`border transition-all ${isCompleted ? "border-success/20 bg-success/[0.01]" : "border-divider bg-background hover:border-divider-hover shadow-sm"}`}>
                <CardContent className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-[10px] font-mono font-bold text-accent uppercase tracking-wider">
                        STEP {idx + 1} • {step.module.toUpperCase()}
                      </span>
                      {isCompleted && (
                        <span className="text-[9px] font-mono font-bold text-success uppercase px-1.5 py-0.5 rounded bg-success/10 border border-success/20">
                          COMPLETED
                        </span>
                      )}
                    </div>
                    <h3 className="text-lg font-bold text-foreground group-hover:text-accent transition-colors">
                      {step.title}
                    </h3>
                  </div>

                  <div className="flex items-center gap-3">
                    <Link href={stepUrl}>
                      <Button
                        variant={isCompleted ? "outline" : "primary"}
                        size="sm"
                        className={`font-mono text-xs font-bold inline-flex items-center gap-1.5 ${
                          isCompleted
                            ? "border-divider text-default-500 hover:bg-default-50"
                            : "bg-accent text-white hover:bg-accent/90"
                        }`}
                      >
                        {isCompleted ? (
                          <>
                            <BookOpen size={13} />
                            REVIEW
                          </>
                        ) : (
                          <>
                            <Play size={13} fill="currentColor" />
                            START
                          </>
                        )}
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </div>
          );
        })}
      </div>
    </div>
  );
}
