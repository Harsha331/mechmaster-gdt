"use client";

import { useState } from "react";
import { Button, Card, CardContent, Separator } from "@heroui/react";
import { Bookmark, ArrowLeft, ArrowRight, HelpCircle, CheckCircle, AlertTriangle, Lightbulb } from "lucide-react";
import Link from "next/link";

interface TopicPageProps {
  title: string;
  definition: string;
  explanation: string;
  industryUsage?: string;
  manufacturingImportance?: string;
  inspectionMethod?: string;
  commonMistakes?: string[];
  keyPoints?: string[];
  relatedTopics?: { title: string; href: string }[];
  illustration?: React.ReactNode;
  backHref: string;
}

export function TopicPage({
  title,
  definition,
  explanation,
  industryUsage,
  manufacturingImportance,
  inspectionMethod,
  commonMistakes,
  keyPoints,
  relatedTopics,
  illustration,
  backHref,
}: TopicPageProps) {
  const [isBookmarked, setIsBookmarked] = useState(false);

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <Link
          href={backHref}
          className="inline-flex items-center text-sm text-default-500 hover:text-accent transition-colors gap-1.5 font-medium w-fit"
        >
          <ArrowLeft size={16} />
          Back to Overview
        </Link>

        <Button
          variant={isBookmarked ? "primary" : "outline"}
          size="sm"
          onPress={() => setIsBookmarked(!isBookmarked)}
          className={`w-fit ${isBookmarked ? "bg-accent text-white border-accent" : ""}`}
        >
          <Bookmark size={15} className={`mr-1.5 ${isBookmarked ? "fill-white" : ""}`} />
          {isBookmarked ? "Bookmarked" : "Bookmark Topic"}
        </Button>
      </div>

      {/* Main Grid */}
      <div className="grid lg:grid-cols-5 gap-8 items-start">
        {/* Left Side: Content (3 cols) */}
        <div className="lg:col-span-3 space-y-6">
          <div className="space-y-3">
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
              {title}
            </h1>
            <p className="text-lg text-default-500 font-medium leading-relaxed border-l-3 border-accent pl-4 italic">
              {definition}
            </p>
          </div>

          <Separator className="my-2" />

          {/* Explanation */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <Lightbulb size={20} className="text-accent" />
              Detailed Explanation
            </h3>
            <p className="text-default-600 dark:text-default-300 text-base leading-relaxed whitespace-pre-line">
              {explanation}
            </p>
          </div>

          {/* Industry Application */}
          {industryUsage && (
            <Card className="border border-divider bg-background shadow-sm">
              <CardContent className="p-5 space-y-2">
                <h4 className="font-bold text-base flex items-center gap-2 text-foreground/80">
                  <CheckCircle size={18} className="text-success" />
                  Real-world Industry Application
                </h4>
                <p className="text-sm text-default-500 leading-relaxed">
                  {industryUsage}
                </p>
              </CardContent>
            </Card>
          )}

          {/* Manufacturing Importance */}
          {manufacturingImportance && (
            <div className="space-y-2">
              <h4 className="font-bold text-lg text-foreground/90">
                Manufacturing & Shop Floor Impact
              </h4>
              <p className="text-default-600 dark:text-default-300 leading-relaxed text-sm">
                {manufacturingImportance}
              </p>
            </div>
          )}

          {/* Inspection Method */}
          {inspectionMethod && (
            <div className="space-y-2">
              <h4 className="font-bold text-lg text-foreground/90">
                Inspection & Metrology Method
              </h4>
              <p className="text-default-600 dark:text-default-300 leading-relaxed text-sm">
                {inspectionMethod}
              </p>
            </div>
          )}
        </div>

        {/* Right Side: Illustration & Sidebar (2 cols) */}
        <div className="lg:col-span-2 space-y-6">
          {/* Interactive Illustration */}
          {illustration && (
            <div className="sticky top-24 space-y-6">
              <div className="w-full flex justify-center">
                {illustration}
              </div>

              {/* Key Points */}
              {keyPoints && keyPoints.length > 0 && (
                <Card className="border border-divider bg-default-50/50 shadow-sm">
                  <CardContent className="p-5 space-y-3">
                    <h4 className="font-bold text-sm uppercase tracking-wider text-default-400 font-mono">
                      Key Takeaways
                    </h4>
                    <ul className="space-y-2">
                      {keyPoints.map((point, index) => (
                        <li key={index} className="flex gap-2 text-sm text-foreground/80">
                          <span className="text-accent font-bold">•</span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )}

              {/* Common Mistakes */}
              {commonMistakes && commonMistakes.length > 0 && (
                <Card className="border-danger/30 bg-danger/5 shadow-sm border">
                  <CardContent className="p-5 space-y-3">
                    <h4 className="font-bold text-sm uppercase tracking-wider text-danger font-mono flex items-center gap-1.5">
                      <AlertTriangle size={15} />
                      Common Engineering Mistakes
                    </h4>
                    <ul className="space-y-2">
                      {commonMistakes.map((mistake, index) => (
                        <li key={index} className="flex gap-2 text-xs text-danger/90">
                          <span className="font-bold">•</span>
                          <span>{mistake}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )}

              {/* Related Topics */}
              {relatedTopics && relatedTopics.length > 0 && (
                <div className="space-y-3">
                  <h4 className="font-bold text-sm uppercase tracking-wider text-default-400 font-mono">
                    Related Lessons
                  </h4>
                  <div className="flex flex-col gap-2">
                    {relatedTopics.map((topic) => (
                      <Link
                        key={topic.href}
                        href={topic.href}
                        className="flex items-center justify-between p-3 rounded-lg border border-divider hover:border-accent hover:bg-accent/5 transition-all text-sm font-medium group"
                      >
                        <span>{topic.title}</span>
                        <ArrowRight size={14} className="text-default-400 group-hover:text-accent transition-all group-hover:translate-x-1" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
