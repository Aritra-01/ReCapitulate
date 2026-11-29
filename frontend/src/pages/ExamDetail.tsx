import { useParams, Link, useNavigate } from "react-router-dom";
import { useExam } from "@/hooks/useExams";
import { useQuestionPapers } from "@/hooks/useQuestionPapers";
import { useSubjects } from "@/hooks/useSubjects";
import { Card, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/Tabs";
import {
  BookOpen,
  Clock,
  Award,
  TrendingUp,
  AlertTriangle,
  ChevronRight,
  Play,
  FileText,
} from "lucide-react";
import { formatDuration } from "@/lib/utils";

export function ExamDetail() {
  const { examId } = useParams<{ examId: string }>();
  const navigate = useNavigate();

  const { data: exam, isLoading: examLoading } = useExam(examId!, {
    include_stats: true,
  });
  const { data: papers } = useQuestionPapers(examId!);
  const { data: subjects } = useSubjects(examId!);

  if (examLoading) {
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

  if (!exam) {
    return (
      <div className="text-center py-12">
        <BookOpen className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
        <h2 className="text-xl font-semibold mb-2">Exam not found</h2>
        <p className="text-muted-foreground mb-4">
          The exam you're looking for doesn't exist.
        </p>
        <Button asChild>
          <Link to="/exams">Back to Exams</Link>
        </Button>
      </div>
    );
  }

  const handleStartQuiz = (mode: "practice" | "mock" | "previous_year") => {
    navigate(`/quiz/start?exam_id=${examId}&mode=${mode}`);
  };

  return (
    <div className="space-y-6">
      {/* Exam Header */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <Badge variant="secondary">{exam.exam_type}</Badge>
                {exam.duration_minutes && (
                  <Badge variant="outline">
                    <Clock className="h-3 w-3 mr-1" /> {exam.duration_minutes}{" "}
                    min
                  </Badge>
                )}
                {exam.negative_marking && (
                  <Badge variant="destructive">
                    <AlertTriangle className="h-3 w-3 mr-1" /> Negative:{" "}
                    {exam.negative_marking_ratio || "Yes"}
                  </Badge>
                )}
              </div>
              <h1 className="text-3xl font-bold mb-2">{exam.name}</h1>
              {exam.full_name && (
                <p className="text-xl text-muted-foreground mb-4">
                  {exam.full_name}
                </p>
              )}
              {exam.description && (
                <p className="text-muted-foreground max-w-2xl">
                  {exam.description}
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
                Practice Quiz
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => handleStartQuiz("mock")}
                className="w-full sm:w-auto"
              >
                <Clock className="h-4 w-4 mr-2" />
                Mock Test
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => handleStartQuiz("previous_year")}
                className="w-full sm:w-auto"
              >
                <FileText className="h-4 w-4 mr-2" />
                Previous Years
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Question Papers</p>
                <p className="text-3xl font-bold">{exam.paper_count || 0}</p>
              </div>
              <div className="p-3 rounded-xl bg-primary/10 text-primary">
                <BookOpen className="h-6 w-6" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Questions</p>
                <p className="text-3xl font-bold">
                  {(exam.question_count || 0).toLocaleString()}
                </p>
              </div>
              <div className="p-3 rounded-xl bg-success/10 text-success">
                <TrendingUp className="h-6 w-6" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Subjects</p>
                <p className="text-3xl font-bold">
                  {subjects?.items?.length || 0}
                </p>
              </div>
              <div className="p-3 rounded-xl bg-warning/10 text-warning">
                <Award className="h-6 w-6" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Duration</p>
                <p className="text-3xl font-bold">
                  {exam.duration_minutes
                    ? formatDuration(exam.duration_minutes)
                    : "N/A"}
                </p>
              </div>
              <div className="p-3 rounded-xl bg-info/10 text-info">
                <Clock className="h-6 w-6" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="papers" className="space-y-4">
        <TabsList>
          <TabsTrigger value="papers">
            Question Papers ({papers?.items?.length || 0})
          </TabsTrigger>
          <TabsTrigger value="subjects">
            Subjects ({subjects?.items?.length || 0})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="papers">
          {(papers?.items?.length || 0) === 0 ? (
            <Card>
              <CardContent className="p-12 text-center">
                <FileText className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium mb-2">
                  No question papers yet
                </h3>
                <p className="text-muted-foreground">
                  Question papers will appear here when available.
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-3">
              {papers?.items?.map((paper) => (
                <Link
                  key={paper.id}
                  to={`/exams/${examId}/papers/${paper.id}`}
                  className="group"
                >
                  <Card className="hover:border-primary/50 transition-colors">
                    <CardContent className="p-4 sm:p-6">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <span className="text-lg font-semibold">
                              {paper.year}{" "}
                              {paper.session && `- ${paper.session}`}
                            </span>
                            {paper.paper_code && (
                              <Badge variant="secondary">
                                {paper.paper_code}
                              </Badge>
                            )}
                            {paper.title && (
                              <span className="text-muted-foreground">
                                — {paper.title}
                              </span>
                            )}
                          </div>
                          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <BookOpen className="h-3.5 w-3.5" />{" "}
                              {paper.total_questions} questions
                            </span>
                            {paper.total_marks && (
                              <span className="flex items-center gap-1">
                                <Award className="h-3.5 w-3.5" />{" "}
                                {paper.total_marks} marks
                              </span>
                            )}
                            {paper.duration_minutes && (
                              <span className="flex items-center gap-1">
                                <Clock className="h-3.5 w-3.5" />{" "}
                                {formatDuration(paper.duration_minutes)}
                              </span>
                            )}
                          </div>
                          {paper.subject_breakdown &&
                            paper.subject_breakdown.length > 0 && (
                              <div className="mt-3 flex flex-wrap gap-2">
                                {paper.subject_breakdown
                                  .slice(0, 5)
                                  .map(
                                    (sb: {
                                      subject_id: string;
                                      subject_name: string;
                                      question_count: number;
                                    }) => (
                                      <Badge
                                        key={sb.subject_id}
                                        variant="outline"
                                        className="text-xs"
                                      >
                                        {sb.subject_name}: {sb.question_count}
                                      </Badge>
                                    ),
                                  )}
                                {paper.subject_breakdown.length > 5 && (
                                  <Badge variant="outline" className="text-xs">
                                    +{paper.subject_breakdown.length - 5} more
                                  </Badge>
                                )}
                              </div>
                            )}
                        </div>
                        <div className="flex items-center gap-2">
                          <Button variant="ghost" size="sm" asChild>
                            <Link
                              to={`/quiz/start?paper_id=${paper.id}&mode=previous_year`}
                            >
                              <Play className="h-4 w-4 mr-1" /> Attempt
                            </Link>
                          </Button>
                          <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="subjects">
          {subjects?.items?.length === 0 ? (
            <Card>
              <CardContent className="p-12 text-center">
                <BookOpen className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium mb-2">No subjects yet</h3>
                <p className="text-muted-foreground">
                  Subjects will appear here when available.
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {subjects?.items?.map((subject) => (
                <Card
                  key={subject.id}
                  className="hover:border-primary/50 transition-colors"
                >
                  <CardContent className="p-4 sm:p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-semibold text-lg mb-1">
                          {subject.name}
                        </h3>
                        <p className="text-sm text-muted-foreground line-clamp-2">
                          {subject.description || "No description"}
                        </p>
                        <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                          {subject.topic_count !== undefined && (
                            <span className="flex items-center gap-1">
                              <BookOpen className="h-3.5 w-3.5" />{" "}
                              {subject.topic_count} topics
                            </span>
                          )}
                          {subject.question_count !== undefined && (
                            <span className="flex items-center gap-1">
                              <TrendingUp className="h-3.5 w-3.5" />{" "}
                              {subject.question_count} questions
                            </span>
                          )}
                        </div>
                      </div>
                      <Badge variant="outline">{subject.display_order}</Badge>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
