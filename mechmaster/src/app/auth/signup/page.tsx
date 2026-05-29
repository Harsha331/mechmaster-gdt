"use client";

import { useState } from "react";
import { Card, CardContent, Button } from "@heroui/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { Mail, Lock, User, Briefcase, Award, ShieldAlert, Cpu } from "lucide-react";

const professions = [
  "Design Engineer",
  "Mechanical Engineer",
  "Manufacturing Engineer",
  "CNC Programmer / Engineer",
  "Quality / Inspection Engineer",
  "Student / Apprentice",
  "Other Engineering Professional"
];

const experienceLevels = [
  { value: "beginner", label: "Beginner (New to GD&T / Drawing Reading)" },
  { value: "intermediate", label: "Intermediate (Understands basic symbols)" },
  { value: "advanced", label: "Advanced (Applies GD&T on production drawings)" }
];

export default function SignupPage() {
  const router = useRouter();
  const { signupWithEmail } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [profession, setProfession] = useState(professions[0]);
  const [experienceLevel, setExperienceLevel] = useState<"beginner" | "intermediate" | "advanced">("beginner");
  
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !password || !confirmPassword) {
      setError("Please fill in all fields.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }

    try {
      setError(null);
      setLoading(true);
      await signupWithEmail(email, password, name, profession, experienceLevel);
      router.push("/dashboard");
    } catch (err: any) {
      setError(err.message || "Failed to create an account.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-grid-pattern relative">
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background pointer-events-none" />

      <div className="w-full max-w-lg z-10 space-y-6">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-accent/10 border border-accent/30 text-accent">
            <Cpu size={26} />
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-foreground font-mono">
            CREATE AN ACCOUNT
          </h2>
          <p className="text-sm text-default-500">
            Join MechMaster to save bookmarks, complete lessons, and track scores.
          </p>
        </div>

        <Card className="border border-divider bg-background shadow-md">
          <CardContent className="p-6 sm:p-8 space-y-5">
            {error && (
              <div className="p-4 rounded-xl border border-danger/30 bg-danger/5 flex gap-3 text-xs text-danger items-start">
                <ShieldAlert size={16} className="shrink-0 mt-0.5" />
                <p className="leading-relaxed">{error}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-mono font-bold text-foreground/80 flex items-center gap-1.5">
                  <User size={14} className="text-default-400" />
                  FULL NAME
                </label>
                <div className="relative flex items-center">
                  <input
                    type="text"
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full h-10 px-3 text-sm bg-default-100 hover:bg-default-200 focus:bg-background border-none rounded-xl text-foreground font-mono focus:ring-2 focus:ring-accent outline-none transition-all"
                  />
                </div>
              </div>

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

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-mono font-bold text-foreground/80 flex items-center gap-1.5">
                    <Lock size={14} className="text-default-400" />
                    PASSWORD
                  </label>
                  <div className="relative flex items-center">
                    <input
                      type="password"
                      placeholder="At least 6 characters"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full h-10 px-3 text-sm bg-default-100 hover:bg-default-200 focus:bg-background border-none rounded-xl text-foreground font-mono focus:ring-2 focus:ring-accent outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-mono font-bold text-foreground/80 flex items-center gap-1.5">
                    <Lock size={14} className="text-default-400" />
                    CONFIRM PASSWORD
                  </label>
                  <div className="relative flex items-center">
                    <input
                      type="password"
                      placeholder="Repeat password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="w-full h-10 px-3 text-sm bg-default-100 hover:bg-default-200 focus:bg-background border-none rounded-xl text-foreground font-mono focus:ring-2 focus:ring-accent outline-none transition-all"
                    />
                  </div>
                </div>
              </div>

              {/* Profession Dropdown */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-mono font-bold text-foreground/80 flex items-center gap-1.5">
                  <Briefcase size={14} className="text-default-400" />
                  PROFESSION
                </label>
                <select
                  value={profession}
                  onChange={(e) => setProfession(e.target.value)}
                  className="w-full h-10 px-3 py-1.5 text-sm bg-default-100 hover:bg-default-200 border-none rounded-xl text-foreground font-mono focus:ring-2 focus:ring-accent outline-none cursor-pointer transition-colors"
                >
                  {professions.map((prof) => (
                    <option key={prof} value={prof} className="bg-background text-foreground">
                      {prof}
                    </option>
                  ))}
                </select>
              </div>

              {/* Experience Level Dropdown */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-mono font-bold text-foreground/80 flex items-center gap-1.5">
                  <Award size={14} className="text-default-400" />
                  GD&T EXPERIENCE LEVEL
                </label>
                <select
                  value={experienceLevel}
                  onChange={(e) => setExperienceLevel(e.target.value as any)}
                  className="w-full h-10 px-3 py-1.5 text-sm bg-default-100 hover:bg-default-200 border-none rounded-xl text-foreground font-mono focus:ring-2 focus:ring-accent outline-none cursor-pointer transition-colors"
                >
                  {experienceLevels.map((lvl) => (
                    <option key={lvl.value} value={lvl.value} className="bg-background text-foreground">
                      {lvl.label}
                    </option>
                  ))}
                </select>
              </div>

              <Button
                type="submit"
                variant="primary"
                className="w-full font-bold font-mono text-sm bg-accent text-white hover:bg-accent/90 mt-2"
                isDisabled={loading}
              >
                {loading ? "CREATING PROFILE..." : "SIGN UP"}
              </Button>
            </form>
          </CardContent>
        </Card>

        <p className="text-center text-xs text-default-400">
          Already have an account?{" "}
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
