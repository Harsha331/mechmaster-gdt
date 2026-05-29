"use client";

import { AlertTriangle, Info, Lightbulb, ShieldAlert } from "lucide-react";

interface InfoSectionProps {
  type: "note" | "tip" | "warning" | "caution";
  title: string;
  children: React.ReactNode;
  className?: string;
}

export function InfoSection({ type, title, children, className = "" }: InfoSectionProps) {
  const getStyles = () => {
    switch (type) {
      case "tip":
        return {
          bg: "bg-success/5 dark:bg-success/10",
          border: "border-success/30",
          text: "text-success",
          icon: <Lightbulb size={18} className="text-success flex-shrink-0" />
        };
      case "warning":
        return {
          bg: "bg-warning/5 dark:bg-warning/10",
          border: "border-warning/30",
          text: "text-warning",
          icon: <AlertTriangle size={18} className="text-warning flex-shrink-0" />
        };
      case "caution":
        return {
          bg: "bg-danger/5 dark:bg-danger/10",
          border: "border-danger/30",
          text: "text-danger",
          icon: <ShieldAlert size={18} className="text-danger flex-shrink-0" />
        };
      case "note":
      default:
        return {
          bg: "bg-accent/5 dark:bg-accent/10",
          border: "border-accent/30",
          text: "text-accent",
          icon: <Info size={18} className="text-accent flex-shrink-0" />
        };
    }
  };

  const styles = getStyles();

  return (
    <div className={`flex gap-3 p-4 rounded-xl border ${styles.bg} ${styles.border} ${className}`}>
      {styles.icon}
      <div className="space-y-1">
        <h5 className={`font-bold text-xs uppercase tracking-wider font-mono ${styles.text}`}>
          {title}
        </h5>
        <div className="text-sm text-default-600 dark:text-default-300 leading-relaxed">
          {children}
        </div>
      </div>
    </div>
  );
}
