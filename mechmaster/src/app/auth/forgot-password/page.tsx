"use client";

import { useState } from "react";
import { Card, CardContent, Button } from "@heroui/react";
import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";
import { auth } from "@/lib/firebase/config";
import { sendPasswordResetEmail } from "firebase/auth";
import { Mail, CheckCircle2, ShieldAlert, Cpu } from "lucide-react";

export default function ForgotPasswordPage() {
  const { isFirebaseConfigured } = useAuth();
  
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setError("Please enter your email address.");
      return;
    }

    try {
      setError(null);
      setLoading(true);
      if (isFirebaseConfigured) {
        await sendPasswordResetEmail(auth, email);
      } else {
        // Mock success for development
        console.log("Mock password reset sent to:", email);
        await new Promise((resolve) => setTimeout(resolve, 800));
      }
      setSuccess(true);
    } catch (err: any) {
      setError(err.message || "Failed to send password reset email.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[75vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-grid-pattern relative">
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background pointer-events-none" />

      <div className="w-full max-w-md z-10 space-y-6">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-accent/10 border border-accent/30 text-accent">
            <Cpu size={26} />
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-foreground font-mono">
            RESET PASSWORD
          </h2>
          <p className="text-sm text-default-500">
            We will send you a secure link to reset your account password.
          </p>
        </div>

        <Card className="border border-divider bg-background shadow-md">
          <CardContent className="p-6 sm:p-8 space-y-5">
            {success ? (
              <div className="space-y-4 text-center py-4">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-success/15 border border-success/30 text-success mx-auto">
                  <CheckCircle2 size={24} />
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-foreground">Email Sent Successfully</h3>
                  <p className="text-xs text-default-500 max-w-xs mx-auto leading-relaxed">
                    Check your inbox at <span className="text-foreground font-semibold">{email}</span> for instructions to reset your password.
                  </p>
                </div>
                <div className="pt-2">
                  <Link href="/auth/login" className="w-full inline-block">
                    <Button variant="primary" className="w-full font-mono font-bold text-sm bg-accent text-white hover:bg-accent/90">
                      BACK TO LOGIN
                    </Button>
                  </Link>
                </div>
              </div>
            ) : (
              <>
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

                  <Button
                    type="submit"
                    variant="primary"
                    className="w-full font-bold font-mono text-sm bg-accent text-white hover:bg-accent/90 mt-2"
                    isDisabled={loading}
                  >
                    {loading ? "SENDING LINK..." : "SEND PASSWORD RESET LINK"}
                  </Button>
                </form>
              </>
            )}
          </CardContent>
        </Card>

        <p className="text-center text-xs text-default-400">
          Remembered your password?{" "}
          <Link
            href="/auth/login"
            className="font-semibold text-accent hover:underline transition-all"
          >
            Log in here
          </Link>
        </p>
      </div>
    </div>
  );
}
