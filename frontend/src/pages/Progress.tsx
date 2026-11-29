import {
  useProgress,
  useProgressStats,
  useDailyActivity,
  useSRSItems,
  useSRSDueCount,
} from "@/hooks/useProgress";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/Card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/Tabs";
import { Badge } from "@/components/ui/Badge";
import { Progress as ProgressBar } from "@/components/ui/Progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/Select";
import {
  formatDate,
  formatDuration,
  calculatePercentage,
  cn,
} from "@/lib/utils";
import {
  Target,
  Award,
  Brain,
  Clock,
  BookOpen,
  Calendar,
  Activity,
  Trophy,
  BarChart2,
  CheckCircle,
  AlertTriangle,
} from "lucide-react";
import { useState } from "react";

export function Progress() {
  const [timeRange, setTimeRange] = useState<
    "week" | "month" | "quarter" | "year"
  >("month");
  const [activeTab, setActiveTab] = useState<
    "overview" | "subjects" | "topics" | "srs" | "activity"
  >("overview");

  const { data: stats } = useProgress({ time_range: timeRange });
  const { data: subjectStats } = useProgressStats();
  const { data: activityData } = useDailyActivity(
    timeRange === "week"
      ? 7
      : timeRange === "month"
        ? 30
        : timeRange === "quarter"
          ? 90
          : 365,
  );
  const { data: srsItems } = useSRSItems({ due_only: true, limit: 100 });
  const { data: srsDueCount } = useSRSDueCount();

  const totalQuestions = stats?.total_questions || 0;
  const attemptedQuestions = stats?.attempted_questions || 0;
  const correctAnswers = stats?.correct_answers || 0;
  const accuracy =
    totalQuestions > 0
      ? ((correctAnswers / totalQuestions) * 100).toFixed(1)
      : 0;
  const totalTimeSeconds = stats?.total_time_seconds || 0;
  const currentStreak = stats?.current_streak || 0;

  const statCards = [
    {
      label: "Total Questions",
      value: totalQuestions,
      icon: Target,
      color: "text-primary",
    },
    {
      label: "Attempted",
      value: attemptedQuestions,
      icon: CheckCircle,
      color: "text-success",
    },
    {
      label: "Accuracy",
      value: `${accuracy}%`,
      icon: Award,
      color: "text-warning",
    },
    {
      label: "Study Time",
      value: formatDuration(totalTimeSeconds),
      icon: Clock,
      color: "text-info",
    },
    {
      label: "SRS Due",
      value: srsDueCount?.count || 0,
      icon: Brain,
      color: "text-purple",
    },
    {
      label: "Streak",
      value: `${currentStreak} days`,
      icon: Trophy,
      color: "text-warning",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Progress Analytics</h1>
          <p className="text-muted-foreground">
            Track your learning journey and identify areas for improvement
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Select value={timeRange} onValueChange={(v: any) => setTimeRange(v)}>
            <SelectTrigger className="w-[180px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="week">Last 7 Days</SelectItem>
              <SelectItem value="month">Last 30 Days</SelectItem>
              <SelectItem value="quarter">Last 90 Days</SelectItem>
              <SelectItem value="year">Last Year</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Key Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {statCards.map((stat) => (
          <Card key={stat.label}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="text-3xl font-bold text-foreground">
                    {stat.value}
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

      {/* Tabs */}
      <Tabs
        value={activeTab}
        onValueChange={setActiveTab}
        className="space-y-4"
      >
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview">
            <BarChart2 className="h-4 w-4 mr-2" /> Overview
          </TabsTrigger>
          <TabsTrigger value="subjects">
            <BookOpen className="h-4 w-4 mr-2" /> Subjects
          </TabsTrigger>
          <TabsTrigger value="topics">
            <Target className="h-4 w-4 mr-2" /> Topics
          </TabsTrigger>
          <TabsTrigger value="srs">
            <Brain className="h-4 w-4 mr-2" /> SRS
          </TabsTrigger>
          <TabsTrigger value="activity">
            <Activity className="h-4 w-4 mr-2" /> Activity
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Accuracy Trend */}
          <Card>
            <CardHeader>
              <CardTitle>Accuracy Trend</CardTitle>
              <CardDescription>Your answer accuracy over time</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-64" id="accuracy-chart">
                <div className="h-full flex items-center justify-center text-muted-foreground">
                  Chart placeholder - integrate Recharts or similar
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Study Time Trend */}
          <Card>
            <CardHeader>
              <CardTitle>Study Time</CardTitle>
              <CardDescription>Daily study duration</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-64" id="time-chart">
                <div className="h-full flex items-center justify-center text-muted-foreground">
                  Chart placeholder - integrate Recharts or similar
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Question Type Distribution */}
          <Card>
            <CardHeader>
              <CardTitle>Question Type Distribution</CardTitle>
              <CardDescription>Breakdown of questions by type</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-4">
                {[
                  { type: "MCQ", count: 0, color: "primary" },
                  { type: "MSQ", count: 0, color: "success" },
                  { type: "Numerical", count: 0, color: "warning" },
                  { type: "Descriptive", count: 0, color: "info" },
                ].map((item) => (
                  <div
                    key={item.type}
                    className="text-center p-4 rounded-lg bg-muted/50"
                  >
                    <p
                      className="text-2xl font-bold"
                      style={{ color: `hsl(var(--${item.color}))` }}
                    >
                      {item.count}
                    </p>
                    <p className="text-sm text-muted-foreground">{item.type}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Difficulty Distribution */}
          <Card>
            <CardHeader>
              <CardTitle>Difficulty Distribution</CardTitle>
              <CardDescription>
                Questions attempted by difficulty
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-3">
                {[
                  { level: "Easy", count: 0, color: "success" },
                  { level: "Medium", count: 0, color: "warning" },
                  { level: "Hard", count: 0, color: "danger" },
                ].map((item) => (
                  <div
                    key={item.level}
                    className="text-center p-4 rounded-lg bg-muted/50"
                  >
                    <p
                      className="text-2xl font-bold"
                      style={{ color: `hsl(var(--${item.color}))` }}
                    >
                      {item.count}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {item.level}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="subjects">
          <Card>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="p-4 text-left text-sm font-medium text-muted-foreground">
                        Subject
                      </th>
                      <th className="p-4 text-left text-sm font-medium text-muted-foreground w-24">
                        Attempted
                      </th>
                      <th className="p-4 text-left text-sm font-medium text-muted-foreground w-24">
                        Correct
                      </th>
                      <th className="p-4 text-left text-sm font-medium text-muted-foreground w-24">
                        Accuracy
                      </th>
                      <th className="p-4 text-left text-sm font-medium text-muted-foreground w-32">
                        Avg Time
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {subjectStats?.subjects?.map((subject: any) => (
                      <tr
                        key={subject.subject_id}
                        className="hover:bg-muted/50"
                      >
                        <td className="p-4">
                          <p className="font-medium">{subject.subject_name}</p>
                        </td>
                        <td className="p-4 text-sm text-muted-foreground">
                          {subject.attempted}
                        </td>
                        <td className="p-4 text-success font-medium">
                          {subject.correct}
                        </td>
                        <td className="p-4">
                          <div className="flex items-center gap-2">
                            <ProgressBar
                              value={subject.accuracy}
                              max={100}
                              variant={
                                subject.accuracy >= 70
                                  ? "success"
                                  : subject.accuracy >= 40
                                    ? "warning"
                                    : "danger"
                              }
                              className="h-2 flex-1"
                            />
                            <span
                              className={cn(
                                "text-sm font-medium",
                                subject.accuracy >= 70 && "text-success",
                                subject.accuracy >= 40 &&
                                  subject.accuracy < 70 &&
                                  "text-warning",
                                subject.accuracy < 40 && "text-destructive",
                              )}
                            >
                              {subject.accuracy.toFixed(1)}%
                            </span>
                          </div>
                        </td>
                        <td className="p-4 text-sm text-muted-foreground">
                          {formatDuration(subject.total_time_seconds || 0)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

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
                      <th className="p-4 text-left text-sm font-medium text-muted-foreground w-32">
                        Subject
                      </th>
                      <th className="p-4 text-left text-sm font-medium text-muted-foreground w-24">
                        Attempted
                      </th>
                      <th className="p-4 text-left text-sm font-medium text-muted-foreground w-24">
                        Correct
                      </th>
                      <th className="p-4 text-left text-sm font-medium text-muted-foreground w-24">
                        Accuracy
                      </th>
                      <th className="p-4 text-left text-sm font-medium text-muted-foreground w-24">
                        Mastery
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {stats?.topics?.slice(0, 50).map((topic: any) => (
                      <tr key={topic.topic_id} className="hover:bg-muted/50">
                        <td className="p-4">
                          <p className="font-medium">{topic.topic_name}</p>
                        </td>
                        <td className="p-4 text-sm text-muted-foreground">
                          {topic.subject_name || ""}
                        </td>
                        <td className="p-4 text-sm text-muted-foreground">
                          {topic.attempted || 0}
                        </td>
                        <td className="p-4 text-success font-medium">
                          {topic.correct || 0}
                        </td>
                        <td className="p-4">
                          <span
                            className={cn(
                              "font-medium",
                              topic.accuracy >= 70 && "text-success",
                              topic.accuracy >= 40 &&
                                topic.accuracy < 70 &&
                                "text-warning",
                              topic.accuracy < 40 && "text-destructive",
                            )}
                          >
                            {(topic.accuracy || 0).toFixed(1)}%
                          </span>
                        </td>
                        <td className="p-4">
                          <Badge variant="secondary">Review</Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="srs">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* SRS Summary */}
            <Card>
              <CardHeader>
                <CardTitle>SRS Overview</CardTitle>
                <CardDescription>
                  Spaced repetition system status
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 sm:grid-cols-3">
                  {[
                    {
                      label: "Due Now",
                      value: srsDueCount?.count || 0,
                      color: "destructive",
                      icon: AlertTriangle,
                    },
                    {
                      label: "Due Today",
                      value:
                        srsItems?.items?.filter(
                          (i: any) =>
                            i.next_review_at &&
                            new Date(i.next_review_at) <=
                              new Date(Date.now() + 86400000),
                        ).length || 0,
                      color: "warning",
                      icon: Clock,
                    },
                    {
                      label: "This Week",
                      value:
                        srsItems?.items?.filter(
                          (i: any) =>
                            i.next_review_at &&
                            new Date(i.next_review_at) <=
                              new Date(Date.now() + 604800000),
                        ).length || 0,
                      color: "info",
                      icon: Calendar,
                    },
                    {
                      label: "Learning",
                      value:
                        srsItems?.items?.filter((i: any) => i.repetitions === 0)
                          .length || 0,
                      color: "primary",
                      icon: Brain,
                    },
                    {
                      label: "Review",
                      value:
                        srsItems?.items?.filter(
                          (i: any) => i.repetitions > 0 && i.repetitions < 8,
                        ).length || 0,
                      color: "success",
                      icon: Award,
                    },
                    {
                      label: "Mastered",
                      value:
                        srsItems?.items?.filter((i: any) => i.repetitions >= 8)
                          .length || 0,
                      color: "purple",
                      icon: Trophy,
                    },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="p-4 rounded-lg bg-muted/50 text-center"
                    >
                      <item.icon
                        className={cn(
                          "h-6 w-6 mx-auto mb-2",
                          `text-${item.color}`,
                        )}
                      />
                      <p className="text-2xl font-bold">{item.value}</p>
                      <p className="text-xs text-muted-foreground">
                        {item.label}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* SRS Progress */}
            <Card>
              <CardHeader>
                <CardTitle>Mastery Progress</CardTitle>
                <CardDescription>
                  Cards moving through SRS stages
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    {
                      stage: "New",
                      count:
                        srsItems?.items?.filter((i: any) => i.repetitions === 0)
                          .length || 0,
                      total: srsItems?.total || 1,
                      color: "primary",
                    },
                    {
                      stage: "Learning",
                      count:
                        srsItems?.items?.filter(
                          (i: any) => i.repetitions > 0 && i.repetitions < 3,
                        ).length || 0,
                      total: srsItems?.total || 1,
                      color: "info",
                    },
                    {
                      stage: "Review",
                      count:
                        srsItems?.items?.filter(
                          (i: any) => i.repetitions >= 3 && i.repetitions < 8,
                        ).length || 0,
                      total: srsItems?.total || 1,
                      color: "warning",
                    },
                    {
                      stage: "Mastered",
                      count:
                        srsItems?.items?.filter((i: any) => i.repetitions >= 8)
                          .length || 0,
                      total: srsItems?.total || 1,
                      color: "success",
                    },
                  ].map((item) => (
                    <div key={item.stage} className="space-y-1">
                      <div className="flex items-center justify-between text-sm">
                        <span>{item.stage}</span>
                        <span className="font-medium">
                          {item.count} / {item.total}
                        </span>
                      </div>
                      <ProgressBar
                        value={calculatePercentage(item.count, item.total)}
                        max={100}
                        variant={
                          item.color === "success"
                            ? "success"
                            : item.color === "warning"
                              ? "warning"
                              : "primary"
                        }
                        className="h-2"
                      />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Upcoming Reviews */}
            <Card>
              <CardHeader>
                <CardTitle>Upcoming Reviews</CardTitle>
                <CardDescription>Next 7 days forecast</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {Array.from({ length: 7 }).map((_, i) => {
                    const date = new Date();
                    date.setDate(date.getDate() + i);
                    const count =
                      srsItems?.items?.filter((item: any) => {
                        if (!item.next_review_at) return false;
                        const reviewDate = new Date(item.next_review_at);
                        return (
                          reviewDate.toDateString() === date.toDateString()
                        );
                      }).length || 0;
                    return (
                      <div
                        key={date.toDateString()}
                        className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
                      >
                        <span className="font-medium">
                          {formatDate(date.toISOString())}
                        </span>
                        <span className="text-sm text-muted-foreground">
                          {count} cards due
                        </span>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="activity">
          <Card>
            <CardHeader>
              <CardTitle>Daily Activity</CardTitle>
              <CardDescription>
                Your study activity over the selected period
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-64" id="activity-chart">
                <div className="h-full flex items-center justify-center text-muted-foreground">
                  Activity heatmap / calendar view placeholder
                </div>
              </div>

              {/* Weekly Summary */}
              <div className="mt-6 grid gap-4 sm:grid-cols-4">
                {activityData?.slice(0, 4).map((week: any) => (
                  <div
                    key={week.date}
                    className="p-4 rounded-lg bg-muted/50 text-center"
                  >
                    <p className="text-sm text-muted-foreground">
                      Week of {formatDate(week.date)}
                    </p>
                    <p className="text-2xl font-bold">
                      {week.questions_attempted || 0} questions
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {formatDuration(week.time_seconds || 0)}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
