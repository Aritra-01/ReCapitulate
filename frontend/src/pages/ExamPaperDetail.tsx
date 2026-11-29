import { useParams, Link, useNavigate } from "react-router-dom";
import { useQuestionPaper } from "@/hooks/useQuestionPapers";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/Tabs";
import { formatDuration } from "@/lib/utils";
import {
  FileText,
  Clock,
  Award,
  BookOpen,
  Play,
  ArrowLeft,
  Download,
  AlertTriangle,
} from "lucide-react";

export function ExamPaperDetail() {
  const { examId, paperId } = useParams<{ examId: string; paperId: string }>();
  const navigate = useNavigate();

  const {
    data: paper,
    isLoading,
    error,
  } = useQuestionPaper(paperId!, { include_details: true });

  const handleStartQuiz = (mode: "practice" | "mock" | "previous_year") => {
    navigate(`/quiz/start?paper_id=${paperId}&mode=${mode}`);
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-muted rounded w-1/4" />
          <div className="h-4 bg-muted rounded w-1/2" />
        </div>
        <Card className="animate-pulse">
          <CardContent className="p-6 h-64" />
        </Card>
      </div>
    );
  }

  if (error || !paper) {
    return (
      <div className="text-center py-12">
        <FileText className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
        <h2 className="text-xl font-semibold mb-2">Question Paper not found</h2>
        <p className="text-muted-foreground mb-4">
          The paper you're looking for doesn't exist.
        </p>
        <Button asChild>
          <Link to={`/exams/${examId}`}>Back to Exam</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <Badge variant="secondary">{paper.exam?.exam_type || "Exam"}</Badge>
            <Link
              to={`/exams/${examId}`}
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4 inline mr-1" /> Back to{" "}
              {paper.exam?.name || "Exam"}
            </Link>
          </div>
          <h1 className="text-3xl font-bold mb-2">
            {paper.title ||
              `${paper.year} ${paper.session ? `- ${paper.session}` : ""}`}
          </h1>
          {paper.description && (
            <p className="text-muted-foreground max-w-2xl">
              {paper.description}
            </p>
          )}
        </div>
        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
          <Button
            size="lg"
            onClick={() => handleStartQuiz("practice")}
            className="w-full sm:w-auto"
          >
            <Play className="h-4 w-4 mr-2" />
            Practice This Paper
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={() => handleStartQuiz("previous_year")}
            className="w-full sm:w-auto"
          >
            <FileText className="h-4 w-4 mr-2" />
            View Solutions
          </Button>
          <a
            href={paper.pdf_url || "#"}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto"
          >
            <Button size="lg" variant="ghost" disabled={!paper.pdf_url}>
              <Download className="h-4 w-4 mr-2" />
              Download PDF
            </Button>
          </a>
        </div>
      </div>

      {/* Meta Badges */}
      <div className="flex flex-wrap items-center gap-3">
        <Badge variant="outline">
          <FileText className="h-3 w-3 mr-1" /> {paper.year}{" "}
          {paper.session && `- ${paper.session}`}
        </Badge>
        {paper.paper_code && (
          <Badge variant="secondary">{paper.paper_code}</Badge>
        )}
        <Badge variant="outline">
          <BookOpen className="h-3 w-3 mr-1" /> {paper.total_questions}{" "}
          Questions
        </Badge>
        {paper.total_marks && (
          <Badge variant="outline">
            <Award className="h-3 w-3 mr-1" /> {paper.total_marks} Marks
          </Badge>
        )}
        {paper.duration_minutes && (
          <Badge variant="outline">
            <Clock className="h-3 w-3 mr-1" />{" "}
            {formatDuration(paper.duration_minutes)}
          </Badge>
        )}
        {paper.negative_marking && (
          <Badge variant="danger">
            <AlertTriangle className="h-3 w-3 mr-1" /> Negative:{" "}
            {paper.negative_marking_ratio || "Yes"}
          </Badge>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-3">
        <Button variant="outline" onClick={() => handleStartQuiz("practice")}>
          <Play className="h-4 w-4 mr-2" />
          Practice Quiz
        </Button>
        <Button variant="outline" onClick={() => handleStartQuiz("mock")}>
          <Clock className="h-4 w-4 mr-2" />
          Mock Test
        </Button>
        <Button
          variant="outline"
          onClick={() => handleStartQuiz("previous_year")}
        >
          <FileText className="h-4 w-4 mr-2" />
          Previous Year Mode
        </Button>
        {paper.pdf_url && (
          <a href={paper.pdf_url} target="_blank" rel="noopener noreferrer">
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Download PDF
            </Button>
          </a>
        )}
        {paper.solution_url && (
          <a
            href={paper.solution_url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button variant="outline">
              <FileText className="h-4 w-4 mr-2" />
              View Solutions
            </Button>
          </a>
        )}
      </div>

      {/* Tabs */}
      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="subjects">
            Subjects ({paper.subject_breakdown?.length || 0})
          </TabsTrigger>
          <TabsTrigger value="questions">
            Questions ({paper.total_questions || 0})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Paper Info */}
            <Card>
              <CardHeader>
                <CardTitle>Paper Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Year</p>
                    <p className="font-medium">{paper.year}</p>
                  </div>
                  {paper.session && (
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">Session</p>
                      <p className="font-medium">{paper.session}</p>
                    </div>
                  )}
                  {paper.paper_code && (
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">
                        Paper Code
                      </p>
                      <p className="font-medium font-mono">
                        {paper.paper_code}
                      </p>
                    </div>
                  )}
                  {paper.duration_minutes && (
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">Duration</p>
                      <p className="font-medium">
                        {formatDuration(paper.duration_minutes)}
                      </p>
                    </div>
                  )}
                  {paper.total_marks && (
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">
                        Total Marks
                      </p>
                      <p className="font-medium">{paper.total_marks}</p>
                    </div>
                  )}
                  {paper.negative_marking && (
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">
                        Negative Marking
                      </p>
                      <Badge variant="danger">
                        {paper.negative_marking_ratio
                          ? `${paper.negative_marking_ratio}x`
                          : "Yes"}
                      </Badge>
                    </div>
                  )}
                </div>
                {paper.instructions && (
                  <div className="pt-4 border-t border-border">
                    <p className="text-sm text-muted-foreground mb-2">
                      Instructions
                    </p>
                    <div className="prose prose-slate dark:prose-invert max-w-none text-sm">
                      {paper.instructions}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  {[
                    {
                      label: "MCQ",
                      count: paper.question_type_breakdown?.mcq || 0,
                      color: "primary",
                    },
                    {
                      label: "MSQ",
                      count: paper.question_type_breakdown?.msq || 0,
                      color: "success",
                    },
                    {
                      label: "Numerical",
                      count: paper.question_type_breakdown?.numerical || 0,
                      color: "warning",
                    },
                    {
                      label: "True/False",
                      count: paper.question_type_breakdown?.true_false || 0,
                      color: "info",
                    },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="text-center p-4 rounded-lg bg-muted/50"
                    >
                      <p
                        className="text-2xl font-bold"
                        style={{ color: `hsl(var(--${item.color}))` }}
                      >
                        {item.count}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {item.label}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="grid gap-4 sm:grid-cols-3">
                  {[
                    {
                      label: "Easy",
                      count: paper.difficulty_breakdown?.easy || 0,
                      color: "success",
                    },
                    {
                      label: "Medium",
                      count: paper.difficulty_breakdown?.medium || 0,
                      color: "warning",
                    },
                    {
                      label: "Hard",
                      count: paper.difficulty_breakdown?.hard || 0,
                      color: "danger",
                    },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="text-center p-4 rounded-lg bg-muted/50"
                    >
                      <p
                        className="text-2xl font-bold"
                        style={{ color: `hsl(var(--${item.color}))` }}
                      >
                        {item.count}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {item.label}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="subjects">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {paper.subject_breakdown?.map((subject) => (
              <Card
                key={subject.subject_id}
                className="hover:border-primary/50 transition-colors"
              >
                <CardContent className="p-4 sm:p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-semibold text-lg mb-1">
                        {subject.subject_name}
                      </h3>
                      <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <FileText className="h-3.5 w-3.5" />{" "}
                          {subject.question_count} questions
                        </span>
                        {subject.total_marks && (
                          <span className="flex items-center gap-1">
                            <Award className="h-3.5 w-3.5" />{" "}
                            {subject.total_marks} marks
                          </span>
                        )}
                        {subject.duration_minutes && (
                          <span className="flex items-center gap-1">
                            <Clock className="h-3.5 w-3.5" />{" "}
                            {formatDuration(subject.duration_minutes)}
                          </span>
                        )}
                      </div>
                      {subject.topic_breakdown &&
                        subject.topic_breakdown.length > 0 && (
                          <div className="mt-3 flex flex-wrap gap-2">
                            {subject.topic_breakdown
                              .slice(0, 5)
                              .map((topic) => (
                                <Badge
                                  key={topic.topic_id}
                                  variant="outline"
                                  className="text-xs"
                                >
                                  {topic.topic_name}: {topic.question_count}
                                </Badge>
                              ))}
                            {subject.topic_breakdown.length > 5 && (
                              <Badge variant="outline" className="text-xs">
                                +{subject.topic_breakdown.length - 5} more
                              </Badge>
                            )}
                          </div>
                        )}
                    </div>
                    <Badge variant="secondary">{subject.display_order}</Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="questions">
          {paper.questions && paper.questions.length > 0 ? (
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
                          Subject
                        </th>
                        <th className="p-4 text-left text-sm font-medium text-muted-foreground w-24">
                          Type
                        </th>
                        <th className="p-4 text-left text-sm font-medium text-muted-foreground w-24">
                          Difficulty
                        </th>
                        <th className="p-4 text-left text-sm font-medium text-muted-foreground w-20">
                          Marks
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {paper.questions.map((question, idx) => (
                        <tr key={question.id} className="hover:bg-muted/50">
                          <td className="p-4 text-sm text-muted-foreground">
                            {idx + 1}
                          </td>
                          <td className="p-4">
                            <p className="text-sm font-medium line-clamp-1 max-w-xs">
                              {question.question_text}
                            </p>
                          </td>
                          <td className="p-4 text-sm text-muted-foreground">
                            {question.subject?.name || "Unknown"}
                          </td>
                          <td className="p-4">
                            <Badge variant="outline" className="text-xs">
                              {question.question_type?.toUpperCase()}
                            </Badge>
                          </td>
                          <td className="p-4">
                            <Badge
                              variant={
                                question.difficulty === "easy"
                                  ? "success"
                                  : question.difficulty === "medium"
                                    ? "warning"
                                    : "danger"
                              }
                              className="text-xs"
                            >
                              {question.difficulty}
                            </Badge>
                          </td>
                          <td className="p-4 text-sm font-medium">
                            {question.marks || 1}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardContent className="p-12 text-center">
                <FileText className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium mb-2">
                  Questions not loaded
                </h3>
                <p className="text-muted-foreground">
                  Enable include_details to view questions
                </p>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
