import { Link } from "react-router-dom";
import { useAuthStore } from "@/stores/authStore";
import { useProgressStats } from "@/hooks/useProgress";
import { useSRSDueCount } from "@/hooks/useProgress";
import { useStreak } from "@/hooks/useStreak";
import { useQuizSessions } from "@/hooks/useQuiz";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Progress } from "@/components/ui/Progress";
import {
  BookOpen,
  BarChart3,
  Clock,
  Flame,
  Trophy,
  Target,
  ArrowRight,
  Calendar,
  Brain,
} from "lucide-react";
import { cn, formatDate, formatDuration } from "@/lib/utils";

const quickActions = [
  {
    name: "Start Quiz",
    href: "/exams",
    icon: BookOpen,
    description: "Practice with previous year questions",
    color: "bg-primary/10 text-primary",
  },
  {
    name: "Progress Tracker",
    href: "/progress",
    icon: BarChart3,
    description: "View your detailed analytics",
    color: "bg-success/10 text-success",
  },
  {
    name: "SRS Review",
    href: "/srs",
    icon: Brain,
    description: "Review questions using spaced repetition",
    color: "bg-warning/10 text-warning",
  },
  {
    name: "Achievements",
    href: "/achievements",
    icon: Trophy,
    description: "Unlock badges and track milestones",
    color: "bg-purple/10 text-purple",
  },
];

export function Dashboard() {
  const user = useAuthStore((s) => s.user);
  const { data: progress } = useProgressStats();
  const { data: srsDue } = useSRSDueCount();
  const { data: streak } = useStreak();
  const { data: sessions } = useQuizSessions({ limit: 5 });

  const recentSessions = sessions?.items || [];

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            Welcome back, {user?.name?.split(" ")[0] || "there"}! 👋
          </h1>
          <p className="text-muted-foreground mt-1">
            Ready to continue your preparation journey?
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            to="/settings"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <Calendar className="h-4 w-4 inline mr-1" />
            {formatDate(new Date(), {
              weekday: "long",
              month: "long",
              day: "numeric",
            })}
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">
                  Questions Attempted
                </p>
                <p className="text-3xl font-bold text-foreground">
                  {progress?.attempted_questions || 0}
                </p>
              </div>
              <div
                className={cn("p-3 rounded-xl", "bg-primary/10 text-primary")}
              >
                <Target className="h-6 w-6" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Accuracy Rate</p>
                <p className="text-3xl font-bold text-foreground">
                  {progress?.accuracy
                    ? `${progress.accuracy.toFixed(1)}%`
                    : "0%"}
                </p>
              </div>
              <div
                className={cn("p-3 rounded-xl", "bg-success/10 text-success")}
              >
                <BarChart3 className="h-6 w-6" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Study Streak</p>
                <p className="text-3xl font-bold text-foreground">
                  {streak?.current_streak || 0} days
                </p>
              </div>
              <div
                className={cn("p-3 rounded-xl", "bg-warning/10 text-warning")}
              >
                <Flame className="h-6 w-6" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">
                  SRS Due for Review
                </p>
                <p className="text-3xl font-bold text-foreground">
                  {srsDue?.count || 0}
                </p>
              </div>
              <div className={cn("p-3 rounded-xl", "bg-info/10 text-info")}>
                <Clock className="h-6 w-6" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {quickActions.map((action) => (
            <Link
              key={action.name}
              to={action.href}
              className={cn(
                "group p-4 rounded-xl border border-border bg-card hover:border-primary/50 hover:bg-primary/5 transition-all duration-200",
                "flex flex-col items-start gap-3",
              )}
            >
              <div className={cn("p-3 rounded-lg", action.color)}>
                <action.icon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-medium text-foreground group-hover:text-primary transition-colors">
                  {action.name}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {action.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* SRS Due & Upcoming Reviews */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Brain className="h-5 w-5" />
              Spaced Repetition Review
            </CardTitle>
            <CardDescription>
              Questions due for review based on SM-2 algorithm
            </CardDescription>
          </CardHeader>
          <CardContent>
            {srsDue && srsDue.count > 0 ? (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-warning/10 text-warning">
                      <Clock className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-medium">
                        You have {srsDue.count} questions due for review
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Keep your retention strong with spaced repetition
                      </p>
                    </div>
                  </div>
                  <Button asChild>
                    <Link to="/srs">
                      Start Review <ArrowRight className="h-4 w-4 ml-2" />
                    </Link>
                  </Button>
                </div>
              </div>
            ) : (
              <div className="text-center py-8">
                <div className="mx-auto mb-3 p-3 rounded-full bg-success/10 text-success w-12 h-12 flex items-center justify-center">
                  <Brain className="h-6 w-6" />
                </div>
                <h3 className="font-medium">All caught up!</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  No questions due for review right now. Great job!
                </p>
                <Button asChild variant="outline" className="mt-4">
                  <Link to="/srs">Browse SRS Items</Link>
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Streak & Achievements */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Flame className="h-5 w-5 text-warning" />
              Study Streak
            </CardTitle>
            <CardDescription>Keep the momentum going</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="text-center">
                <div className="relative inline-flex">
                  <div className="w-24 h-24 rounded-full border-4 border-warning/20 flex items-center justify-center">
                    <div className="w-20 h-20 rounded-full border-4 border-warning flex items-center justify-center bg-warning/5">
                      <span className="text-3xl font-bold text-warning">
                        {streak?.current_streak || 0}
                      </span>
                    </div>
                  </div>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">
                  Current Streak
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 text-center">
                <div className="p-3 rounded-lg bg-muted/50">
                  <p className="text-2xl font-bold text-foreground">
                    {streak?.longest_streak || 0}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Longest Streak
                  </p>
                </div>
                <div className="p-3 rounded-lg bg-muted/50">
                  <p className="text-2xl font-bold text-foreground">
                    {streak?.freeze_count || 0}
                  </p>
                  <p className="text-xs text-muted-foreground">Freezes Used</p>
                </div>
              </div>

              <Button asChild variant="outline" className="w-full">
                <Link to="/progress">View Detailed Analytics</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity & Progress */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Quiz Sessions */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>Your latest quiz attempts</CardDescription>
            </div>
            <Button asChild variant="ghost" size="sm">
              <Link to="/progress">View All</Link>
            </Button>
          </CardHeader>
          <CardContent>
            {recentSessions.length > 0 ? (
              <div className="space-y-3">
                {recentSessions.slice(0, 5).map((session) => (
                  <Link
                    key={session.id}
                    to={`/quiz/${session.id}/result`}
                    className="flex items-center justify-between p-3 rounded-lg hover:bg-accent transition-colors group"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={cn(
                          "p-2 rounded-lg",
                          session.percentage >= 70
                            ? "bg-success/10 text-success"
                            : session.percentage >= 40
                              ? "bg-warning/10 text-warning"
                              : "bg-destructive/10 text-destructive",
                        )}
                      >
                        <BookOpen className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="font-medium text-sm">
                          {session.mode.replace("_", " ")} Quiz
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {formatDate(session.started_at)} •{" "}
                          {formatDuration(session.time_taken_seconds)}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p
                        className={cn(
                          "font-semibold",
                          session.percentage >= 70
                            ? "text-success"
                            : session.percentage >= 40
                              ? "text-warning"
                              : "text-destructive",
                        )}
                      >
                        {session.percentage.toFixed(1)}%
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {session.correct_answers}/{session.total_questions}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <div className="mx-auto mb-3 p-3 rounded-full bg-muted/50">
                  <BookOpen className="h-6 w-6 text-muted-foreground" />
                </div>
                <h3 className="font-medium">No recent activity</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Start your first quiz to see activity here
                </p>
                <Button asChild className="mt-4">
                  <Link to="/exams">Browse Exams</Link>
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Subject Progress */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Subject Progress</CardTitle>
              <CardDescription>Your performance by subject</CardDescription>
            </div>
            <Button asChild variant="ghost" size="sm">
              <Link to="/progress">View All</Link>
            </Button>
          </CardHeader>
          <CardContent>
            {progress?.subjects && progress.subjects.length > 0 ? (
              <div className="space-y-4">
                {progress.subjects.slice(0, 5).map((subject) => (
                  <div key={subject.subject_id} className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium truncate pr-2">
                        {subject.subject_name}
                      </span>
                      <span className="text-sm text-muted-foreground">
                        {subject.accuracy.toFixed(1)}%
                      </span>
                    </div>
                    <Progress
                      value={subject.accuracy}
                      max={100}
                      variant={
                        subject.accuracy >= 70
                          ? "success"
                          : subject.accuracy >= 40
                            ? "warning"
                            : "danger"
                      }
                      className="h-1.5"
                    />
                    <p className="text-xs text-muted-foreground">
                      {subject.attempted}/{subject.total} questions attempted
                    </p>
                  </div>
                ))}
                {progress.subjects.length > 5 && (
                  <Button
                    asChild
                    variant="ghost"
                    className="w-full mt-2"
                    size="sm"
                  >
                    <Link to="/progress">
                      View all {progress.subjects.length} subjects
                    </Link>
                  </Button>
                )}
              </div>
            ) : (
              <div className="text-center py-8">
                <div className="mx-auto mb-3 p-3 rounded-full bg-muted/50">
                  <BarChart3 className="h-6 w-6 text-muted-foreground" />
                </div>
                <h3 className="font-medium">No subject data yet</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Attempt questions to see subject-wise progress
                </p>
                <Button asChild className="mt-4">
                  <Link to="/exams">Start Practicing</Link>
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
