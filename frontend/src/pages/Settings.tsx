import { useQueryClient } from "@tanstack/react-query";
import { useSettings, useUpdateSettings } from "@/hooks/useSettings";
import { useAuthStore } from "@/stores/authStore";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/Select";
import { Switch } from "@/components/ui/Switch";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/Tabs";
import { toast } from "@/hooks/useToast";
import {
  Bell,
  Shield,
  Palette,
  Moon,
  Sun,
  Monitor,
  Globe,
  Database,
  Download,
  Upload,
  Trash2,
  Save,
  Loader2,
} from "lucide-react";
import { useState } from "react";

type Theme = "light" | "dark" | "system";
type QuizMode = "practice" | "mock" | "previous_year" | "topic_wise" | "random";

interface SettingsFormData {
  // General
  email: string;
  username: string;
  full_name: string;
  timezone: string;
  language: string;
  // Notifications
  email_notifications: boolean;
  push_notifications: boolean;
  quiz_reminders: boolean;
  streak_alerts: boolean;
  achievement_alerts: boolean;
  weekly_report: boolean;
  // Quiz
  default_mode: QuizMode;
  default_question_count: number;
  show_explanation: boolean;
  show_timer: boolean;
  auto_advance: boolean;
  shuffle_questions: boolean;
  shuffle_options: boolean;
  // Appearance
  theme: Theme;
  compact_mode: boolean;
  animations: boolean;
  // Data
  auto_sync: boolean;
  data_retention_days: number;
}

export function SettingsPage() {
  const user = useAuthStore((s) => s.user);
  const { data: settings, isLoading } = useSettings();
  const updateMutation = useUpdateSettings();
  const queryClient = useQueryClient();

  const [activeTab, setActiveTab] = useState<
    "general" | "notifications" | "quiz" | "appearance" | "data" | "account"
  >("general");
  const [formData, setFormData] = useState<SettingsFormData>({
    // General
    email: user?.email || "",
    username: user?.username || "",
    full_name: user?.full_name || "",
    timezone: "UTC",
    language: "en",
    // Notifications
    email_notifications: true,
    push_notifications: true,
    quiz_reminders: true,
    streak_alerts: true,
    achievement_alerts: true,
    weekly_report: true,
    // Quiz
    default_mode: "practice",
    default_question_count: 20,
    show_explanation: true,
    show_timer: true,
    auto_advance: false,
    shuffle_questions: true,
    shuffle_options: true,
    // Appearance
    theme: "system",
    compact_mode: false,
    animations: true,
    // Data
    auto_sync: true,
    data_retention_days: 365,
  } as SettingsFormData);

  const isSubmitting = updateMutation.isPending;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await updateMutation.mutateAsync(formData);
      toast({
        title: "Saved",
        description: "Settings updated successfully",
        variant: "success",
      });
      queryClient.invalidateQueries({ queryKey: ["settings"] });
      queryClient.invalidateQueries({ queryKey: ["user", "profile"] });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to save settings",
        variant: "danger",
      });
    }
  };

  const handleChange = (
    key: keyof SettingsFormData,
    value: string | number | boolean,
  ) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-muted rounded w-1/4" />
          <div className="h-4 bg-muted rounded w-1/2" />
        </div>
        <Card>
          <CardContent className="p-6 h-64" />
        </Card>
      </div>
    );
  }

  // Sync form with settings when loaded
  if (settings && !updateMutation.isPending) {
    setFormData((prev) => ({ ...prev, ...settings }));
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Settings</h1>
          <p className="text-muted-foreground">
            Manage your preferences and account settings
          </p>
        </div>
        <Button onClick={handleSubmit} disabled={isSubmitting}>
          {isSubmitting ? (
            <Loader2 className="h-4 w-4 animate-spin mr-2" />
          ) : (
            <Save className="h-4 w-4 mr-2" />
          )}
          Save Changes
        </Button>
      </div>

      {/* Tabs */}
      <Tabs
        value={activeTab}
        onValueChange={setActiveTab}
        className="space-y-4"
      >
        <TabsList className="grid w-full grid-cols-3 sm:grid-cols-6">
          <TabsTrigger value="general">
            <Globe className="h-4 w-4 mr-2" /> General
          </TabsTrigger>
          <TabsTrigger value="notifications">
            <Bell className="h-4 w-4 mr-2" /> Notifications
          </TabsTrigger>
          <TabsTrigger value="quiz">
            <Database className="h-4 w-4 mr-2" /> Quiz
          </TabsTrigger>
          <TabsTrigger value="appearance">
            <Palette className="h-4 w-4 mr-2" /> Appearance
          </TabsTrigger>
          <TabsTrigger value="data">
            <Download className="h-4 w-4 mr-2" /> Data
          </TabsTrigger>
          <TabsTrigger value="account">
            <Shield className="h-4 w-4 mr-2" /> Account
          </TabsTrigger>
        </TabsList>

        <form onSubmit={handleSubmit}>
          {/* General */}
          <TabsContent value="general" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Globe className="h-5 w-5" />
                  General Settings
                </CardTitle>
                <CardDescription>
                  Basic account information and preferences
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1">
                    <Label htmlFor="username">Username</Label>
                    <Input
                      id="username"
                      value={formData.username}
                      onChange={(e) => handleChange("username", e.target.value)}
                      disabled
                    />
                    <p className="text-xs text-muted-foreground">
                      Username cannot be changed
                    </p>
                  </div>
                  <div className="space-y-1">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                    />
                  </div>
                  <div className="space-y-1">
                    <Label htmlFor="full_name">Full Name</Label>
                    <Input
                      id="full_name"
                      value={formData.full_name}
                      onChange={(e) =>
                        handleChange("full_name", e.target.value)
                      }
                      placeholder="Your full name"
                    />
                  </div>
                  <div className="space-y-1">
                    <Label htmlFor="timezone">Timezone</Label>
                    <Select
                      value={formData.timezone}
                      onValueChange={(v) => handleChange("timezone", v)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {[
                          "UTC",
                          "America/New_York",
                          "America/Chicago",
                          "America/Denver",
                          "America/Los_Angeles",
                          "Europe/London",
                          "Europe/Paris",
                          "Europe/Berlin",
                          "Asia/Tokyo",
                          "Asia/Shanghai",
                          "Asia/Kolkata",
                          "Asia/Dubai",
                          "Australia/Sydney",
                          "Pacific/Auckland",
                        ].map((tz) => (
                          <SelectItem key={tz} value={tz}>
                            {tz}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-1">
                    <Label htmlFor="language">Language</Label>
                    <Select
                      value={formData.language}
                      onValueChange={(v) => handleChange("language", v)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="en">English</SelectItem>
                        <SelectItem value="hi">Hindi</SelectItem>
                        <SelectItem value="bn">Bengali</SelectItem>
                        <SelectItem value="te">Telugu</SelectItem>
                        <SelectItem value="ta">Tamil</SelectItem>
                        <SelectItem value="mr">Marathi</SelectItem>
                        <SelectItem value="gu">Gujarati</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Notifications */}
          <TabsContent value="notifications" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="h-5 w-5" />
                  Notification Preferences
                </CardTitle>
                <CardDescription>
                  Choose what notifications you want to receive
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-4">
                  {[
                    {
                      key: "email_notifications" as const,
                      label: "Email Notifications",
                      desc: "Receive important updates via email",
                    },
                    {
                      key: "push_notifications" as const,
                      label: "Push Notifications",
                      desc: "Receive browser push notifications",
                    },
                    {
                      key: "quiz_reminders" as const,
                      label: "Quiz Reminders",
                      desc: "Daily reminders to practice",
                    },
                    {
                      key: "streak_alerts" as const,
                      label: "Streak Alerts",
                      desc: "Notifications when streak is at risk",
                    },
                    {
                      key: "achievement_alerts" as const,
                      label: "Achievement Alerts",
                      desc: "Notify when you unlock achievements",
                    },
                    {
                      key: "weekly_report" as const,
                      label: "Weekly Report",
                      desc: "Weekly progress summary email",
                    },
                  ].map(({ key, label, desc }) => (
                    <div
                      key={key}
                      className="flex items-center justify-between"
                    >
                      <div className="flex-1">
                        <p className="font-medium">{label}</p>
                        <p className="text-sm text-muted-foreground">{desc}</p>
                      </div>
                      <Switch
                        checked={formData[key]}
                        onCheckedChange={(checked) =>
                          handleChange(key, checked)
                        }
                      />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Quiz */}
          <TabsContent value="quiz" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Database className="h-5 w-5" />
                  Quiz Preferences
                </CardTitle>
                <CardDescription>
                  Default settings for quiz sessions
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1">
                    <Label htmlFor="default_mode">Default Mode</Label>
                    <Select
                      value={formData.default_mode}
                      onValueChange={(v) =>
                        handleChange("default_mode", v as QuizMode)
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="practice">Practice</SelectItem>
                        <SelectItem value="mock">Mock Test</SelectItem>
                        <SelectItem value="previous_year">
                          Previous Year
                        </SelectItem>
                        <SelectItem value="srs_review">SRS Review</SelectItem>
                        <SelectItem value="custom">Custom</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-1">
                    <Label htmlFor="default_question_count">
                      Default Question Count
                    </Label>
                    <Input
                      id="default_question_count"
                      type="number"
                      min="5"
                      max="200"
                      value={formData.default_question_count}
                      onChange={(e) =>
                        handleChange(
                          "default_question_count",
                          parseInt(e.target.value) || 20,
                        )
                      }
                    />
                  </div>
                </div>
                <div className="space-y-4 pt-4 border-t border-border">
                  {[
                    {
                      key: "show_explanation" as const,
                      label: "Show Explanations",
                      desc: "Display explanations after answering",
                    },
                    {
                      key: "show_timer" as const,
                      label: "Show Timer",
                      desc: "Display countdown timer during quiz",
                    },
                    {
                      key: "auto_advance" as const,
                      label: "Auto Advance",
                      desc: "Automatically move to next question after answering",
                    },
                    {
                      key: "shuffle_questions" as const,
                      label: "Shuffle Questions",
                      desc: "Randomize question order",
                    },
                    {
                      key: "shuffle_options" as const,
                      label: "Shuffle Options",
                      desc: "Randomize option order for MCQ questions",
                    },
                  ].map(({ key, label, desc }) => (
                    <div
                      key={key}
                      className="flex items-center justify-between"
                    >
                      <div className="flex-1">
                        <p className="font-medium">{label}</p>
                        <p className="text-sm text-muted-foreground">{desc}</p>
                      </div>
                      <Switch
                        checked={formData[key]}
                        onCheckedChange={(checked) =>
                          handleChange(key, checked)
                        }
                      />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Appearance */}
          <TabsContent value="appearance" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Palette className="h-5 w-5" />
                  Appearance
                </CardTitle>
                <CardDescription>Customize how the app looks</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-1">
                  <Label htmlFor="theme">Theme</Label>
                  <Select
                    value={formData.theme}
                    onValueChange={(v) => handleChange("theme", v as Theme)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="light">
                        <Sun className="h-4 w-4 mr-2" /> Light
                      </SelectItem>
                      <SelectItem value="dark">
                        <Moon className="h-4 w-4 mr-2" /> Dark
                      </SelectItem>
                      <SelectItem value="system">
                        <Monitor className="h-4 w-4 mr-2" /> System
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-4 pt-4 border-t border-border">
                  {[
                    {
                      key: "compact_mode" as const,
                      label: "Compact Mode",
                      desc: "Reduce spacing for more content on screen",
                    },
                    {
                      key: "animations" as const,
                      label: "Animations",
                      desc: "Enable UI animations and transitions",
                    },
                  ].map(({ key, label, desc }) => (
                    <div
                      key={key}
                      className="flex items-center justify-between"
                    >
                      <div className="flex-1">
                        <p className="font-medium">{label}</p>
                        <p className="text-sm text-muted-foreground">{desc}</p>
                      </div>
                      <Switch
                        checked={formData[key]}
                        onCheckedChange={(checked) =>
                          handleChange(key, checked)
                        }
                      />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Data */}
          <TabsContent value="data" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Download className="h-5 w-5" />
                  Data Management
                </CardTitle>
                <CardDescription>
                  Export, import, and manage your data
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-1">
                  <Label htmlFor="data_retention_days">
                    Data Retention (days)
                  </Label>
                  <Input
                    id="data_retention_days"
                    type="number"
                    min="30"
                    max="3650"
                    value={formData.data_retention_days}
                    onChange={(e) =>
                      handleChange(
                        "data_retention_days",
                        parseInt(e.target.value) || 365,
                      )
                    }
                  />
                  <p className="text-xs text-muted-foreground">
                    How long to keep quiz history and progress data
                  </p>
                </div>
                <div className="pt-4 border-t border-border">
                  <Label>Auto Sync</Label>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Auto Sync</p>
                      <p className="text-sm text-muted-foreground">
                        Automatically sync data across devices
                      </p>
                    </div>
                    <Switch
                      checked={formData.auto_sync}
                      onCheckedChange={(checked) =>
                        handleChange("auto_sync", checked)
                      }
                    />
                  </div>
                </div>
                <div className="pt-4 border-t border-border flex gap-3">
                  <Button type="button" variant="outline" asChild>
                    <a href="/api/v1/data/export">
                      <Download className="h-4 w-4 mr-2" /> Export Data
                    </a>
                  </Button>
                  <Button type="button" variant="outline">
                    <Upload className="h-4 w-4 mr-2" /> Import Data
                  </Button>
                </div>
                <div className="pt-4 border-t border-border">
                  <Button type="button" variant="destructive" className="gap-2">
                    <Trash2 className="h-4 w-4" /> Clear All Data
                  </Button>
                  <p className="text-sm text-muted-foreground mt-2">
                    This will permanently delete all your quiz history,
                    progress, and settings.
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Account */}
          <TabsContent value="account" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  Account Security
                </CardTitle>
                <CardDescription>
                  Manage your password and security settings
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 rounded-lg border border-border">
                    <div>
                      <p className="font-medium">Two-Factor Authentication</p>
                      <p className="text-sm text-muted-foreground">
                        Add an extra layer of security to your account
                      </p>
                    </div>
                    <Button variant="outline" size="sm">
                      Enable 2FA
                    </Button>
                  </div>
                  <div className="flex items-center justify-between p-4 rounded-lg border border-border">
                    <div>
                      <p className="font-medium">Change Password</p>
                      <p className="text-sm text-muted-foreground">
                        Update your account password
                      </p>
                    </div>
                    <Button variant="outline" size="sm" asChild>
                      <a href="/settings/password">Change Password</a>
                    </Button>
                  </div>
                  <div className="flex items-center justify-between p-4 rounded-lg border border-border">
                    <div>
                      <p className="font-medium">Connected Accounts</p>
                      <p className="text-sm text-muted-foreground">
                        Manage OAuth connections
                      </p>
                    </div>
                    <Button variant="outline" size="sm">
                      Manage
                    </Button>
                  </div>
                </div>
                <div className="pt-4 border-t border-border">
                  <h4 className="font-medium mb-4">Danger Zone</h4>
                  <div className="flex items-center justify-between p-4 rounded-lg border border-destructive/50 bg-destructive/5">
                    <div>
                      <p className="font-medium text-destructive">
                        Delete Account
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Permanently delete your account and all data
                      </p>
                    </div>
                    <Button variant="destructive" size="sm">
                      Delete Account
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </form>
      </Tabs>
    </div>
  );
}
