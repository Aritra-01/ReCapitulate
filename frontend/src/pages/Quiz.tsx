import { useEffect } from "react";
import { useParams, useNavigate, useSearchParams } from "react-router-dom";
import { useQuizStore } from "@/stores/quizStore";
import {
  useStartQuiz,
  useQuizQuestions,
  useQuizAnswer,
  useQuizBookmark,
  useSubmitQuiz,
  useAbandonQuiz,
  useQuizPause,
  useQuizResume,
} from "@/hooks/useQuiz";
import { Button } from "@/components/ui/Button";
import { Card, CardTitle, CardContent } from "@/components/ui/Card";
import { Progress } from "@/components/ui/Progress";
import { Badge } from "@/components/ui/Badge";
import { toast } from "@/hooks/useToast";
import {
  Bookmark,
  Flag,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  X,
  Check,
  X as XIcon,
  Clock,
  AlertTriangle,
} from "lucide-react";
import { cn, formatDuration } from "@/lib/utils";

const optionLetters = ["A", "B", "C", "D", "E", "F", "G", "H"];

export function Quiz() {
  const { sessionId } = useParams<{ sessionId: string }>();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const examId = searchParams.get("exam_id");
  const paperId = searchParams.get("paper_id");
  const mode = (searchParams.get("mode") as any) || "practice";
  const subjectId = searchParams.get("subject_id");
  const topicId = searchParams.get("topic_id");

  const {
    currentSession,
    questions,
    currentIndex,
    settings,
    isActive,
    isPaused,
    timeRemaining,
    setSession,
    setQuestions,
    setCurrentIndex,
    setIsActive,
    setIsPaused,
    setTimeRemaining,
    updateAnswer,
    toggleBookmark,
    nextQuestion,
    prevQuestion,
    reset,
  } = useQuizStore((state) => ({
    currentSession: state.currentSession,
    questions: state.questions,
    currentIndex: state.currentIndex,
    settings: state.settings,
    isActive: state.isActive,
    isPaused: state.isPaused,
    timeRemaining: state.timeRemaining,
    setSession: state.setSession,
    setQuestions: state.setQuestions,
    setCurrentIndex: state.setCurrentIndex,
    setIsActive: state.setIsActive,
    setIsPaused: state.setIsPaused,
    setTimeRemaining: state.setTimeRemaining,
    updateAnswer: state.updateAnswer,
    toggleBookmark: state.toggleBookmark,
    nextQuestion: state.nextQuestion,
    prevQuestion: state.prevQuestion,
    reset: state.reset,
  }));

  const startQuizMutation = useStartQuiz();
  const { data: quizQuestions } = useQuizQuestions(sessionId || "");
  const answerMutation = useQuizAnswer();
  const bookmarkMutation = useQuizBookmark();
  const submitQuizMutation = useSubmitQuiz();
  const abandonQuizMutation = useAbandonQuiz();
  const pauseQuizMutation = useQuizPause(sessionId || "");
  const resumeQuizMutation = useQuizResume(sessionId || "");

  const currentQuestion = questions[currentIndex];
  const isLastQuestion = currentIndex === questions.length - 1;
  const answeredCount = questions.filter((q) => q.is_attempted).length;
  const bookmarkedCount = questions.filter((q) => q.is_bookmarked).length;

  // Initialize quiz on mount
  useEffect(() => {
    if (sessionId && !currentSession && quizQuestions) {
      setSession(quizQuestions.session);
      setQuestions(
        quizQuestions.questions.map((q: any) => ({
          question: q.question,
          user_answer: q.user_answer,
          is_correct: q.is_correct,
          is_attempted: q.is_attempted,
          is_bookmarked: q.is_bookmarked,
          time_spent_seconds: q.time_spent_seconds,
        })),
      );
      setTimeRemaining(
        settings.time_limit_minutes ? settings.time_limit_minutes * 60 : 0,
      );
      setIsActive(true);
    } else if (!sessionId && examId && !currentSession) {
      startQuiz();
    }
  }, [sessionId, quizQuestions, examId, currentSession]);

  // Timer effect
  useEffect(() => {
    if (!isActive || isPaused || !settings.time_limit_minutes) return;

    const interval = setInterval(() => {
      const currentTime = useQuizStore.getState().timeRemaining;
      if (currentTime <= 1) {
        handleTimeUp();
        setTimeRemaining(0);
      } else {
        setTimeRemaining(currentTime - 1);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [isActive, isPaused, settings.time_limit_minutes]);

  const startQuiz = async () => {
    try {
      const session = await startQuizMutation.mutateAsync({
        exam_id: examId || undefined,
        subject_id: subjectId || undefined,
        topic_id: topicId || undefined,
        question_paper_id: paperId || undefined,
        mode,
        question_count: settings.question_count,
        time_limit_minutes: settings.time_limit_minutes,
        difficulty: settings.difficulty,
        shuffle_questions: settings.shuffle_questions,
        shuffle_options: settings.shuffle_options,
        show_explanation: settings.show_explanation,
        allow_review: settings.allow_review,
      });
      setSession(session);
      // Fetch questions for the new session
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to start quiz",
        variant: "danger",
      });
      navigate("/exams");
    }
  };

  const handleTimeUp = async () => {
    setIsActive(false);
    await submitQuiz();
  };

  const handleAnswer = async (answer: string | string[]) => {
    if (!currentQuestion || !sessionId) return;

    const question = currentQuestion.question;
    const startTime = Date.now();
    let isCorrect = false;

    if (question.question_type === "mcq") {
      isCorrect =
        question.options?.some(
          (opt: any) => opt.id === answer && opt.is_correct,
        ) || false;
    } else if (question.question_type === "msq") {
      const correctOptions =
        question.options
          ?.filter((opt: any) => opt.is_correct)
          .map((opt: any) => opt.id) || [];
      const userAnswers = Array.isArray(answer) ? answer : [answer];
      isCorrect =
        JSON.stringify(correctOptions.sort()) ===
        JSON.stringify(userAnswers.sort());
    }

    const timeSpent = Math.floor((Date.now() - startTime) / 1000);

    updateAnswer(question.id, answer, isCorrect, timeSpent);

    try {
      await answerMutation.mutateAsync({
        sessionId,
        questionId: question.id,
        answer,
        timeSpent,
      });
    } catch (error) {
      console.error("Failed to save answer:", error);
    }
  };

  const handleBookmark = async () => {
    if (!currentQuestion || !sessionId) return;

    toggleBookmark(currentQuestion.question.id);

    try {
      await bookmarkMutation.mutateAsync({
        sessionId,
        questionId: currentQuestion.question.id,
      });
    } catch (error) {
      console.error("Failed to toggle bookmark:", error);
    }
  };

  const handleNext = () => {
    if (!isLastQuestion) nextQuestion();
  };

  const handlePrev = () => {
    if (currentIndex > 0) prevQuestion();
  };

  const handlePause = async () => {
    try {
      await pauseQuizMutation.mutateAsync();
      setIsPaused(true);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to pause quiz",
        variant: "danger",
      });
    }
  };

  const handleResume = async () => {
    try {
      await resumeQuizMutation.mutateAsync();
      setIsPaused(false);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to resume quiz",
        variant: "danger",
      });
    }
  };

  const buildAnswers = () => {
    return questions.map(
      (
        q,
      ): {
        question_id: string;
        answer: string | string[];
        time_spent_seconds: number;
      } => ({
        question_id: q.question.id,
        answer: q.user_answer ?? "",
        time_spent_seconds: q.time_spent_seconds || 0,
      }),
    );
  };

  const handleSubmit = async () => {
    if (!sessionId) return;

    try {
      setIsActive(false);
      await submitQuizMutation.mutateAsync({
        id: sessionId,
        data: {
          session_id: sessionId,
          answers: buildAnswers(),
          force_submit: true,
        },
      });
      navigate(`/quiz/${sessionId}/result`);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to submit quiz",
        variant: "danger",
      });
      setIsActive(true);
    }
  };

  const handleAbandon = async () => {
    if (!sessionId) return;

    if (
      !confirm(
        "Are you sure you want to abandon this quiz? Your progress will be lost.",
      )
    )
      return;

    try {
      await abandonQuizMutation.mutateAsync(sessionId);
      reset();
      navigate("/dashboard");
      toast({ title: "Quiz abandoned", variant: "info" });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to abandon quiz",
        variant: "danger",
      });
    }
  };

  const submitQuiz = async () => {
    if (!sessionId) return;
    try {
      await submitQuizMutation.mutateAsync({
        id: sessionId,
        data: {
          session_id: sessionId,
          answers: buildAnswers(),
          force_submit: true,
        },
      });
      navigate(`/quiz/${sessionId}/result`);
    } catch (error) {
      console.error("Submit failed:", error);
    }
  };

  const isInitialLoading = !sessionId && examId && !currentSession;

  if (!currentQuestion && !isInitialLoading) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
      </div>
    );
  }

  const question = currentQuestion?.question;
  const progress =
    questions.length > 0 ? ((currentIndex + 1) / questions.length) * 100 : 0;

  return (
    <div className="h-screen flex flex-col bg-background">
      {/* Top Bar */}
      <header className="sticky top-0 z-20 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container-app h-14 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={handleAbandon}>
              <X className="h-4 w-4 mr-1" />
              Quit
            </Button>
            <div className="hidden sm:block">
              <span className="text-sm font-medium">
                Question {currentIndex + 1} of {questions.length}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {settings.time_limit_minutes && (
              <div
                className={cn(
                  "flex items-center gap-2 px-3 py-1 rounded-lg text-sm font-mono font-medium",
                  timeRemaining < 60
                    ? "bg-destructive/10 text-destructive animate-pulse"
                    : "bg-muted text-foreground",
                )}
              >
                <Clock className="h-4 w-4" />
                {formatDuration(Math.ceil(timeRemaining / 60))}
              </div>
            )}

            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handleBookmark}
                className={cn(
                  currentQuestion?.is_bookmarked &&
                    "bg-warning/10 text-warning border-warning",
                )}
              >
                <Bookmark
                  className={cn(
                    "h-4 w-4",
                    currentQuestion?.is_bookmarked && "fill-warning",
                  )}
                />
                <span className="hidden sm:inline">{bookmarkedCount}</span>
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={isPaused ? handleResume : handlePause}
              >
                {isPaused ? (
                  <>
                    <Play className="h-4 w-4 mr-1" />
                    Resume
                  </>
                ) : (
                  <>
                    <Pause className="h-4 w-4 mr-1" />
                    Pause
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="h-1.5 bg-muted">
          <Progress value={progress} max={100} className="h-1.5 rounded-none" />
        </div>
      </header>

      {/* Question Area */}
      <main className="flex-1 overflow-y-auto p-4 lg:p-6">
        <div className="container-app max-w-4xl">
          {/* Question Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
            <div className="flex items-center gap-2 flex-wrap">
              <Badge variant="secondary">
                {question?.question_type?.toUpperCase() || "MCQ"}
              </Badge>
              <Badge
                variant={
                  question?.difficulty === "easy"
                    ? "success"
                    : question?.difficulty === "medium"
                      ? "warning"
                      : "danger"
                }
              >
                {question?.difficulty?.charAt(0).toUpperCase() +
                  question?.difficulty?.slice(1) || "Medium"}
              </Badge>
              {question?.marks && (
                <Badge variant="outline">{question.marks} marks</Badge>
              )}
              {question?.negative_marks && (
                <Badge variant="destructive">
                  -{question.negative_marks} penalty
                </Badge>
              )}
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={handlePrev}
                disabled={currentIndex === 0}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <span className="text-sm font-medium w-20 text-center">
                {currentIndex + 1} / {questions.length}
              </span>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleNext}
                disabled={isLastQuestion}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Question Card */}
          <Card>
            <CardContent className="p-6">
              <div className="prose prose-slate dark:prose-invert max-w-none">
                <p className="text-lg leading-relaxed mb-6">
                  {question?.question_text}
                </p>
              </div>

              {/* Options */}
              {question?.options && question.options.length > 0 && (
                <div className="space-y-2">
                  {question.options.map((option, idx) => {
                    const isSelected =
                      currentQuestion?.user_answer === option.id ||
                      (Array.isArray(currentQuestion?.user_answer) &&
                        currentQuestion.user_answer.includes(option.id));
                    const isCorrect = option.is_correct;
                    const showResult =
                      currentQuestion?.is_attempted &&
                      settings.show_explanation;

                    return (
                      <button
                        key={option.id}
                        onClick={() =>
                          handleAnswer(
                            question.question_type === "msq"
                              ? [
                                  ...(Array.isArray(
                                    currentQuestion?.user_answer,
                                  )
                                    ? currentQuestion.user_answer
                                    : []),
                                  option.id,
                                ].filter((v, i, a) => a.indexOf(v) === i)
                              : option.id,
                          )
                        }
                        disabled={
                          currentQuestion?.is_attempted || !isActive || isPaused
                        }
                        className={cn(
                          "relative w-full p-4 rounded-lg border-2 text-left transition-all duration-200",
                          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                          "disabled:opacity-70",
                          isSelected &&
                            !showResult &&
                            "border-primary bg-primary/5",
                          showResult &&
                            isSelected &&
                            isCorrect &&
                            "border-success bg-success/5",
                          showResult &&
                            isSelected &&
                            !isCorrect &&
                            "border-destructive bg-destructive/5",
                          showResult &&
                            !isSelected &&
                            isCorrect &&
                            "border-success bg-success/5",
                          !isSelected &&
                            !showResult &&
                            "border-border hover:border-primary/50 hover:bg-accent/50",
                        )}
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className={cn(
                              "flex h-8 w-8 items-center justify-center rounded-full border font-medium text-sm",
                              isSelected &&
                                !showResult &&
                                "border-primary bg-primary text-primary-foreground",
                              showResult &&
                                isSelected &&
                                isCorrect &&
                                "border-success bg-success text-success-foreground",
                              showResult &&
                                isSelected &&
                                !isCorrect &&
                                "border-destructive bg-destructive text-destructive-foreground",
                              showResult &&
                                !isSelected &&
                                isCorrect &&
                                "border-success bg-success text-success-foreground",
                              !isSelected && !showResult && "border-border",
                            )}
                          >
                            {optionLetters[idx]}
                          </span>
                          <span className="flex-1">{option.option_text}</span>
                          {showResult && isCorrect && (
                            <Check className="h-5 w-5 text-success" />
                          )}
                          {showResult && isSelected && !isCorrect && (
                            <XIcon className="h-5 w-5 text-destructive" />
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Numerical Input */}
              {question?.question_type === "numerical" && (
                <div className="mt-4">
                  <label className="block text-sm font-medium mb-2">
                    Enter your answer
                  </label>
                  <input
                    type="text"
                    value={(currentQuestion?.user_answer as string) || ""}
                    onChange={(e) => handleAnswer(e.target.value)}
                    disabled={
                      currentQuestion?.is_attempted || !isActive || isPaused
                    }
                    className={cn(
                      "w-full max-w-xs px-4 py-3 rounded-lg border border-input bg-background text-lg font-mono",
                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      currentQuestion?.is_attempted &&
                        "border-success bg-success/5",
                    )}
                    placeholder="Enter numerical answer"
                  />
                </div>
              )}

              {/* Explanation */}
              {currentQuestion?.is_attempted &&
                settings.show_explanation &&
                question?.explanation && (
                  <div className="mt-6 p-4 rounded-lg bg-muted/50 border border-border">
                    <div className="flex items-start gap-2">
                      <AlertTriangle className="h-5 w-5 text-warning mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="font-medium mb-1">Explanation</p>
                        <p className="text-sm text-muted-foreground">
                          {question.explanation}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
            </CardContent>
          </Card>

          {/* Question Navigator */}
          <Card className="mt-4">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-3">
                <CardTitle className="text-sm">Question Navigator</CardTitle>
                <span className="text-sm text-muted-foreground">
                  {answeredCount}/{questions.length} answered
                </span>
              </div>
              <div
                className="grid grid-cols-10 gap-2"
                role="tablist"
                aria-label="Question navigator"
              >
                {questions.map((q, idx) => (
                  <button
                    key={q.question.id}
                    onClick={() => setCurrentIndex(idx)}
                    className={cn(
                      "aspect-square rounded-lg border-2 font-medium transition-all duration-200",
                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      idx === currentIndex && "border-primary bg-primary/10",
                      q.is_bookmarked && "border-warning bg-warning/10",
                      q.is_attempted &&
                        !q.is_bookmarked &&
                        "border-success bg-success/10",
                      !q.is_attempted && !q.is_bookmarked && "border-border",
                    )}
                    aria-label={`Question ${idx + 1}`}
                    aria-selected={idx === currentIndex}
                    role="tab"
                  >
                    {idx + 1}
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      {/* Bottom Actions */}
      <footer className="border-t border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 p-4">
        <div className="container-app max-w-4xl flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              onClick={handlePrev}
              disabled={currentIndex === 0}
            >
              <ChevronLeft className="h-4 w-4 mr-1" />
              Previous
            </Button>
            <Button
              variant="ghost"
              onClick={handleNext}
              disabled={isLastQuestion}
            >
              Next
              <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
          </div>
          <div className="flex items-center gap-3">
            {isLastQuestion ? (
              <Button onClick={handleSubmit} size="lg" className="gap-2">
                <Flag className="h-4 w-4" />
                Submit Quiz
              </Button>
            ) : (
              <Button variant="outline" onClick={handleNext} size="lg">
                Next Question
                <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            )}
          </div>
        </div>
      </footer>
    </div>
  );
}
