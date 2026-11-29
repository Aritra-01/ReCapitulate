import { useState } from "react";
import { Link } from "react-router-dom";
import { useExams } from "@/hooks/useExams";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Input } from "@/components/ui/Input";
import {
  Search,
  ChevronDown,
  BookOpen,
  Award,
  Clock,
  TrendingUp,
} from "lucide-react";
import { cn } from "@/lib/utils";

const examTypes = [
  { value: "", label: "All Types" },
  { value: "entrance", label: "Entrance" },
  { value: "competitive", label: "Competitive" },
  { value: "university", label: "University" },
  { value: "certification", label: "Certification" },
  { value: "other", label: "Other" },
];

export function Exams() {
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [sortBy, setSortBy] = useState<
    "name" | "paper_count" | "question_count"
  >("name");

  const { data, isLoading, error, refetch } = useExams({ include_stats: true });

  const filteredExams =
    data?.items
      ?.filter((exam) => {
        const matchesSearch =
          exam.name.toLowerCase().includes(search.toLowerCase()) ||
          exam.full_name?.toLowerCase().includes(search.toLowerCase());
        const matchesType = !typeFilter || exam.exam_type === typeFilter;
        return matchesSearch && matchesType;
      })
      .sort((a, b) => {
        if (sortBy === "name") return a.name.localeCompare(b.name);
        if (sortBy === "paper_count")
          return (b.paper_count || 0) - (a.paper_count || 0);
        return (b.question_count || 0) - (a.question_count || 0);
      }) || [];

  const stats = [
    {
      label: "Total Exams",
      value: data?.total || 0,
      icon: BookOpen,
      color: "text-primary",
    },
    {
      label: "Total Papers",
      value: data?.items.reduce((sum, e) => sum + (e.paper_count || 0), 0) || 0,
      icon: Award,
      color: "text-success",
    },
    {
      label: "Total Questions",
      value:
        data?.items.reduce((sum, e) => sum + (e.question_count || 0), 0) || 0,
      icon: TrendingUp,
      color: "text-warning",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Exams</h1>
          <p className="text-muted-foreground">
            Browse and practice previous year questions
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="text-3xl font-bold text-foreground">
                    {stat.value.toLocaleString()}
                  </p>
                </div>
                <div
                  className={cn(
                    "p-3 rounded-xl",
                    `${stat.color}/10`,
                    stat.color,
                  )}
                >
                  <stat.icon className="h-6 w-6" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search exams..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex items-center gap-2">
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="flex h-10 w-[180px] items-center rounded-lg border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {examTypes.map((t) => (
                  <option key={t.value} value={t.value}>
                    {t.label}
                  </option>
                ))}
              </select>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                className="flex h-10 items-center rounded-lg border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <option value="name">Sort by Name</option>
                <option value="paper_count">Sort by Papers</option>
                <option value="question_count">Sort by Questions</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Exam Grid */}
      {isLoading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {[...Array(8)].map((_, i) => (
            <Card key={i} className="animate-pulse">
              <CardContent className="p-6">
                <div className="h-4 bg-muted rounded w-3/4 mb-2" />
                <div className="h-3 bg-muted rounded w-1/2 mb-4" />
                <div className="h-3 bg-muted rounded w-1/4" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : error ? (
        <Card>
          <CardContent className="p-6 text-center">
            <p className="text-destructive">
              Failed to load exams. Please try again.
            </p>
            <Button
              variant="outline"
              onClick={() => refetch()}
              className="mt-4"
            >
              Retry
            </Button>
          </CardContent>
        </Card>
      ) : filteredExams.length === 0 ? (
        <Card>
          <CardContent className="p-12 text-center">
            <BookOpen className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium mb-2">No exams found</h3>
            <p className="text-muted-foreground mb-4">
              Try adjusting your search or filters
            </p>
            <Button
              variant="outline"
              onClick={() => {
                setSearch("");
                setTypeFilter("");
              }}
            >
              Clear filters
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredExams.map((exam) => (
            <Link key={exam.id} to={`/exams/${exam.id}`} className="group">
              <Card className="hover:border-primary/50 hover:shadow-md transition-all duration-200 h-full">
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <CardTitle className="text-lg group-hover:text-primary transition-colors line-clamp-1">
                        {exam.name}
                      </CardTitle>
                      {exam.full_name && (
                        <p className="text-sm text-muted-foreground line-clamp-1 mt-1">
                          {exam.full_name}
                        </p>
                      )}
                    </div>
                    <Badge variant="secondary" className="flex-shrink-0 mt-0.5">
                      {exam.exam_type.charAt(0).toUpperCase() +
                        exam.exam_type.slice(1)}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  {exam.description && (
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {exam.description}
                    </p>
                  )}
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    {(exam.paper_count || 0) > 0 && (
                      <span className="flex items-center gap-1">
                        <Award className="h-3.5 w-3.5" />
                        {exam.paper_count} papers
                      </span>
                    )}
                    {(exam.question_count || 0) > 0 && (
                      <span className="flex items-center gap-1">
                        <TrendingUp className="h-3.5 w-3.5" />
                        {(exam.question_count || 0).toLocaleString()} Qs
                      </span>
                    )}
                  </div>
                  {exam.duration_minutes && (
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Clock className="h-3.5 w-3.5" />
                      {exam.duration_minutes} min
                    </div>
                  )}
                  {exam.negative_marking && (
                    <Badge variant="danger" className="text-xs">
                      Negative Marking:{" "}
                      {exam.negative_marking_ratio
                        ? `${exam.negative_marking_ratio}x`
                        : "Yes"}
                    </Badge>
                  )}
                  <div className="flex items-center justify-between pt-2 border-t border-border">
                    <span className="text-sm font-medium text-primary">
                      Start Practicing
                    </span>
                    <ChevronDown className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
