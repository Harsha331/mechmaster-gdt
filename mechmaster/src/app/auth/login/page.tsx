"use client";

import { useState } from "react";
import { Card, CardContent, Button } from "@heroui/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { Mail, Lock, ShieldAlert, Cpu } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const { loginWithEmail, loginWithGoogle } = useAuth();
  
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Please fill in all fields.");
      return;
    }

    try {
      setError(null);
      setLoading(true);
      await loginWithEmail(email, password);
      router.push("/dashboard");
    } catch (err: any) {
      setError(err.message || "Failed to log in. Please check your credentials.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      setError(null);
      setLoading(true);
      await loginWithGoogle();
      router.push("/dashboard");
    } catch (err: any) {
      setError(err.message || "Failed to authenticate with Google.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-grid-pattern relative">
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background pointer-events-none" />
      
      <div className="w-full max-w-md z-10 space-y-6">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-accent/10 border border-accent/30 text-accent">
            <Cpu size={26} />
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-foreground font-mono">
            LOG IN TO MECHMASTER
          </h2>
          <p className="text-sm text-default-500">
            Access your engineering dashboard and track your learning progress.
          </p>
        </div>

        <Card className="border border-divider bg-background shadow-md">
          <CardContent className="p-6 sm:p-8 space-y-6">
            {error && (
              <div className="p-4 rounded-xl border border-danger/30 bg-danger/5 flex gap-3 text-xs text-danger items-start">
                <ShieldAlert size={16} className="shrink-0 mt-0.5" />
                <p className="leading-relaxed">{error}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-mono font-bold text-foreground/80 flex items-center gap-1.5">
                  <Mail size={14} className="text-default-400" />
                  EMAIL ADDRESS
                </label>
                <div className="relative flex items-center">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full h-10 px-3 text-sm bg-default-100 hover:bg-default-200 focus:bg-background border-none rounded-xl text-foreground font-mono focus:ring-2 focus:ring-accent outline-none transition-all"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-mono font-bold text-foreground/80 flex items-center gap-1.5">
                    <Lock size={14} className="text-default-400" />
                    PASSWORD
                  </label>
                  <div className="relative flex items-center">
                    <input
                      type="password"
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full h-10 px-3 text-sm bg-default-100 hover:bg-default-200 focus:bg-background border-none rounded-xl text-foreground font-mono focus:ring-2 focus:ring-accent outline-none transition-all"
                    />
                  </div>
                </div>
                <div className="flex justify-end">
                  <Link
                    href="/auth/forgot-password"
                    className="text-xs text-default-400 hover:text-accent font-medium transition-colors"
                  >
                    Forgot password?
                  </Link>
                </div>
              </div>

              <Button
                type="submit"
                variant="primary"
                className="w-full font-bold font-mono text-sm bg-accent text-white hover:bg-accent/90"
                isDisabled={loading}
              >
                {loading ? "AUTHENTICATING..." : "LOG IN"}
              </Button>
            </form>

            <div className="relative flex py-2 items-center">
              <div className="flex-grow border-t border-divider"></div>
              <span className="flex-shrink mx-4 text-xs font-mono text-default-400 uppercase">OR CONTINUE WITH</span>
              <div className="flex-grow border-t border-divider"></div>
            </div>

            <Button
              variant="outline"
              className="w-full font-mono text-sm border-divider hover:bg-default-50 flex items-center justify-center gap-2"
              onPress={handleGoogleSignIn}
              isDisabled={loading}
            >
              <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              GOOGLE ACCOUNT
            </Button>
          </CardContent>
        </Card>

        <p className="text-center text-xs text-default-400">
          Don't have an account?{" "}
          <Link
            href="/auth/signup"
            className="font-semibold text-accent hover:underline transition-all"
          >
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}
