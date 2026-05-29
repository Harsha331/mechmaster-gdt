"use client";

import { standardsComparisonData } from "@/data/gdandt/standards";
import { ComparisonTable } from "@/components/content/ComparisonTable";
import { InfoSection } from "@/components/content/InfoSection";
import { Separator } from "@heroui/react";
import { HelpCircle, AlertCircle } from "lucide-react";

export default function StandardsPage() {
  return (
    <div className="space-y-8 animate-fade-in">
      <div className="space-y-3">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
          ASME Y14.5 vs. ISO GPS Standards
        </h1>
        <p className="text-base text-default-500 max-w-2xl leading-relaxed">
          Geometric dimensioning and tolerancing is governed by two main standards boards. While their symbol alphabets are almost identical, their default rules and mathematical definitions differ significantly.
        </p>
      </div>

      <Separator className="my-2" />

      {/* Main Grid */}
      <div className="grid lg:grid-cols-5 gap-8 items-start">
        {/* Left Side: Comparison Table (3 cols) */}
        <div className="lg:col-span-3 space-y-6">
          <h3 className="text-xl font-bold">Side-by-Side Comparison</h3>
          
          <ComparisonTable
            headers={standardsComparisonData.headers}
            rows={standardsComparisonData.rows}
          />

          <div className="space-y-4">
            <h4 className="font-bold text-lg text-foreground/90">Critical Takeaways for Design Engineers</h4>
            <div className="space-y-3">
              {standardsComparisonData.summaryNotes.map((note, index) => (
                <div key={index} className="flex gap-3 p-4 bg-default-50/50 border border-divider rounded-xl text-sm leading-relaxed text-default-600 dark:text-default-300">
                  <div className="w-5 h-5 rounded-full bg-accent/10 flex items-center justify-center text-accent font-bold text-xs flex-shrink-0">
                    {index + 1}
                  </div>
                  <span>{note}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Alert boxes and callouts (2 cols) */}
        <div className="lg:col-span-2 space-y-6">
          <InfoSection type="warning" title="ASME Rule #1 vs. ISO Independency">
            <p className="text-xs leading-relaxed">
              <strong>ASME Rule #1 (Envelope Principle)</strong>: Size controls form. When a feature reaches MMC, its form must be perfect (perfect cylinder, straight line, etc.).
            </p>
            <p className="text-xs leading-relaxed mt-2">
              <strong>ISO default (ISO 8015)</strong>: Size and form are independent. If you design parts under ISO standards and expect form limits at maximum size, you must explicitly add the envelope modifier symbol <strong>Ⓔ</strong> on the drawing!
            </p>
          </InfoSection>

          <Card className="border border-divider bg-background shadow-sm">
            <div className="p-5 space-y-3">
              <h4 className="font-bold text-sm uppercase tracking-wider text-default-400 font-mono flex items-center gap-1.5">
                <HelpCircle size={16} />
                Global Drawing Verification
              </h4>
              <p className="text-xs text-default-500 leading-relaxed">
                When manufacturing parts internationally, check the default drawing standard stated in the notes block. Assuming ASME rules for an ISO drawing (or vice versa) frequently leads to mismatched assembly clearance or incorrect inspection setups on CMMs.
              </p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

// Minimal mock Card component because HeroUI Card can be imported from @heroui/react
import { Card } from "@heroui/react";
