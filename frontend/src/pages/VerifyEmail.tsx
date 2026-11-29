import { Link, useSearchParams } from "react-router-dom";
import { useMutation, useQuery } from "@tanstack/react-query";
import { api, handleApiError } from "@/lib/api";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { toast } from "@/hooks/useToast";
import {
  Mail,
  CheckCircle,
  Loader2,
  AlertCircle,
  RotateCcw,
  Brain,
  ArrowLeft,
} from "lucide-react";
import { useState, useEffect } from "react";

export function VerifyEmail() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");
  const [step, setStep] = useState<"verify" | "success" | "error">("verify");
  const [errorMessage, setErrorMessage] = useState("");
  const [resendEmail, setResendEmail] = useState("");

  // Auto-verify if token is present
  const {
    data: verifyData,
    isLoading: verifyLoading,
    isError: verifyError,
  } = useQuery({
    queryKey: ["auth", "verify-email", token],
    queryFn: async () => {
      const response = await api.get(`/auth/verify-email?token=${token}`);
      return response.data;
    },
    enabled: !!token && step === "verify",
    retry: false,
  });

  useEffect(() => {
    if (verifyData && !verifyLoading) {
      setStep("success");
      toast({
        title: "Email Verified",
        description: "Your email has been successfully verified",
        variant: "success",
      });
    }
    if (verifyError && !verifyLoading) {
      setStep("error");
      setErrorMessage("This verification link is invalid or has expired.");
    }
  }, [verifyData, verifyError, verifyLoading]);

  const resendMutation = useMutation({
    mutationFn: async (email: string) => {
      const response = await api.post("/auth/resend-verification", { email });
      return response.data;
    },
    onSuccess: () => {
      toast({
        title: "Email Sent",
        description: "A new verification link has been sent",
        variant: "success",
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: handleApiError(error),
        variant: "danger",
      });
    },
  });

  const handleResend = (e: React.FormEvent) => {
    e.preventDefault();
    if (resendEmail) {
      resendMutation.mutate(resendEmail);
    }
  };

  if (verifyLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-background">
        <div className="w-full max-w-md text-center">
          <Card>
            <CardContent className="p-6">
              <div className="flex justify-center mb-4">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
              <h2 className="text-xl font-semibold mb-2">Verifying...</h2>
              <p className="text-muted-foreground">
                Please wait while we verify your email
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-background">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <Link
            to="/"
            className="flex items-center gap-2 text-2xl font-bold text-primary"
          >
            <Brain className="h-8 w-8" />
            ReCapitulate
          </Link>
        </div>

        <Card>
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">
              {step === "verify"
                ? "Verifying Email"
                : step === "success"
                  ? "Email Verified!"
                  : "Verification Failed"}
            </CardTitle>
            <CardDescription>
              {step === "verify"
                ? "Please wait while we verify your email address"
                : step === "success"
                  ? "Your email has been successfully verified. You can now access all features."
                  : "This verification link is invalid or has expired."}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {step === "success" && (
              <div className="space-y-4">
                <div className="flex items-center justify-center gap-3 p-4 rounded-lg bg-success/10">
                  <CheckCircle className="h-8 w-8 text-success" />
                  <div className="text-left">
                    <p className="font-medium">Email verified successfully!</p>
                    <p className="text-sm text-muted-foreground">
                      You now have full access to your account
                    </p>
                  </div>
                </div>
                <Button className="w-full" asChild>
                  <Link to="/login">
                    <Mail className="h-4 w-4 mr-2" />
                    Go to Login
                  </Link>
                </Button>
              </div>
            )}

            {step === "error" && (
              <div className="space-y-4">
                <div className="flex items-center justify-center gap-3 p-4 rounded-lg bg-destructive/10">
                  <AlertCircle className="h-8 w-8 text-destructive" />
                  <div className="text-left">
                    <p className="font-medium">Verification failed</p>
                    <p className="text-sm text-muted-foreground">
                      {errorMessage}
                    </p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground text-center">
                  Request a new verification link
                </p>
                <form onSubmit={handleResend} className="space-y-3">
                  <div className="space-y-1">
                    <label className="block text-sm font-medium">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={resendEmail}
                      onChange={(e) => setResendEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-4 py-2 rounded-lg border border-input bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      required
                    />
                  </div>
                  <Button
                    type="submit"
                    className="w-full"
                    disabled={resendMutation.isPending}
                  >
                    {resendMutation.isPending ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin mr-2" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <RotateCcw className="h-4 w-4 mr-2" />
                        Resend Verification Email
                      </>
                    )}
                  </Button>
                </form>
                <Button variant="outline" className="w-full" asChild>
                  <Link to="/login">
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Back to Login
                  </Link>
                </Button>
              </div>
            )}

            {step === "verify" && !token && (
              <div className="space-y-4">
                <div className="flex items-center justify-center gap-3 p-4 rounded-lg bg-warning/10">
                  <AlertCircle className="h-8 w-8 text-warning" />
                  <div className="text-left">
                    <p className="font-medium">No verification token</p>
                    <p className="text-sm text-muted-foreground">
                      Please use the link sent to your email
                    </p>
                  </div>
                </div>
                <form onSubmit={handleResend} className="space-y-3">
                  <div className="space-y-1">
                    <label className="block text-sm font-medium">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={resendEmail}
                      onChange={(e) => setResendEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-4 py-2 rounded-lg border border-input bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      required
                    />
                  </div>
                  <Button
                    type="submit"
                    className="w-full"
                    disabled={resendMutation.isPending}
                  >
                    {resendMutation.isPending ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin mr-2" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <RotateCcw className="h-4 w-4 mr-2" />
                        Resend Verification Email
                      </>
                    )}
                  </Button>
                </form>
                <Button variant="outline" className="w-full" asChild>
                  <Link to="/login">
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Back to Login
                  </Link>
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        <p className="text-center text-sm text-muted-foreground mt-6">
          Don\'t have an account?{" "}
          <Link
            to="/register"
            className="text-primary hover:underline font-medium"
          >
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}
