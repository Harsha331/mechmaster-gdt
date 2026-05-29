"use client";

import { useAuth } from "@/contexts/AuthContext";
import { Card, CardContent, Button, Chip } from "@heroui/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  ShieldAlert,
  Users,
  BookOpen,
  HelpCircle,
  TrendingUp,
  ArrowLeft,
  Settings,
  Mail,
  UserCheck,
  Award
} from "lucide-react";

// Mock stats for demo purposes
const mockAdminStats = {
  totalUsers: 1420,
  activeToday: 184,
  completionRate: "42%",
  certificatesIssued: 98,
};

const mockTopUsers = [
  { name: "John Doe", email: "j.doe@automationsystems.com", profession: "Design Engineer", progress: "88%", level: "intermediate", role: "user" },
  { name: "Sarah Connor", email: "s.connor@cyberdyne.co", profession: "Quality Inspector", progress: "94%", level: "advanced", role: "user" },
  { name: "Marcus Wright", email: "m.wright@projectskynet.org", profession: "CNC Machinist", progress: "100%", level: "advanced", role: "admin" },
  { name: "Elena Rostova", email: "e.rostova@spaceresearch.ru", profession: "Student / Apprentice", progress: "25%", level: "beginner", role: "user" }
];

export default function AdminDashboardPage() {
  const { user, profile, loading } = useAuth();
  const router = useRouter();
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    if (!loading) {
      if (!user) {
        router.push("/auth/login");
      } else if (profile && profile.role === "admin") {
        setIsAdmin(true);
      }
    }
  }, [user, profile, loading, router]);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="font-mono text-sm text-default-500 animate-pulse">
          VALIDATING SECURITY CREDENTIALS...
        </div>
      </div>
    );
  }

  // Access Denied Screen
  if (user && profile && profile.role !== "admin") {
    return (
      <div className="content-wrapper py-20 flex flex-col items-center justify-center text-center max-w-md mx-auto space-y-6">
        <div className="w-16 h-16 rounded-full bg-danger/15 border border-danger/30 text-danger flex items-center justify-center">
          <ShieldAlert size={36} />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-foreground">Access Denied</h2>
          <p className="text-sm text-default-500 leading-relaxed">
            Your account does not have administrator privileges. Please contact the network manager to request access, or return to your engineering workspace.
          </p>
        </div>
        <Link href="/dashboard">
          <Button variant="outline" className="font-bold font-mono text-sm border-divider hover:bg-default-50 inline-flex items-center gap-1">
            <ArrowLeft size={14} />
            BACK TO WORKSPACE
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="content-wrapper py-10 space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-divider pb-6">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight text-foreground flex items-center gap-2">
            <Settings className="text-accent" size={28} />
            Platform Control Panel
          </h1>
          <p className="text-default-500 text-sm">
            Manage users, view system performance, and customize learning pathways.
          </p>
        </div>
        <Link href="/dashboard">
          <Button variant="outline" className="font-mono text-xs font-bold border-divider inline-flex items-center gap-1">
            <ArrowLeft size={14} />
            USER WORKSPACE
          </Button>
        </Link>
      </div>

      {/* Analytics Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="border border-divider bg-background shadow-sm">
          <CardContent className="p-5 space-y-2">
            <div className="flex justify-between items-center text-default-400">
              <span className="text-xs font-mono font-bold uppercase">Total Accounts</span>
              <Users size={16} />
            </div>
            <div className="text-3xl font-mono font-bold text-foreground">
              {mockAdminStats.totalUsers}
            </div>
            <div className="text-[10px] text-success font-mono font-bold flex items-center gap-0.5">
              <TrendingUp size={12} />
              +12% THIS MONTH
            </div>
          </CardContent>
        </Card>

        <Card className="border border-divider bg-background shadow-sm">
          <CardContent className="p-5 space-y-2">
            <div className="flex justify-between items-center text-default-400">
              <span className="text-xs font-mono font-bold uppercase">Active Today</span>
              <UserCheck size={16} />
            </div>
            <div className="text-3xl font-mono font-bold text-foreground">
              {mockAdminStats.activeToday}
            </div>
            <div className="text-[10px] text-default-400 font-mono">
              USERS ACTIVE IN LAST 24H
            </div>
          </CardContent>
        </Card>

        <Card className="border border-divider bg-background shadow-sm">
          <CardContent className="p-5 space-y-2">
            <div className="flex justify-between items-center text-default-400">
              <span className="text-xs font-mono font-bold uppercase">Avg Progress</span>
              <BookOpen size={16} />
            </div>
            <div className="text-3xl font-mono font-bold text-foreground">
              {mockAdminStats.completionRate}
            </div>
            <div className="text-[10px] text-default-400 font-mono">
              CURRICULUM COMPLETION
            </div>
          </CardContent>
        </Card>

        <Card className="border border-divider bg-background shadow-sm">
          <CardContent className="p-5 space-y-2">
            <div className="flex justify-between items-center text-default-400">
              <span className="text-xs font-mono font-bold uppercase">Certificates</span>
              <Award size={16} />
            </div>
            <div className="text-3xl font-mono font-bold text-foreground">
              {mockAdminStats.certificatesIssued}
            </div>
            <div className="text-[10px] text-success font-mono font-bold">
              PASSED FINAL STANDARDS EXAM
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Users Table List */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
          <Users className="text-accent" size={20} />
          Registered Users Directory
        </h2>

        <div className="border border-divider rounded-xl overflow-hidden bg-default-50/20 max-w-5xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-divider bg-default-100/50 font-mono text-xs text-default-500">
                  <th className="p-4 font-bold">USER</th>
                  <th className="p-4 font-bold">EMAIL</th>
                  <th className="p-4 font-bold">PROFESSION</th>
                  <th className="p-4 font-bold">LEVEL</th>
                  <th className="p-4 font-bold">PROGRESS</th>
                  <th className="p-4 font-bold">ROLE</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-divider/50 bg-background">
                {mockTopUsers.map((u, idx) => (
                  <tr key={idx} className="hover:bg-default-50/50 transition-colors">
                    <td className="p-4 font-bold text-foreground">{u.name}</td>
                    <td className="p-4 text-xs font-mono text-default-500">{u.email}</td>
                    <td className="p-4 text-xs text-default-600 dark:text-default-300">{u.profession}</td>
                    <td className="p-4 font-mono text-xs uppercase text-accent font-semibold">{u.level}</td>
                    <td className="p-4 font-mono text-xs text-foreground font-bold">{u.progress}</td>
                    <td className="p-4">
                      <Chip
                        variant="soft"
                        size="sm"
                        className={`font-mono font-bold uppercase text-[9px] ${
                          u.role === "admin" ? "bg-accent/15 text-accent border border-accent/25" : "bg-default-100 text-default-500"
                        }`}
                      >
                        {u.role}
                      </Chip>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
