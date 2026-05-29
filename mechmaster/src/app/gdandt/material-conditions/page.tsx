"use client";

import { useState } from "react";
import { materialConditionsData } from "@/data/gdandt/material-conditions";
import { TruePositionHole } from "@/components/svg/TruePositionHole";
import { InfoSection } from "@/components/content/InfoSection";
import { Separator, Card, CardContent } from "@heroui/react";

export default function MaterialConditionsPage() {
  const [selectedCondition, setSelectedCondition] = useState("mmc");

  const condition = materialConditionsData.find((mc) => mc.id === selectedCondition) || materialConditionsData[0];

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="space-y-3">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
          Material Condition Modifiers
        </h1>
        <p className="text-base text-default-500 max-w-2xl leading-relaxed">
          Material conditions define how dimensional limits (size) interact with geometric tolerance zones. They specify whether a tolerance applies at a specific boundary or adjusts dynamically as size varies.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-divider pb-4">
        {materialConditionsData.map((mc) => (
          <button
            key={mc.id}
            onClick={() => setSelectedCondition(mc.id)}
            className={`px-4 py-1.5 text-xs font-mono font-bold uppercase rounded-lg border transition-all ${
              selectedCondition === mc.id
                ? "bg-accent border-accent text-white shadow-sm"
                : "bg-default-50 border-divider text-default-600 hover:bg-default-100 hover:text-foreground"
            }`}
          >
            {mc.name} ({mc.abbreviation})
          </button>
        ))}
      </div>

      {/* Main Grid */}
      <div className="grid lg:grid-cols-5 gap-8 items-start">
        {/* Left Side: Content (3 cols) */}
        <div className="lg:col-span-3 space-y-6">
          <div className="space-y-3">
            <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
              <span className="w-8 h-8 rounded-full border-2 border-accent text-accent flex items-center justify-center font-mono text-sm font-bold">
                {condition.symbol || "S"}
              </span>
              {condition.name}
            </h2>
            <p className="text-lg text-default-500 font-medium leading-relaxed border-l-3 border-accent pl-4 italic">
              {condition.definition}
            </p>
          </div>

          <Separator className="my-2" />

          <div className="space-y-3">
            <h4 className="font-bold text-base text-foreground/80">Explanation & Function</h4>
            <p className="text-sm text-default-600 dark:text-default-300 leading-relaxed whitespace-pre-line">
              {condition.explanation}
            </p>
          </div>

          {/* Formulas */}
          <div className="bg-background border border-divider rounded-xl p-5 space-y-2 shadow-sm font-mono text-xs">
            <h5 className="font-bold text-xs text-accent uppercase tracking-wider">Governing Equations</h5>
            <pre className="p-3 bg-default-50 rounded-lg text-foreground overflow-x-auto whitespace-pre-wrap leading-relaxed">
              {condition.formula}
            </pre>
          </div>

          {/* Calculation Examples */}
          <div className="space-y-4">
            <h4 className="font-bold text-lg text-foreground/90">Calculation Examples</h4>
            {condition.examples.map((example, idx) => (
              <div key={idx} className="border border-divider rounded-xl overflow-hidden bg-background">
                <div className="bg-default-100/50 px-4 py-2 border-b border-divider font-bold text-sm">
                  {example.title}
                </div>
                <div className="p-4 text-xs font-mono space-y-3">
                  {/* Given variables */}
                  <div className="grid grid-cols-2 gap-2 bg-default-50 p-2.5 rounded-lg border border-divider/50">
                    {Object.entries(example.given).map(([key, val]) => (
                      <div key={key} className="flex justify-between col-span-2 sm:col-span-1">
                        <span className="text-default-400">{key}:</span>
                        <span className="font-bold">{val}</span>
                      </div>
                    ))}
                  </div>
                  {/* Steps */}
                  <div className="space-y-1.5">
                    <div className="font-bold text-[10px] text-default-400 uppercase tracking-widest">Steps:</div>
                    <ol className="list-decimal pl-4 space-y-1 text-default-600 dark:text-default-300">
                      {example.steps.map((step, sIdx) => (
                        <li key={sIdx}>{step}</li>
                      ))}
                    </ol>
                  </div>
                  {/* Result */}
                  <div className="border-t border-divider pt-2 font-bold text-sm text-accent">
                    Result: {example.result}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Simulation & Gauge Panel (2 cols) */}
        <div className="lg:col-span-2 space-y-6">
          {/* MMC Location Simulation (Only for MMC tab, or display the calculator preview) */}
          {selectedCondition === "mmc" ? (
            <TruePositionHole />
          ) : (
            <div className="space-y-4">
              <h4 className="font-bold text-sm font-mono text-default-400 uppercase tracking-widest">
                Functional Inspection
              </h4>
              <Card className="border border-divider bg-default-50/50">
                <CardContent className="p-5 space-y-3">
                  <h5 className="font-bold text-sm">Inspection Scenarios</h5>
                  <ul className="space-y-3">
                    {condition.inspectionScenarios.map((scenario, index) => (
                      <li key={index} className="text-xs text-default-500 leading-relaxed flex gap-2">
                        <span className="text-accent font-bold">•</span>
                        <span>{scenario}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <InfoSection type="note" title="Gauge Design Rule">
                <p className="text-xs">{condition.gaugeDesign}</p>
              </InfoSection>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
