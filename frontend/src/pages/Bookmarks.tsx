import { useBookmarks, useDeleteBookmark } from "@/hooks/useBookmarks";
import { Card, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/Tabs";
import { toast } from "@/hooks/useToast";
import { formatDate } from "@/lib/utils";
import {
  Bookmark,
  X,
  Clock,
  BookOpen,
  RotateCcw,
  Search,
  FileText,
  Award,
} from "lucide-react";
import { useState } from "react";

export function BookmarksPage() {
  const [activeTab, setActiveTab] = useState<"all" | "questions" | "papers">(
    "questions",
  );
  const [search, setSearch] = useState("");
  const [filterSubject, setFilterSubject] = useState("");

  const { data: bookmarks, isLoading, refetch } = useBookmarks({ limit: 100 });
  const deleteMutation = useDeleteBookmark();

  const filteredBookmarks =
    bookmarks?.items?.filter((b) => {
      const matchesSearch =
        !search ||
        b.question?.question_text
          ?.toLowerCase()
          .includes(search.toLowerCase()) ||
        b.question?.subject?.name?.toLowerCase().includes(search.toLowerCase());
      const matchesSubject =
        !filterSubject || b.question?.subject?.id === filterSubject;
      const matchesTab =
        activeTab === "all" ||
        (activeTab === "questions" && b.question) ||
        (activeTab === "papers" && b.question_paper);
      return matchesSearch && matchesSubject && matchesTab;
    }) || [];

  const subjects = [
    ...new Set(
      bookmarks?.items?.map((b) => b.question?.subject).filter(Boolean),
    ),
  ].map((s): { id: string; name: string } => ({ id: s!.id, name: s!.name }));

  const handleDelete = async (id: string) => {
    try {
      await deleteMutation.mutateAsync(id);
      refetch();
      toast({
        title: "Removed",
        description: "Bookmark deleted",
        variant: "success",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete bookmark",
        variant: "danger",
      });
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-muted rounded w-1/4" />
          <div className="h-4 bg-muted rounded w-1/2" />
        </div>
        <div className="space-y-4">
          {[...Array(5)].map((_, i) => (
            <Card key={i}>
              <CardContent className="p-4 h-24" />
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Bookmarks</h1>
          <p className="text-muted-foreground">
            {bookmarks?.total || 0} saved item
            {bookmarks?.total !== 1 ? "s" : ""}
          </p>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search bookmarks..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-lg border border-input bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
            </div>
            <select
              value={filterSubject}
              onChange={(e) => setFilterSubject(e.target.value)}
              className="flex h-10 w-[200px] items-center rounded-lg border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <option value="">All Subjects</option>
              {subjects.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
            <Tabs
              value={activeTab}
              onValueChange={setActiveTab}
              className="flex-1"
            >
              <TabsList>
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="questions">
                  <Bookmark className="h-3.5 w-3.5 mr-1.5" />
                  Questions
                </TabsTrigger>
                <TabsTrigger value="papers">
                  <FileText className="h-3.5 w-3.5 mr-1.5" />
                  Papers
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </CardContent>
      </Card>

      {/* Bookmarks List */}
      {filteredBookmarks.length === 0 ? (
        <Card>
          <CardContent className="p-12 text-center">
            <Bookmark className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium mb-2">No bookmarks found</h3>
            <p className="text-muted-foreground mb-4">
              {search || filterSubject
                ? "Try adjusting your search or filters"
                : "Start practicing and bookmark questions you want to review later"}
            </p>
            {!search && !filterSubject && (
              <Button asChild>
                <a href="/quiz/start?mode=practice">Start Practice Quiz</a>
              </Button>
            )}
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {filteredBookmarks.map((bookmark) => (
            <Card
              key={bookmark.id}
              className="hover:border-primary/50 transition-colors"
            >
              <CardContent className="p-4 sm:p-6">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    {bookmark.question && (
                      <>
                        <div className="flex items-center gap-2 mb-2">
                          <Badge variant="secondary">
                            {bookmark.question.question_type?.toUpperCase() ||
                              "MCQ"}
                          </Badge>
                          <Badge
                            variant={
                              bookmark.question.difficulty === "easy"
                                ? "success"
                                : bookmark.question.difficulty === "medium"
                                  ? "warning"
                                  : "danger"
                            }
                          >
                            {bookmark.question.difficulty
                              ?.charAt(0)
                              .toUpperCase() +
                              bookmark.question.difficulty?.slice(1) ||
                              "Medium"}
                          </Badge>
                          {bookmark.question.subject && (
                            <Badge variant="outline">
                              {bookmark.question.subject.name}
                            </Badge>
                          )}
                        </div>
                        <p className="text-lg font-medium line-clamp-2 mb-2">
                          {bookmark.question.question_text}
                        </p>
                        <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Clock className="h-3.5 w-3.5" />
                            {bookmark.created_at &&
                              formatDate(bookmark.created_at)}
                          </span>
                          {bookmark.question.marks && (
                            <span className="flex items-center gap-1">
                              <Award className="h-3.5 w-3.5" />
                              {bookmark.question.marks} marks
                            </span>
                          )}
                        </div>
                      </>
                    )}
                    {bookmark.question_paper && (
                      <>
                        <div className="flex items-center gap-2 mb-2">
                          <Badge variant="secondary">Question Paper</Badge>
                          <Badge variant="outline">
                            {bookmark.question_paper.exam?.name || "Exam"}
                          </Badge>
                        </div>
                        <p className="text-lg font-medium mb-2">
                          {bookmark.question_paper.year}{" "}
                          {bookmark.question_paper.session &&
                            `- ${bookmark.question_paper.session}`}
                          {bookmark.question_paper.title &&
                            ` — ${bookmark.question_paper.title}`}
                        </p>
                        <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <BookOpen className="h-3.5 w-3.5" />
                            {bookmark.question_paper.total_questions} questions
                          </span>
                          {bookmark.question_paper.total_marks && (
                            <span className="flex items-center gap-1">
                              <Award className="h-3.5 w-3.5" />
                              {bookmark.question_paper.total_marks} marks
                            </span>
                          )}
                          <span className="flex items-center gap-1">
                            <Clock className="h-3.5 w-3.5" />
                            {bookmark.created_at &&
                              formatDate(bookmark.created_at)}
                          </span>
                        </div>
                      </>
                    )}
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    {bookmark.question && (
                      <Button variant="ghost" size="sm" asChild>
                        <a
                          href={`/quiz/start?question_id=${bookmark.question.id}&mode=practice`}
                        >
                          <RotateCcw className="h-4 w-4 mr-1" />
                          Practice
                        </a>
                      </Button>
                    )}
                    {bookmark.question_paper && (
                      <Button variant="ghost" size="sm" asChild>
                        <a
                          href={`/quiz/start?paper_id=${bookmark.question_paper.id}&mode=previous_year`}
                        >
                          <RotateCcw className="h-4 w-4 mr-1" />
                          Attempt
                        </a>
                      </Button>
                    )}
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDelete(bookmark.id)}
                      className="text-destructive hover:text-destructive hover:bg-destructive/10"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
