"use client";

import { useState } from "react";
import { Card, CardContent, Button } from "@heroui/react";
import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import { ArrowLeft, CheckCircle2, XCircle, Info, RefreshCw, HelpCircle, ArrowRight } from "lucide-react";
import { gdandtQuizzes } from "@/data/quizzes/gdandt-quiz";

export default function QuizPlayerPage() {
  const { quizId } = useParams() as { quizId: string };
  const quiz = gdandtQuizzes.find((q) => q.id === quizId);

  if (!quiz) {
    notFound();
  }

  // Quiz State
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [quizComplete, setQuizComplete] = useState(false);

  const currentQuestion = quiz.questions[currentQuestionIndex];

  const handleOptionSelect = (option: string) => {
    if (hasSubmitted) return;
    setSelectedOption(option);
  };

  const handleCheckAnswer = () => {
    if (!selectedOption || hasSubmitted) return;
    
    setHasSubmitted(true);
    if (selectedOption === currentQuestion.correctAnswer) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    setSelectedOption(null);
    setHasSubmitted(false);
    
    if (currentQuestionIndex < quiz.questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    } else {
      setQuizComplete(true);
    }
  };

  const handleRestartQuiz = () => {
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setHasSubmitted(false);
    setScore(0);
    setQuizComplete(false);
  };

  return (
    <div className="content-wrapper py-10 space-y-8 animate-fade-in max-w-3xl">
      {/* Header */}
      <div className="space-y-4">
        <Link
          href="/quiz"
          className="inline-flex items-center text-sm text-default-500 hover:text-accent transition-colors gap-1.5 font-medium w-fit"
        >
          <ArrowLeft size={16} />
          Back to Quiz Hub
        </Link>
        <div className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight text-foreground">{quiz.title}</h1>
          <p className="text-default-500 text-sm">{quiz.description}</p>
        </div>
      </div>

      {/* Quiz Card */}
      <Card className="border border-divider bg-default-50/50 shadow-sm">
        <CardContent className="p-6 sm:p-8 space-y-6">
          {!quizComplete ? (
            <div className="space-y-6">
              {/* Question Info */}
              <div className="flex justify-between items-center text-xs font-mono text-default-500 border-b border-divider pb-3">
                <span>QUESTION {currentQuestionIndex + 1} OF {quiz.questions.length}</span>
                <span>SCORE: {score}/{currentQuestionIndex + (hasSubmitted ? 1 : 0)}</span>
              </div>

              {/* Question Text */}
              <div className="space-y-3">
                <p className="text-base text-foreground font-semibold leading-relaxed">
                  {currentQuestion.question}
                </p>
              </div>

              {/* Options Grid */}
              <div className="space-y-3">
                {currentQuestion.options.map((option, idx) => {
                  const isSelected = selectedOption === option;
                  const isCorrect = option === currentQuestion.correctAnswer;
                  const isWrong = isSelected && !isCorrect;
                  
                  let borderClass = "border-divider bg-background hover:bg-default-100";
                  let checkIcon = null;

                  if (hasSubmitted) {
                    if (isCorrect) {
                      borderClass = "border-success bg-success/10 text-success-700 dark:text-success-400";
                      checkIcon = <CheckCircle2 size={16} className="text-success shrink-0" />;
                    } else if (isWrong) {
                      borderClass = "border-danger bg-danger/10 text-danger-700 dark:text-danger-400";
                      checkIcon = <XCircle size={16} className="text-danger shrink-0" />;
                    } else {
                      borderClass = "border-divider opacity-50 bg-background";
                    }
                  } else if (isSelected) {
                    borderClass = "border-accent bg-accent/5 ring-1 ring-accent text-accent-700 dark:text-accent-400";
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => handleOptionSelect(option)}
                      disabled={hasSubmitted}
                      className={`w-full flex items-center justify-between text-left p-4 rounded-xl border text-sm font-medium transition-all ${borderClass}`}
                    >
                      <span className="flex items-center gap-3">
                        <span className="w-6 h-6 rounded-full border border-divider flex items-center justify-center text-xs font-mono bg-default-50 shrink-0">
                          {String.fromCharCode(65 + idx)}
                        </span>
                        <span>{option}</span>
                      </span>
                      {checkIcon}
                    </button>
                  );
                })}
              </div>

              {/* Explanation */}
              {hasSubmitted && (
                <div className="border border-divider/60 bg-background/50 rounded-xl p-4 flex gap-3 text-xs leading-relaxed text-default-600 dark:text-default-300">
                  <Info size={18} className="text-accent shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <span className="font-bold text-foreground">Explanation:</span>
                    <p>{currentQuestion.explanation}</p>
                  </div>
                </div>
              )}

              {/* Control Actions */}
              <div className="flex justify-end pt-2">
                {!hasSubmitted ? (
                  <Button
                    variant="primary"
                    className="font-bold font-mono text-sm px-6 bg-accent text-white hover:bg-accent/90"
                    isDisabled={!selectedOption}
                    onPress={handleCheckAnswer}
                  >
                    SUBMIT ANSWER
                  </Button>
                ) : (
                  <Button
                    variant="primary"
                    className="font-bold font-mono text-sm px-6 inline-flex items-center gap-1 bg-accent text-white hover:bg-accent/90"
                    onPress={handleNextQuestion}
                  >
                    {currentQuestionIndex < quiz.questions.length - 1 ? "NEXT QUESTION" : "FINISH QUIZ"}
                    <ArrowRight size={14} />
                  </Button>
                )}
              </div>
            </div>
          ) : (
            <div className="text-center py-8 space-y-6">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-success/15 border border-success/30 text-success">
                <CheckCircle2 size={36} />
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-bold text-foreground">Quiz Completed!</h3>
                <p className="text-sm text-default-500 max-w-md mx-auto">
                  You scored <span className="font-bold text-foreground">{score}</span> out of <span className="font-bold text-foreground">{quiz.questions.length}</span> correct.
                </p>
              </div>
              <div className="flex justify-center gap-4">
                <Button
                  variant="outline"
                  className="font-bold font-mono text-sm border-divider hover:bg-default-100"
                  onPress={handleRestartQuiz}
                >
                  <RefreshCw size={14} className="mr-1" />
                  RETRY QUIZ
                </Button>
                <Link href="/dashboard" className="inline-block">
                  <Button variant="primary" className="font-bold font-mono text-sm bg-accent text-white hover:bg-accent/90">
                    BACK TO DASHBOARD
                  </Button>
                </Link>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
