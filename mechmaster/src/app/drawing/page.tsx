"use client";

import { useState } from "react";
import { Card, CardContent, CardFooter, Button } from "@heroui/react";
import Link from "next/link";
import { FileText, ArrowRight, CheckCircle2, XCircle, Info, RefreshCw, HelpCircle } from "lucide-react";
import { drawingData } from "@/data/drawing/topics";
import { drawingExercisesData } from "@/data/drawing/exercises";

export default function DrawingHubPage() {
  // Quiz State
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [quizComplete, setQuizComplete] = useState(false);

  const currentQuestion = drawingExercisesData[currentQuestionIndex];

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
    
    if (currentQuestionIndex < drawingExercisesData.length - 1) {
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
    <div className="content-wrapper py-10 space-y-12 animate-fade-in">
      {/* Header */}
      <div className="space-y-4 max-w-3xl">
        <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-engineering-500 via-blueprint-500 to-neon-cyan bg-clip-text text-transparent w-fit">
          Engineering Drawing & Blueprint Reading
        </h1>
        <p className="text-lg text-default-500 leading-relaxed font-medium">
          Master the universal language of mechanical engineering. Learn 2D-to-3D projection systems, standard section hatching standards, auxiliary views, and test your blueprint reading skills with interactive inspection exercises.
        </p>
      </div>

      {/* Grid of Topics / Lessons */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
          <FileText className="text-accent" size={24} />
          Core Drawing Lessons
        </h2>
        
        <div className="grid sm:grid-cols-2 gap-6">
          {drawingData.map((topic) => (
            <Link key={topic.id} href={`/drawing/${topic.slug}`} className="block">
              <Card className="card-hover h-full border border-divider bg-background cursor-pointer flex flex-col justify-between">
                <CardContent className="p-6 space-y-3">
                  <span className="text-xs font-mono font-bold text-accent uppercase tracking-wider">
                    {topic.category}
                  </span>
                  <h3 className="font-bold text-xl text-foreground">{topic.title}</h3>
                  <p className="text-sm text-default-500 leading-relaxed">
                    {topic.description}
                  </p>
                </CardContent>
                <CardFooter className="border-t border-divider px-6 py-3 bg-default-50/50">
                  <span className="text-accent text-xs font-semibold inline-flex items-center gap-1">
                    Start Lesson
                    <ArrowRight size={12} />
                  </span>
                </CardFooter>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      {/* Interactive Blueprint Exercises Quiz */}
      <div className="border-t border-divider pt-10 space-y-6">
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <HelpCircle className="text-accent" size={24} />
            Blueprint Reading Exercises
          </h2>
          <p className="text-sm text-default-500">
            Put your knowledge to the test. Answer these multi-choice blueprint reading problems to evaluate your skills.
          </p>
        </div>

        <Card className="border border-divider bg-default-50/50 max-w-3xl shadow-sm">
          <CardContent className="p-6 sm:p-8 space-y-6">
            {!quizComplete ? (
              <div className="space-y-6">
                {/* Question Info */}
                <div className="flex justify-between items-center text-xs font-mono text-default-500 border-b border-divider pb-3">
                  <span>EXERCISE {currentQuestionIndex + 1} OF {drawingExercisesData.length}</span>
                  <span>SCORE: {score}/{currentQuestionIndex + (hasSubmitted ? 1 : 0)}</span>
                </div>

                {/* Question Text */}
                <div className="space-y-3">
                  <h3 className="text-lg font-bold text-foreground">
                    {currentQuestion.title}
                  </h3>
                  <p className="text-sm text-default-600 dark:text-default-300 leading-relaxed">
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
                      {currentQuestionIndex < drawingExercisesData.length - 1 ? "NEXT EXERCISE" : "FINISH PRACTICE"}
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
                  <h3 className="text-2xl font-bold text-foreground">Exercises Completed!</h3>
                  <p className="text-sm text-default-500 max-w-md mx-auto">
                    Excellent job! You have completed all the blueprint reading exercises. You got <span className="font-bold text-foreground">{score}</span> out of <span className="font-bold text-foreground">{drawingExercisesData.length}</span> correct.
                  </p>
                </div>
                <div className="flex justify-center gap-4">
                  <Button
                    variant="outline"
                    className="font-bold font-mono text-sm border-divider hover:bg-default-100"
                    onPress={handleRestartQuiz}
                  >
                    <RefreshCw size={14} className="mr-1" />
                    RETRY EXERCISES
                  </Button>
                  <Link href="/gdandt" className="inline-block">
                    <Button variant="primary" className="font-bold font-mono text-sm bg-accent text-white hover:bg-accent/90">
                      EXPLORE GD&T SYMBOLS
                    </Button>
                  </Link>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
