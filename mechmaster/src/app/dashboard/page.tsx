"use client";

import { useAuth } from "@/contexts/AuthContext";
import { Card, CardContent, Button } from "@heroui/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import {
  User as UserIcon,
  BookOpen,
  Bookmark,
  Award,
  LogOut,
  Wrench,
  Calculator,
  Compass,
  FileText,
  Trash2,
  Calendar
} from "lucide-react";

export default function DashboardPage() {
  const { user, profile, loading, logout, toggleBookmark } = useAuth();
  const router = useRouter();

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
          LOADING SECURE DASHBOARD...
        </div>
      </div>
    );
  }

  // Calculate statistics
  const completedCount = profile?.completedTopics?.length || 0;
  const bookmarksCount = profile?.bookmarks?.length || 0;
  
  // Total topics approximation for progress calculations (GD&T fundamentals: 6, symbols: 14, tools: 12, drawing: 2, cad: 2 = ~36 total)
  const totalAppTopics = 36;
  const progressPercentage = Math.round(Math.min((completedCount / totalAppTopics) * 100, 100));

  const handleLogout = async () => {
    await logout();
    router.push("/auth/login");
  };

  return (
    <div className="content-wrapper py-10 space-y-8 animate-fade-in">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-divider pb-6">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent">
              <UserIcon size={20} />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                Welcome back, {profile?.name || "Engineer"}
              </h1>
              <p className="text-xs font-mono text-default-400 uppercase tracking-wider">
                {profile?.profession} • {profile?.experienceLevel} level
              </p>
            </div>
          </div>
        </div>

        <Button
          variant="outline"
          onPress={handleLogout}
          className="w-fit font-mono text-xs font-bold border-divider text-danger hover:bg-danger/5 hover:border-danger/30 hover:text-danger-500 inline-flex items-center gap-1.5"
        >
          <LogOut size={14} />
          LOG OUT SESSION
        </Button>
      </div>

      {/* Progress & Quick Stats */}
      <div className="grid md:grid-cols-3 gap-6">
        {/* Progress Card */}
        <Card className="border border-divider bg-background md:col-span-2 shadow-sm">
          <CardContent className="p-6 space-y-4">
            <h3 className="text-sm font-mono font-bold text-default-500 uppercase tracking-wider">
              Overall Syllabus Progress
            </h3>
            <div className="space-y-2">
              <div className="flex justify-between items-end font-mono text-sm">
                <span className="text-foreground font-bold">{progressPercentage}% Complete</span>
                <span className="text-default-400 text-xs">
                  {completedCount} / {totalAppTopics} Topics Finished
                </span>
              </div>
              <div className="w-full h-3 bg-default-100 rounded-full overflow-hidden border border-divider/50">
                <div
                  className="h-full bg-accent transition-all duration-500 rounded-full"
                  style={{ width: `${progressPercentage}%` }}
                />
              </div>
            </div>
            <p className="text-xs text-default-400 leading-relaxed">
              Complete more dynamic readings, symbol guides, and tool tutorials to level up your engineering score.
            </p>
          </CardContent>
        </Card>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4">
          <Card className="border border-divider bg-default-50/50 text-center flex flex-col justify-center items-center p-4">
            <CardContent className="p-0 flex flex-col items-center gap-2">
              <BookOpen size={20} className="text-accent" />
              <div className="text-2xl font-bold font-mono text-foreground">{completedCount}</div>
              <div className="text-[10px] font-mono uppercase text-default-400">Completed</div>
            </CardContent>
          </Card>

          <Card className="border border-divider bg-default-50/50 text-center flex flex-col justify-center items-center p-4">
            <CardContent className="p-0 flex flex-col items-center gap-2">
              <Bookmark size={20} className="text-accent" />
              <div className="text-2xl font-bold font-mono text-foreground">{bookmarksCount}</div>
              <div className="text-[10px] font-mono uppercase text-default-400">Bookmarks</div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Main Grid: Bookmarks and Quick Actions */}
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Bookmarked Topics */}
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
            <Bookmark className="text-accent" size={20} />
            Bookmarked References
          </h2>

          {profile?.bookmarks && profile.bookmarks.length > 0 ? (
            <div className="grid gap-4">
              {profile.bookmarks.map((bookmark) => {
                // Determine study URL path
                const studyUrl = `/${bookmark.module === "tools" ? "tools/" + bookmark.module : bookmark.module}/${bookmark.slug}`;
                
                return (
                  <Card key={bookmark.topicId} className="border border-divider bg-background shadow-sm hover:border-accent/40 transition-colors">
                    <CardContent className="p-4 flex items-center justify-between gap-4">
                      <div className="space-y-1">
                        <Link href={studyUrl} className="font-bold text-foreground hover:text-accent transition-colors block">
                          {bookmark.title}
                        </Link>
                        <div className="flex items-center gap-3 text-[10px] font-mono text-default-400 uppercase">
                          <span>Module: {bookmark.module}</span>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            <Calendar size={10} />
                            Saved {new Date(bookmark.savedAt).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <Link href={studyUrl}>
                          <Button variant="outline" size="sm" className="font-mono text-xs border-divider hover:bg-default-50">
                            STUDY
                          </Button>
                        </Link>
                        
                        <Button
                          variant="outline"
                          size="sm"
                          onPress={() => toggleBookmark(bookmark.topicId, bookmark.title, bookmark.module, bookmark.slug)}
                          className="border-divider text-default-400 hover:text-danger hover:border-danger/20 hover:bg-danger/5 px-2 min-w-0"
                        >
                          <Trash2 size={14} />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          ) : (
            <Card className="border border-divider border-dashed bg-default-50/20 text-center py-10">
              <CardContent className="space-y-3">
                <Bookmark className="text-default-300 mx-auto" size={32} />
                <div className="space-y-1">
                  <p className="text-sm font-bold text-foreground">No bookmarks saved yet</p>
                  <p className="text-xs text-default-400 max-w-sm mx-auto">
                    While reading GD&T symbols, manufacturing standards, or drawing guides, click the bookmark button to pin topics here.
                  </p>
                </div>
                <Link href="/gdandt/symbols">
                  <Button variant="primary" className="font-mono text-xs font-bold bg-accent text-white hover:bg-accent/90">
                    BROWSE SYMBOLS
                  </Button>
                </Link>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Quick Actions Panel */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
            <Compass className="text-accent" size={20} />
            Quick Learning Paths
          </h2>

          <div className="grid gap-4">
            <Link href="/gdandt" className="block">
              <Card className="card-hover border border-divider bg-background cursor-pointer">
                <CardContent className="p-4 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-500">
                    <Award size={18} />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-foreground">GD&T Master Course</h4>
                    <p className="text-[11px] text-default-400">14 Symbols, Datums, & Rules</p>
                  </div>
                </CardContent>
              </Card>
            </Link>

            <Link href="/calculators" className="block">
              <Card className="card-hover border border-divider bg-background cursor-pointer">
                <CardContent className="p-4 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-500">
                    <Calculator size={18} />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-foreground">Engineering Calculators</h4>
                    <p className="text-[11px] text-default-400">Tolerance stack, limits & fits, TP</p>
                  </div>
                </CardContent>
              </Card>
            </Link>

            <Link href="/drawing" className="block">
              <Card className="card-hover border border-divider bg-background cursor-pointer">
                <CardContent className="p-4 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-violet-500">
                    <FileText size={18} />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-foreground">Blueprint Reading</h4>
                    <p className="text-[11px] text-default-400">Orthographic views & section rules</p>
                  </div>
                </CardContent>
              </Card>
            </Link>

            <Link href="/tools" className="block">
              <Card className="card-hover border border-divider bg-background cursor-pointer">
                <CardContent className="p-4 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500">
                    <Wrench size={18} />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-foreground">Machinist Handbook</h4>
                    <p className="text-[11px] text-default-400">Feeds & speeds, steel grades, metrology</p>
                  </div>
                </CardContent>
              </Card>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
