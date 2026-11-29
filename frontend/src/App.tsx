import { Suspense, lazy } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "@/components/ui/Toaster";
import { useAuthStore } from "@/stores/authStore";
import { useEffect } from "react";
import { api } from "@/lib/api";

const Login = lazy(() =>
  import("@/pages/Login").then((m) => ({ default: m.Login })),
);
const Register = lazy(() =>
  import("@/pages/Register").then((m) => ({ default: m.Register })),
);
const Dashboard = lazy(() =>
  import("@/pages/Dashboard").then((m) => ({ default: m.Dashboard })),
);
const Exams = lazy(() =>
  import("@/pages/Exams").then((m) => ({ default: m.Exams })),
);
const ExamDetail = lazy(() =>
  import("@/pages/ExamDetail").then((m) => ({ default: m.ExamDetail })),
);
const Quiz = lazy(() =>
  import("@/pages/Quiz").then((m) => ({ default: m.Quiz })),
);
const QuizResult = lazy(() =>
  import("@/pages/QuizResult").then((m) => ({ default: m.QuizResult })),
);
const Progress = lazy(() =>
  import("@/pages/Progress").then((m) => ({ default: m.Progress })),
);
const SRSReview = lazy(() =>
  import("@/pages/SRSReview").then((m) => ({ default: m.SRSReview })),
);
const Bookmarks = lazy(() =>
  import("@/pages/Bookmarks").then((m) => ({ default: m.BookmarksPage })),
);
const Notes = lazy(() =>
  import("@/pages/Notes").then((m) => ({ default: m.NotesPage })),
);
const Achievements = lazy(() =>
  import("@/pages/Achievements").then((m) => ({ default: m.AchievementsPage })),
);
const Settings = lazy(() =>
  import("@/pages/Settings").then((m) => ({ default: m.SettingsPage })),
);
const Profile = lazy(() =>
  import("@/pages/Profile").then((m) => ({ default: m.ProfilePage })),
);
const ForgotPassword = lazy(() =>
  import("@/pages/ForgotPassword").then((m) => ({ default: m.ForgotPassword })),
);
const ResetPassword = lazy(() =>
  import("@/pages/ResetPassword").then((m) => ({ default: m.ResetPassword })),
);
const VerifyEmail = lazy(() =>
  import("@/pages/VerifyEmail").then((m) => ({ default: m.VerifyEmail })),
);

const Layout = lazy(() =>
  import("@/components/Layout").then((m) => ({ default: m.Layout })),
);

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const isLoading = useAuthStore((s) => s.isLoading);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
      </div>
    );
  }

  return isAuthenticated ? <>{children}</> : <Navigate to="/login" replace />;
}

function PublicRoute({ children }: { children: React.ReactNode }) {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const isLoading = useAuthStore((s) => s.isLoading);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
      </div>
    );
  }

  return !isAuthenticated ? (
    <>{children}</>
  ) : (
    <Navigate to="/dashboard" replace />
  );
}

function AppRoutes() {
  const setLoading = useAuthStore((s) => s.setLoading);

  useEffect(() => {
    const initAuth = async () => {
      const token = localStorage.getItem("access_token");
      if (token) {
        try {
          const response = await api.get("/auth/me");
          const { user, tokens } = response.data.data;
          useAuthStore.getState().setAuth(user, tokens);
        } catch {
          localStorage.removeItem("access_token");
          localStorage.removeItem("refresh_token");
          localStorage.removeItem("user");
        }
      }
      setLoading(false);
    };
    initAuth();
  }, [setLoading]);

  return (
    <Routes>
      <Route
        path="/login"
        element={
          <PublicRoute>
            <Login />
          </PublicRoute>
        }
      />
      <Route
        path="/register"
        element={
          <PublicRoute>
            <Register />
          </PublicRoute>
        }
      />
      <Route
        path="/forgot-password"
        element={
          <PublicRoute>
            <ForgotPassword />
          </PublicRoute>
        }
      />
      <Route
        path="/reset-password"
        element={
          <PublicRoute>
            <ResetPassword />
          </PublicRoute>
        }
      />
      <Route
        path="/verify-email"
        element={
          <PublicRoute>
            <VerifyEmail />
          </PublicRoute>
        }
      />

      <Route
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/exams" element={<Exams />} />
        <Route path="/exams/:examId" element={<ExamDetail />} />
        <Route path="/quiz/:sessionId" element={<Quiz />} />
        <Route path="/quiz/:sessionId/result" element={<QuizResult />} />
        <Route path="/progress" element={<Progress />} />
        <Route path="/srs" element={<SRSReview />} />
        <Route path="/bookmarks" element={<Bookmarks />} />
        <Route path="/notes" element={<Notes />} />
        <Route path="/achievements" element={<Achievements />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/profile" element={<Profile />} />
      </Route>

      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-background">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
        </div>
      }
    >
      <AppRoutes />
      <Toaster />
    </Suspense>
  );
}
