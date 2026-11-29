import { useParams, Link, useNavigate } from "react-router-dom";
import { useQuizResult } from "@/hooks/useQuiz";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Progress } from "@/components/ui/Progress";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/Tabs";
import {
  CheckCircle,
  XCircle,
  Clock,
  Award,
  TrendingUp,
  Target,
  Brain,
  ArrowLeft,
  RefreshCw,
  BookOpen,
  AlertTriangle,
} from "lucide-react";
import { cn, formatDate, formatDuration, getScoreColor } from "@/lib/utils";

export function QuizResult() {
  const { sessionId } = useParams<{ sessionId: string }>();
  const navigate = useNavigate();

  const { data: result, isLoading, error, refetch } = useQuizResult(sessionId!);

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-muted rounded w-1/4" />
          <div className="h-4 bg-muted rounded w-1/2" />
        </div>
        <div className="grid gap-4 sm:grid-cols-4">
          {[...Array(4)].map((_, i) => (
            <Card key={i}>
              <CardContent className="p-6 h-24" />
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (error || !result) {
    return (
      <div className="text-center py-12">
        <XCircle className="mx-auto h-12 w-12 text-destructive mb-4" />
        <h2 className="text-xl font-semibold mb-2">Result not found</h2>
        <p className="text-muted-foreground mb-4">
          Unable to load quiz results.
        </p>
        <div className="flex gap-2 justify-center">
          <Button variant="outline" onClick={() => refetch()}>
            <RefreshCw className="h-4 w-4 mr-2" /> Retry
          </Button>
          <Button asChild>
            <Link to="/dashboard">Back to Dashboard</Link>
          </Button>
        </div>
      </div>
    );
  }

  const { session, questions, subject_breakdown, topic_breakdown } = result;
  const scoreColor = getScoreColor(session.percentage);

  const correctCount = questions.filter((q) => q.is_correct).length;
  const incorrectCount = questions.filter(
    (q) => q.is_attempted && !q.is_correct,
  ).length;
  const skippedCount = questions.filter((q) => !q.is_attempted).length;

  const handleRetake = () => {
    navigate(
      `/quiz/start?exam_id=${session.exam_id}&subject_id=${session.subject_id}&topic_id=${session.topic_id}&question_paper_id=${session.question_paper_id}&mode=${session.mode}`,
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Quiz Results</h1>
          <p className="text-muted-foreground">
            {session.mode.replace("_", " ")} • {formatDate(session.started_at)}
            {session.completed_at &&
              ` • Completed ${formatDate(session.completed_at)}`}
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleRetake}>
            <RefreshCw className="h-4 w-4 mr-2" /> Retake Quiz
          </Button>
          <Button asChild>
            <Link to="/dashboard">
              <ArrowLeft className="h-4 w-4 mr-2" /> Dashboard
            </Link>
          </Button>
        </div>
      </div>

      {/* Score Summary */}
      <Card>
        <CardContent className="p-6">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {/* Main Score */}
            <div className="lg:col-span-2 sm:col-span-2 flex flex-col sm:flex-row items-start sm:items-center gap-6">
              <div className="relative">
                <svg
                  className="w-32 h-32 transform -rotate-90"
                  viewBox="0 0 100 100"
                >
                  <circle
                    cx="50"
                    cy="50"
                    r="45"
                    className="text-muted"
                    fill="none"
                    strokeWidth="10"
                    stroke="currentColor"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="45"
                    className={cn(
                      "text-" + scoreColor,
                      "transition-all duration-1000",
                    )}
                    fill="none"
                    strokeWidth="10"
                    stroke="currentColor"
                    strokeDasharray={283}
                    strokeDashoffset={283 - (283 * session.percentage) / 100}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-4xl font-bold text-foreground">
                    {session.percentage.toFixed(1)}%
                  </span>
                  <span className="text-sm text-muted-foreground">
                    Accuracy
                  </span>
                </div>
              </div>
              <div className="flex-1 space-y-3">
                <div className="flex items-center gap-2">
                  <Badge
                    variant={
                      scoreColor === "success"
                        ? "success"
                        : scoreColor === "warning"
                          ? "warning"
                          : "danger"
                    }
                    className="text-lg px-4 py-2"
                  >
                    {session.percentage >= 70
                      ? "Excellent!"
                      : session.percentage >= 40
                        ? "Good Effort"
                        : "Keep Practicing"}
                  </Badge>
                </div>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div className="p-3 rounded-lg bg-success/10">
                    <p className="text-2xl font-bold text-success">
                      {correctCount}
                    </p>
                    <p className="text-xs text-muted-foreground">Correct</p>
                  </div>
                  <div className="p-3 rounded-lg bg-destructive/10">
                    <p className="text-2xl font-bold text-destructive">
                      {incorrectCount}
                    </p>
                    <p className="text-xs text-muted-foreground">Incorrect</p>
                  </div>
                  <div className="p-3 rounded-lg bg-muted">
                    <p className="text-2xl font-bold text-muted-foreground">
                      {skippedCount}
                    </p>
                    <p className="text-xs text-muted-foreground">Skipped</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                <div className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-muted-foreground" />
                  <span className="text-sm font-medium">Time Taken</span>
                </div>
                <span className="font-semibold">
                  {formatDuration(session.time_taken_seconds)}
                </span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                <div className="flex items-center gap-2">
                  <Target className="h-5 w-5 text-muted-foreground" />
                  <span className="text-sm font-medium">Questions</span>
                </div>
                <span className="font-semibold">
                  {session.attempted_questions}/{session.total_questions}
                </span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                <div className="flex items-center gap-2">
                  <Award className="h-5 w-5 text-muted-foreground" />
                  <span className="text-sm font-medium">Score</span>
                </div>
                <span className="font-semibold">
                  {session.score}/
                  {session.total_questions *
                    (session.settings?.question_count || 1)}
                </span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                <div className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-muted-foreground" />
                  <span className="text-sm font-medium">Mode</span>
                </div>
                <span className="font-semibold capitalize">
                  {session.mode.replace("_", " ")}
                </span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tabs */}
      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="questions">
            Questions ({questions.length})
          </TabsTrigger>
          {subject_breakdown && subject_breakdown.length > 0 && (
            <TabsTrigger value="subjects">
              Subjects ({subject_breakdown.length})
            </TabsTrigger>
          )}
          {topic_breakdown && topic_breakdown.length > 0 && (
            <TabsTrigger value="topics">
              Topics ({topic_breakdown.length})
            </TabsTrigger>
          )}
        </TabsList>

        <TabsContent value="overview">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Subject Breakdown */}
            {subject_breakdown && subject_breakdown.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BookOpen className="h-5 w-5" />
                    Subject Performance
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {subject_breakdown.map((subject) => (
                      <div key={subject.subject_id} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="font-medium">
                            {subject.subject_name}
                          </span>
                          <span
                            className={cn(
                              "font-semibold",
                              subject.percentage >= 70 && "text-success",
                              subject.percentage >= 40 &&
                                subject.percentage < 70 &&
                                "text-warning",
                              subject.percentage < 40 && "text-destructive",
                            )}
                          >
                            {subject.percentage.toFixed(1)}%
                          </span>
                        </div>
                        <Progress
                          value={subject.percentage}
                          max={100}
                          variant={
                            subject.percentage >= 70
                              ? "success"
                              : subject.percentage >= 40
                                ? "warning"
                                : "danger"
                          }
                          className="h-2"
                        />
                        <p className="text-xs text-muted-foreground">
                          {subject.correct}/{subject.total} correct •{" "}
                          {subject.incorrect} incorrect • {subject.skipped}{" "}
                          skipped
                        </p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Topic Breakdown */}
            {topic_breakdown && topic_breakdown.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Brain className="h-5 w-5" />
                    Topic Performance
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {topic_breakdown.slice(0, 10).map((topic) => (
                      <div key={topic.topic_id} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="font-medium truncate pr-2">
                            {topic.topic_name}
                          </span>
                          <span
                            className={cn(
                              "font-semibold",
                              topic.percentage >= 70 && "text-success",
                              topic.percentage >= 40 &&
                                topic.percentage < 70 &&
                                "text-warning",
                              topic.percentage < 40 && "text-destructive",
                            )}
                          >
                            {topic.percentage.toFixed(1)}%
                          </span>
                        </div>
                        <Progress
                          value={topic.percentage}
                          max={100}
                          variant={
                            topic.percentage >= 70
                              ? "success"
                              : topic.percentage >= 40
                                ? "warning"
                                : "danger"
                          }
                          className="h-2"
                        />
                        <p className="text-xs text-muted-foreground">
                          {topic.correct}/{topic.total} correct
                        </p>
                      </div>
                    ))}
                    {topic_breakdown.length > 10 && (
                      <Button variant="ghost" className="w-full text-sm">
                        Show all {topic_breakdown.length} topics
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Time Analysis */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  Time Analysis
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                    <div className="flex items-center gap-2">
                      <Clock className="h-5 w-5 text-muted-foreground" />
                      <span>Average time per question</span>
                    </div>
                    <span className="font-semibold">
                      {formatDuration(
                        Math.floor(
                          session.time_taken_seconds / session.total_questions,
                        ),
                      )}
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                    <div className="flex items-center gap-2">
                      <TrendingUp className="h-5 w-5 text-muted-foreground" />
                      <span>Fastest correct answer</span>
                    </div>
                    <span className="font-semibold">
                      {questions.filter((q) => q.is_correct).length > 0
                        ? formatDuration(
                            Math.min(
                              ...questions
                                .filter((q) => q.is_correct)
                                .map((q) => q.time_spent_seconds),
                            ),
                          )
                        : "N/A"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="h-5 w-5 text-muted-foreground" />
                      <span>Slowest question</span>
                    </div>
                    <span className="font-semibold">
                      {questions.length > 0
                        ? formatDuration(
                            Math.max(
                              ...questions.map((q) => q.time_spent_seconds),
                            ),
                          )
                        : "N/A"}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="questions">
          <Card>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="p-4 text-left text-sm font-medium text-muted-foreground w-12">
                        #
                      </th>
                      <th className="p-4 text-left text-sm font-medium text-muted-foreground">
                        Question
                      </th>
                      <th className="p-4 text-left text-sm font-medium text-muted-foreground w-32">
                        Status
                      </th>
                      <th className="p-4 text-left text-sm font-medium text-muted-foreground w-24">
                        Time
                      </th>
                      <th className="p-4 text-left text-sm font-medium text-muted-foreground w-20">
                        Type
                      </th>
                      <th className="p-4 text-left text-sm font-medium text-muted-foreground w-20">
                        Difficulty
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {questions.map((q, idx) => (
                      <tr key={q.question.id} className="hover:bg-muted/50">
                        <td className="p-4 text-sm text-muted-foreground">
                          {idx + 1}
                        </td>
                        <td className="p-4">
                          <p className="text-sm font-medium line-clamp-1 max-w-xs">
                            {q.question.question_text}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {q.question.subject?.name || "Unknown"}
                          </p>
                        </td>
                        <td className="p-4">
                          {q.is_attempted ? (
                            q.is_correct ? (
                              <Badge variant="success" className="gap-1">
                                <CheckCircle className="h-3 w-3" /> Correct
                              </Badge>
                            ) : (
                              <Badge variant="danger" className="gap-1">
                                <XCircle className="h-3 w-3" /> Incorrect
                              </Badge>
                            )
                          ) : (
                            <Badge variant="secondary">Skipped</Badge>
                          )}
                        </td>
                        <td className="p-4 text-sm text-muted-foreground">
                          {formatDuration(q.time_spent_seconds)}
                        </td>
                        <td className="p-4">
                          <Badge variant="outline" className="text-xs">
                            {q.question.question_type?.toUpperCase()}
                          </Badge>
                        </td>
                        <td className="p-4">
                          <Badge
                            variant={
                              q.question.difficulty === "easy"
                                ? "success"
                                : q.question.difficulty === "medium"
                                  ? "warning"
                                  : "danger"
                            }
                            className="text-xs"
                          >
                            {q.question.difficulty}
                          </Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {subject_breakdown && subject_breakdown.length > 0 && (
          <TabsContent value="subjects">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {subject_breakdown.map((subject) => (
                <Card key={subject.subject_id}>
                  <CardContent className="p-6">
                    <h3 className="font-semibold mb-3">
                      {subject.subject_name}
                    </h3>
                    <div
                      className="text-3xl font-bold mb-2"
                      style={{
                        color: `hsl(${subject.percentage >= 70 ? 142 : subject.percentage >= 40 ? 38 : 0}, 70%, 50%)`,
                      }}
                    >
                      {subject.percentage.toFixed(1)}%
                    </div>
                    <Progress
                      value={subject.percentage}
                      max={100}
                      variant={
                        subject.percentage >= 70
                          ? "success"
                          : subject.percentage >= 40
                            ? "warning"
                            : "danger"
                      }
                      className="h-2 mb-3"
                    />
                    <div className="grid grid-cols-3 gap-2 text-center text-sm">
                      <div className="p-2 rounded bg-success/10">
                        <p className="font-bold text-success">
                          {subject.correct}
                        </p>
                        <p className="text-xs text-muted-foreground">Correct</p>
                      </div>
                      <div className="p-2 rounded bg-destructive/10">
                        <p className="font-bold text-destructive">
                          {subject.incorrect}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Incorrect
                        </p>
                      </div>
                      <div className="p-2 rounded bg-muted">
                        <p className="font-bold text-muted-foreground">
                          {subject.skipped}
                        </p>
                        <p className="text-xs text-muted-foreground">Skipped</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        )}

        {topic_breakdown && topic_breakdown.length > 0 && (
          <TabsContent value="topics">
            <Card>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="p-4 text-left text-sm font-medium text-muted-foreground">
                          Topic
                        </th>
                        <th className="p-4 text-left text-sm font-medium text-muted-foreground w-24">
                          Accuracy
                        </th>
                        <th className="p-4 text-left text-sm font-medium text-muted-foreground w-24">
                          Correct
                        </th>
                        <th className="p-4 text-left text-sm font-medium text-muted-foreground w-24">
                          Incorrect
                        </th>
                        <th className="p-4 text-left text-sm font-medium text-muted-foreground w-24">
                          Skipped
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {topic_breakdown.map((topic) => (
                        <tr key={topic.topic_id} className="hover:bg-muted/50">
                          <td className="p-4">
                            <p className="font-medium">{topic.topic_name}</p>
                          </td>
                          <td className="p-4">
                            <span
                              className={cn(
                                "font-semibold",
                                topic.percentage >= 70 && "text-success",
                                topic.percentage >= 40 &&
                                  topic.percentage < 70 &&
                                  "text-warning",
                                topic.percentage < 40 && "text-destructive",
                              )}
                            >
                              {topic.percentage.toFixed(1)}%
                            </span>
                          </td>
                          <td className="p-4 text-success font-medium">
                            {topic.correct}
                          </td>
                          <td className="p-4 text-destructive font-medium">
                            {topic.incorrect}
                          </td>
                          <td className="p-4 text-muted-foreground font-medium">
                            {topic.skipped}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        )}
      </Tabs>
    </div>
  );
}
