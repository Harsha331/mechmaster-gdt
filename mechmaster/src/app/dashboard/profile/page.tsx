"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, Button } from "@heroui/react";
import { useAuth, UserProfile } from "@/contexts/AuthContext";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, User, Briefcase, Award, CheckCircle2, ShieldAlert, Cpu } from "lucide-react";
import { doc, updateDoc } from "firebase/firestore";
import { db } from "@/lib/firebase/config";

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

export default function ProfilePage() {
  const { user, profile, loading, isFirebaseConfigured, signupWithEmail } = useAuth();
  const router = useRouter();

  const [name, setName] = useState("");
  const [profession, setProfession] = useState(professions[0]);
  const [experienceLevel, setExperienceLevel] = useState<"beginner" | "intermediate" | "advanced">("beginner");
  
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Initialize fields once profile is loaded
  useEffect(() => {
    if (profile) {
      setName(profile.name);
      setProfession(profile.profession);
      setExperienceLevel(profile.experienceLevel);
    }
  }, [profile]);

  // Redirect if not logged in
  useEffect(() => {
    if (!loading && !user) {
      router.push("/auth/login");
    }
  }, [user, loading, router]);

  if (loading || !user) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="font-mono text-sm text-default-500 animate-pulse">
          LOADING PROFILE...
        </div>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) {
      setError("Name cannot be empty.");
      return;
    }

    try {
      setError(null);
      setSuccess(false);
      setSubmitting(true);

      const updatedProfile = {
        ...profile!,
        name,
        profession,
        experienceLevel
      };

      if (isFirebaseConfigured) {
        const userDocRef = doc(db, "users", user.uid);
        await updateDoc(userDocRef, {
          name,
          profession,
          experienceLevel
        });
        // Note: The onAuthStateChanged or local profile state should auto-update.
        // But since we are modifying state in context, we sync or reload.
        // In our AuthContext we setProfile on successful Firestore update triggers
        // or we can reload the window to force context refresh.
      } else {
        localStorage.setItem("mechmaster_mock_profile", JSON.stringify(updatedProfile));
      }
      
      setSuccess(true);
      // Reload profile sync by re-querying or simple reload
      setTimeout(() => {
        window.location.reload();
      }, 1000);
    } catch (err: any) {
      setError(err.message || "Failed to update profile.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="content-wrapper py-10 space-y-8 animate-fade-in max-w-2xl">
      {/* Header */}
      <div className="space-y-4">
        <Link
          href="/dashboard"
          className="inline-flex items-center text-sm text-default-500 hover:text-accent transition-colors gap-1.5 font-medium w-fit"
        >
          <ArrowLeft size={16} />
          Back to Dashboard
        </Link>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          Profile Settings
        </h1>
        <p className="text-default-500 text-sm">
          Update your professional engineering credentials and settings.
        </p>
      </div>

      <Card className="border border-divider bg-background shadow-md">
        <CardContent className="p-6 sm:p-8 space-y-6">
          {success && (
            <div className="p-4 rounded-xl border border-success/30 bg-success/5 flex gap-3 text-xs text-success items-center">
              <CheckCircle2 size={16} className="shrink-0" />
              <p>Profile updated successfully! Refreshing details...</p>
            </div>
          )}

          {error && (
            <div className="p-4 rounded-xl border border-danger/30 bg-danger/5 flex gap-3 text-xs text-danger items-start">
              <ShieldAlert size={16} className="shrink-0 mt-0.5" />
              <p>{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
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
              <label className="text-xs font-mono font-bold text-foreground/50 flex items-center gap-1.5">
                EMAIL ADDRESS (LOCKED)
              </label>
              <div className="relative flex items-center">
                <input
                  type="email"
                  value={profile?.email || ""}
                  disabled
                  className="w-full h-10 px-3 text-sm bg-default-100/50 border-none rounded-xl text-foreground/50 font-mono outline-none opacity-70"
                />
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
              isDisabled={submitting}
            >
              {submitting ? "SAVING CHANGES..." : "SAVE PROFILE SETTINGS"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
