import { useQueryClient } from "@tanstack/react-query";
import { useSRSItems, useSRSReview } from "@/hooks/useProgress";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Progress } from "@/components/ui/Progress";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/Tabs";
import { toast } from "@/hooks/useToast";
import { formatDate, cn } from "@/lib/utils";
import {
  Brain,
  Clock,
  RotateCcw,
  CheckCircle,
  XCircle,
  MinusCircle,
  AlertTriangle,
  Trophy,
  BookOpen,
  RefreshCw,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useState, useMemo } from "react";

const gradeColors = {
  again: "destructive",
  hard: "warning",
  good: "success",
  easy: "primary",
};

export function SRSReview() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [selectedGrade, setSelectedGrade] = useState<
    "again" | "hard" | "good" | "easy" | null
  >(null);
  const [isReviewing, setIsReviewing] = useState(false);

  const {
    data: items,
    isLoading,
    refetch,
  } = useSRSItems({ due_only: true, limit: 50 });

  const reviewMutation = useSRSReview();
  const queryClient = useQueryClient();

  const currentItem = items?.items?.[currentIndex];
  const itemsLength = items?.items?.length || 0;
  const progress =
    itemsLength > 0 ? ((currentIndex + 1) / itemsLength) * 100 : 0;
  const isLastItem = currentIndex === itemsLength - 1;

  // Compute stats from items data
  const computedStats = useMemo(() => {
    const allItems = items?.items || [];
    return {
      due_now: allItems.filter(
        (i) => i.next_review_at && new Date(i.next_review_at) <= new Date(),
      ).length,
      due_today: allItems.filter(
        (i) =>
          i.next_review_at &&
          new Date(i.next_review_at) <= new Date(Date.now() + 86400000),
      ).length,
      learning: allItems.filter((i) => i.repetitions === 0).length,
      review: allItems.filter((i) => i.repetitions > 0 && i.repetitions < 8)
        .length,
      mastered: allItems.filter((i) => i.repetitions >= 8).length,
    };
  }, [items?.items]);

  const handleGrade = async (grade: "again" | "hard" | "good" | "easy") => {
    if (!currentItem) return;

    setSelectedGrade(grade);
    setIsReviewing(true);

    // Map grades to SM-2 quality ratings
    const qualityMap: Record<
      "again" | "hard" | "good" | "easy",
      0 | 1 | 2 | 3 | 4 | 5
    > = { again: 0, hard: 3, good: 4, easy: 5 };
    const quality = qualityMap[grade] as 0 | 1 | 2 | 3 | 4 | 5;

    try {
      await reviewMutation.mutateAsync({
        item: currentItem,
        quality,
      });

      // Move to next item
      if (isLastItem) {
        toast({
          title: "Review Complete!",
          description: "All due cards reviewed.",
          variant: "success",
        });
        setCurrentIndex(0);
        setShowAnswer(false);
        setSelectedGrade(null);
        refetch();
        queryClient.invalidateQueries({ queryKey: ["srs", "items"] });
      } else {
        setCurrentIndex(currentIndex + 1);
        setShowAnswer(false);
        setSelectedGrade(null);
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to submit review",
        variant: "danger",
      });
    } finally {
      setIsReviewing(false);
    }
  };

  const handleShowAnswer = () => {
    setShowAnswer(true);
  };

  const handleSkip = () => {
    if (isLastItem) {
      setCurrentIndex(0);
    } else {
      setCurrentIndex(currentIndex + 1);
    }
    setShowAnswer(false);
    setSelectedGrade(null);
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-muted rounded w-1/4" />
          <div className="h-4 bg-muted rounded w-1/2" />
        </div>
        <Card>
          <CardContent className="p-6 h-96" />
        </Card>
      </div>
    );
  }

  if (!items?.items?.length) {
    return (
      <div className="text-center py-12">
        <Brain className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
        <h2 className="text-xl font-semibold mb-2">No cards due for review</h2>
        <p className="text-muted-foreground mb-6">
          Great job! You're all caught up.
        </p>
        <div className="flex gap-2 justify-center">
          <Button variant="outline" onClick={() => refetch()}>
            <RefreshCw className="h-4 w-4 mr-2" /> Check Again
          </Button>
          <Button asChild>
            <a href="/quiz/start?mode=practice">Start Practice Quiz</a>
          </Button>
        </div>
      </div>
    );
  }

  const question = currentItem?.question;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">SRS Review</h1>
          <p className="text-muted-foreground">
            {itemsLength} card{itemsLength !== 1 ? "s" : ""} due •
            {currentIndex + 1} of {itemsLength}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={() => refetch()}>
            <RefreshCw className="h-4 w-4 mr-2" /> Refresh
          </Button>
        </div>
      </div>

      {/* Progress Bar */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium">Session Progress</span>
            <span className="text-sm text-muted-foreground">
              {currentIndex + 1} / {itemsLength}
            </span>
          </div>
          <Progress value={progress} max={100} className="h-3" />
        </CardContent>
      </Card>

      {/* Stats Row */}
      <div className="grid gap-4 sm:grid-cols-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Due Now</p>
                <p className="text-2xl font-bold">
                  {computedStats.due_now || 0}
                </p>
              </div>
              <div className="p-3 rounded-xl bg-destructive/10 text-destructive">
                <AlertTriangle className="h-6 w-6" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Due Today</p>
                <p className="text-2xl font-bold">
                  {computedStats.due_today || 0}
                </p>
              </div>
              <div className="p-3 rounded-xl bg-warning/10 text-warning">
                <Clock className="h-6 w-6" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Learning</p>
                <p className="text-2xl font-bold">
                  {computedStats.learning || 0}
                </p>
              </div>
              <div className="p-3 rounded-xl bg-primary/10 text-primary">
                <BookOpen className="h-6 w-6" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Mastered</p>
                <p className="text-2xl font-bold">
                  {computedStats.mastered || 0}
                </p>
              </div>
              <div className="p-3 rounded-xl bg-success/10 text-success">
                <Trophy className="h-6 w-6" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Review Card */}
      <Card className="h-[50vh] min-h-[400px]">
        <CardContent className="p-6 h-full flex flex-col">
          {/* Question Header */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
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
                {question?.difficulty
                  ? question.difficulty.charAt(0).toUpperCase() +
                    question.difficulty.slice(1)
                  : "Medium"}
              </Badge>
              {question?.subject && (
                <Badge variant="outline">{question.subject.name}</Badge>
              )}
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>Interval: {currentItem?.interval_days || 0}d</span>
              <span>Ease: {(currentItem?.ease_factor || 2.5).toFixed(2)}</span>
            </div>
          </div>

          {/* Question Text */}
          <div className="prose prose-slate dark:prose-invert max-w-none flex-1 mb-6">
            <p className="text-xl leading-relaxed">{question?.question_text}</p>
          </div>

          {/* Options */}
          {!showAnswer && question?.options && question.options.length > 0 && (
            <div className="space-y-2 mb-6">
              {question.options.map((option) => (
                <div
                  key={option.id}
                  className="p-4 rounded-lg border border-border bg-muted/50"
                >
                  <p className="text-sm">{option.option_text}</p>
                  {option.is_correct && (
                    <p className="text-xs text-success mt-1">
                      ✓ Correct answer
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}

          {question?.question_type === "numerical" && !showAnswer && (
            <div className="mb-6 p-4 rounded-lg border border-border bg-muted/50">
              <p className="text-sm text-muted-foreground">
                Numerical answer question
              </p>
              <p className="text-lg font-mono font-bold mt-1">
                {question.options?.find((o) => o.is_correct)?.option_text ||
                  "N/A"}
              </p>
            </div>
          )}

          {/* Show Answer Button / Answer Reveal */}
          {!showAnswer ? (
            <Button
              onClick={handleShowAnswer}
              className="w-full py-4 text-lg mb-4"
              size="lg"
            >
              <RotateCcw className="h-5 w-5 mr-2" /> Show Answer
            </Button>
          ) : (
            <div className="space-y-4 mb-4">
              {/* Explanation */}
              {question?.explanation && (
                <div className="p-4 rounded-lg bg-muted/50 border border-border">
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

              {/* Grade Buttons */}
              <div className="grid grid-cols-2 gap-3">
                {[
                  {
                    grade: "again" as const,
                    label: "Again",
                    desc: "< 1 min",
                    Icon: XCircle,
                  },
                  {
                    grade: "hard" as const,
                    label: "Hard",
                    desc: "< 10 min",
                    Icon: MinusCircle,
                  },
                  {
                    grade: "good" as const,
                    label: "Good",
                    desc: "< 1 day",
                    Icon: CheckCircle,
                  },
                  {
                    grade: "easy" as const,
                    label: "Easy",
                    desc: "< 4 days",
                    Icon: Trophy,
                  },
                ].map(({ grade, label, desc, Icon }) => (
                  <Button
                    key={grade}
                    onClick={() => handleGrade(grade)}
                    disabled={isReviewing}
                    variant={selectedGrade === grade ? "secondary" : "outline"}
                    className={cn(
                      "h-20 flex-col gap-2",
                      selectedGrade === grade &&
                        `bg-${gradeColors[grade]}/10 border-${gradeColors[grade]}`,
                    )}
                  >
                    <Icon
                      className={cn(
                        "h-5 w-5",
                        selectedGrade === grade && `text-${gradeColors[grade]}`,
                      )}
                    />
                    <span className="font-medium">{label}</span>
                    <span className="text-xs text-muted-foreground">
                      {desc}
                    </span>
                  </Button>
                ))}
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="flex items-center justify-between pt-4 border-t border-border">
            <Button
              variant="ghost"
              onClick={() => setCurrentIndex(Math.max(0, currentIndex - 1))}
              disabled={currentIndex === 0}
            >
              <ChevronLeft className="h-4 w-4 mr-1" />
              Previous
            </Button>
            <span className="text-sm text-muted-foreground">
              Card {currentIndex + 1} of {itemsLength}
            </span>
            <Button variant="ghost" onClick={handleSkip} disabled={isReviewing}>
              Skip
              <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Upcoming Cards Preview */}
      {itemsLength > 1 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Upcoming in This Session
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-2 overflow-x-auto pb-2">
              {items?.items
                ?.slice(currentIndex + 1, currentIndex + 6)
                .map((item, idx) => (
                  <div
                    key={item.id}
                    className="flex-shrink-0 w-40 p-3 rounded-lg bg-muted/50 border border-border"
                  >
                    <p className="text-xs font-medium line-clamp-1">
                      {item.question?.question_text}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {item.question?.subject?.name || "Unknown"} •{" "}
                      {item.interval_days}d
                    </p>
                    {idx === 0 && (
                      <Badge variant="secondary" className="mt-1 text-xs">
                        Next
                      </Badge>
                    )}
                  </div>
                ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Tabs for different views */}
      <Tabs defaultValue="due" className="space-y-4 mt-6">
        <TabsList>
          <TabsTrigger value="due">
            Due Now ({computedStats.due_now || 0})
          </TabsTrigger>
          <TabsTrigger value="learning">
            Learning ({computedStats.learning || 0})
          </TabsTrigger>
          <TabsTrigger value="review">
            Review ({computedStats.review || 0})
          </TabsTrigger>
          <TabsTrigger value="mastered">
            Mastered ({computedStats.mastered || 0})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="due">
          <Card>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="p-4 text-left text-sm font-medium text-muted-foreground">
                        Question
                      </th>
                      <th className="p-4 text-left text-sm font-medium text-muted-foreground w-32">
                        Subject
                      </th>
                      <th className="p-4 text-left text-sm font-medium text-muted-foreground w-24">
                        Interval
                      </th>
                      <th className="p-4 text-left text-sm font-medium text-muted-foreground w-24">
                        Ease
                      </th>
                      <th className="p-4 text-left text-sm font-medium text-muted-foreground w-24">
                        Due
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {items?.items?.slice(0, 20).map((item) => (
                      <tr key={item.id} className="hover:bg-muted/50">
                        <td className="p-4">
                          <p className="text-sm line-clamp-1 max-w-xs">
                            {item.question?.question_text}
                          </p>
                        </td>
                        <td className="p-4 text-sm text-muted-foreground">
                          {item.question?.subject?.name || "Unknown"}
                        </td>
                        <td className="p-4 text-sm">{item.interval_days}d</td>
                        <td className="p-4 text-sm font-mono">
                          {item.ease_factor?.toFixed(2)}
                        </td>
                        <td className="p-4 text-sm text-muted-foreground">
                          {formatDate(item.next_review_at)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="learning">
          <div className="text-center py-8 text-muted-foreground">
            <Brain className="mx-auto h-12 w-12 mb-4" />
            <p>
              Learning cards will appear here when you start reviewing new
              cards.
            </p>
          </div>
        </TabsContent>

        <TabsContent value="review">
          <div className="text-center py-8 text-muted-foreground">
            <RotateCcw className="mx-auto h-12 w-12 mb-4" />
            <p>Review cards will appear here based on your SRS schedule.</p>
          </div>
        </TabsContent>

        <TabsContent value="mastered">
          <div className="text-center py-8 text-muted-foreground">
            <Trophy className="mx-auto h-12 w-12 mb-4 text-success" />
            <p>Mastered cards have long intervals and are rarely reviewed.</p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
