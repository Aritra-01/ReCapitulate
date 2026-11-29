import { useQueryClient } from "@tanstack/react-query";
import { useAchievements, useClaimAchievement } from "@/hooks/useAchievements";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Progress } from "@/components/ui/Progress";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/Tabs";
import { toast } from "@/hooks/useToast";
import { formatDate, cn, calculatePercentage } from "@/lib/utils";
import {
  Award,
  Trophy,
  Sparkles,
  Star,
  Target,
  CheckCircle,
  Lock,
  Clock,
  BookOpen,
  Brain,
  Flame,
  Zap,
  Crown,
  Gift,
} from "lucide-react";
import { useState } from "react";

const achievementIcons: Record<string, typeof Award> = {
  streak: Flame,
  accuracy: Target,
  questions: Brain,
  time: Clock,
  srs: BookOpen,
  quiz: Zap,
  subject: Award,
  perfect: Crown,
  speed: Zap,
  comeback: Sparkles,
};

const rarityBorders: Record<string, string> = {
  common: "border-border",
  rare: "border-primary/50",
  epic: "border-purple/50",
  legendary: "border-warning/50",
};

const rarityBg: Record<string, string> = {
  common: "bg-muted/50",
  rare: "bg-primary/10",
  epic: "bg-purple/10",
  legendary: "bg-warning/10",
};

export function AchievementsPage() {
  const [activeTab, setActiveTab] = useState<"all" | "earned" | "locked">(
    "all",
  );
  const [filterCategory, setFilterCategory] = useState("");

  const { data: achievements, isLoading, refetch } = useAchievements();
  const claimMutation = useClaimAchievement();
  const queryClient = useQueryClient();

  const categories = [
    ...new Set(achievements?.items?.map((a) => a.category).filter(Boolean)),
  ];

  const filteredAchievements =
    achievements?.items?.filter((a) => {
      const matchesTab =
        activeTab === "all" ||
        (activeTab === "earned" && a.is_earned) ||
        (activeTab === "locked" && !a.is_earned);
      const matchesCategory = !filterCategory || a.category === filterCategory;
      return matchesTab && matchesCategory;
    }) || [];

  const earnedCount =
    achievements?.items?.filter((a) => a.is_earned).length || 0;
  const totalCount = achievements?.total || 0;
  const totalXp =
    achievements?.items?.reduce((sum, a) => sum + (a.xp_reward || 0), 0) || 0;
  const earnedXp =
    achievements?.items
      ?.filter((a) => a.is_earned)
      .reduce((sum, a) => sum + (a.xp_reward || 0), 0) || 0;

  const handleClaim = async (id: string) => {
    try {
      await claimMutation.mutateAsync(id);
      toast({
        title: "Achievement Claimed!",
        description: "XP added to your account",
        variant: "success",
      });
      refetch();
      queryClient.invalidateQueries({ queryKey: ["user", "profile"] });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to claim achievement",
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
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[...Array(6)].map((_, i) => (
            <Card key={i}>
              <CardContent className="p-6 h-48" />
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
          <h1 className="text-2xl font-bold">Achievements</h1>
          <p className="text-muted-foreground">
            Track your milestones and earn rewards
          </p>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid gap-4 sm:grid-cols-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Unlocked</p>
                <p className="text-3xl font-bold">
                  {earnedCount} / {totalCount}
                </p>
              </div>
              <div className="p-3 rounded-xl bg-success/10 text-success">
                <Trophy className="h-6 w-6" />
              </div>
            </div>
            <Progress
              value={calculatePercentage(earnedCount, totalCount)}
              max={100}
              className="h-2 mt-3"
              variant="success"
            />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total XP</p>
                <p className="text-3xl font-bold">
                  {earnedXp.toLocaleString()} / {totalXp.toLocaleString()}
                </p>
              </div>
              <div className="p-3 rounded-xl bg-warning/10 text-warning">
                <Star className="h-6 w-6" />
              </div>
            </div>
            <Progress
              value={calculatePercentage(earnedXp, totalXp)}
              max={100}
              className="h-2 mt-3"
              variant="warning"
            />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Completion</p>
                <p className="text-3xl font-bold">
                  {totalCount > 0
                    ? Math.round((earnedCount / totalCount) * 100)
                    : 0}
                  %
                </p>
              </div>
              <div className="p-3 rounded-xl bg-primary/10 text-primary">
                <Target className="h-6 w-6" />
              </div>
            </div>
            <Progress
              value={calculatePercentage(earnedCount, totalCount)}
              max={100}
              className="h-2 mt-3"
              variant="primary"
            />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Rare+ Earned</p>
                <p className="text-3xl font-bold">
                  {achievements?.items?.filter(
                    (a) => a.is_earned && a.rarity !== "common",
                  ).length || 0}
                </p>
              </div>
              <div className="p-3 rounded-xl bg-purple/10 text-purple">
                <Crown className="h-6 w-6" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <Tabs
              value={activeTab}
              onValueChange={setActiveTab}
              className="flex-1"
            >
              <TabsList>
                <TabsTrigger value="all">All ({totalCount})</TabsTrigger>
                <TabsTrigger value="earned">
                  <CheckCircle className="h-3.5 w-3.5 mr-1.5 text-success" />
                  Earned ({earnedCount})
                </TabsTrigger>
                <TabsTrigger value="locked">
                  <Lock className="h-3.5 w-3.5 mr-1.5 text-muted-foreground" />
                  Locked ({totalCount - earnedCount})
                </TabsTrigger>
              </TabsList>
            </Tabs>
            {categories.length > 0 && (
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="flex h-10 w-[200px] items-center rounded-lg border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <option value="">All Categories</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat.charAt(0).toUpperCase() + cat.slice(1)}
                  </option>
                ))}
              </select>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Achievements Grid */}
      {filteredAchievements.length === 0 ? (
        <Card>
          <CardContent className="p-12 text-center">
            <Trophy className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium mb-2">No achievements found</h3>
            <p className="text-muted-foreground mb-4">
              {activeTab === "locked"
                ? "All achievements unlocked! 🎉"
                : "Try adjusting your filters"}
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredAchievements.map((achievement) => {
            const Icon = achievementIcons[achievement.category] || Award;
            const rarity = achievement.rarity || "common";
            const progress =
              achievement.current_progress && achievement.requirement_value
                ? calculatePercentage(
                    achievement.current_progress,
                    achievement.requirement_value,
                  )
                : achievement.is_earned
                  ? 100
                  : 0;

            return (
              <Card
                key={achievement.id}
                className={cn(
                  "relative overflow-hidden transition-all duration-300",
                  achievement.is_earned
                    ? "border-" + rarityBorders[rarity]
                    : "border-border opacity-60",
                  rarityBg[rarity],
                )}
              >
                {/* Rarity indicator */}
                <div
                  className={cn(
                    "absolute top-0 left-0 right-0 h-1",
                    rarity === "common" &&
                      "bg-gradient-to-r from-muted to-muted",
                    rarity === "rare" &&
                      "bg-gradient-to-r from-primary to-blue-400",
                    rarity === "epic" &&
                      "bg-gradient-to-r from-purple to-pink-500",
                    rarity === "legendary" &&
                      "bg-gradient-to-r from-warning to-orange-500",
                  )}
                />

                <CardContent className="p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div
                        className={cn(
                          "p-3 rounded-xl flex-shrink-0",
                          rarity === "common" &&
                            "bg-muted text-muted-foreground",
                          rarity === "rare" && "bg-primary/10 text-primary",
                          rarity === "epic" && "bg-purple/10 text-purple",
                          rarity === "legendary" &&
                            "bg-warning/10 text-warning",
                        )}
                      >
                        <Icon className="h-8 w-8" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold">{achievement.name}</h3>
                          {achievement.is_earned && (
                            <Badge
                              variant={
                                rarity === "legendary"
                                  ? "warning"
                                  : rarity === "epic"
                                    ? "default"
                                    : rarity === "rare"
                                      ? "secondary"
                                      : "outline"
                              }
                            >
                              {rarity.charAt(0).toUpperCase() + rarity.slice(1)}
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">
                          {achievement.description}
                        </p>
                        <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Star className="h-3 w-3" /> +
                            {achievement.xp_reward} XP
                          </span>
                          <span className="flex items-center gap-1 capitalize">
                            {achievement.category}
                          </span>
                        </div>
                      </div>
                    </div>
                    {achievement.is_earned && achievement.earned_at && (
                      <div className="text-right">
                        <Badge variant="success" className="text-xs">
                          <CheckCircle className="h-3 w-3 mr-1" /> Earned
                        </Badge>
                        <p className="text-xs text-muted-foreground mt-1">
                          {formatDate(achievement.earned_at)}
                        </p>
                      </div>
                    )}
                  </div>

                  {!achievement.is_earned && achievement.requirement_value && (
                    <div className="mt-4 space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Progress</span>
                        <span className="font-medium">
                          {achievement.current_progress || 0} /{" "}
                          {achievement.requirement_value}
                        </span>
                      </div>
                      <Progress
                        value={progress}
                        max={100}
                        variant={
                          rarity === "legendary"
                            ? "warning"
                            : rarity === "epic"
                              ? "default"
                              : rarity === "rare"
                                ? "primary"
                                : "success"
                        }
                        className="h-2"
                      />
                    </div>
                  )}

                  {achievement.is_earned && !achievement.claimed_at && (
                    <Button
                      className="mt-4 w-full"
                      onClick={() => handleClaim(achievement.id)}
                      disabled={claimMutation.isPending}
                    >
                      <Gift className="h-4 w-4 mr-2" /> Claim{" "}
                      {achievement.xp_reward} XP
                    </Button>
                  )}

                  {achievement.claimed_at && (
                    <div className="mt-4 text-center text-sm text-success">
                      <CheckCircle className="h-4 w-4 mx-auto mb-1" />
                      Claimed {formatDate(achievement.claimed_at)}
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      {/* Recent Achievements */}
      {(achievements?.items?.filter((a) => a.is_earned).length || 0) > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Recently Earned
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {achievements?.items
                ?.filter((a) => a.is_earned)
                .sort(
                  (a, b) =>
                    new Date(b.earned_at || 0).getTime() -
                    new Date(a.earned_at || 0).getTime(),
                )
                .slice(0, 5)
                .map((achievement) => (
                  <div
                    key={achievement.id}
                    className="flex items-center gap-4 p-3 rounded-lg bg-muted/50"
                  >
                    <div className="p-2 rounded-lg bg-success/10 text-success">
                      <CheckCircle className="h-5 w-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">{achievement.name}</p>
                      <p className="text-sm text-muted-foreground truncate">
                        {achievement.description}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="text-sm font-medium text-warning">
                        +{achievement.xp_reward} XP
                      </span>
                      <p className="text-xs text-muted-foreground">
                        {formatDate(achievement.earned_at || "")}
                      </p>
                    </div>
                  </div>
                ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
