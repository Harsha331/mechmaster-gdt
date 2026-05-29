"use client";

import { datumSystemData, datumExplanations } from "@/data/gdandt/datum-system";
import { DatumReferenceFrame } from "@/components/svg/DatumReferenceFrame";
import { Separator } from "@heroui/react";
import { InfoSection } from "@/components/content/InfoSection";
import { Layers, Box, HelpCircle } from "lucide-react";

export default function DatumSystemPage() {
  return (
    <div className="space-y-8 animate-fade-in">
      <div className="space-y-3">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
          The Datum System & 3-2-1 Principle
        </h1>
        <p className="text-base text-default-500 max-w-2xl leading-relaxed">
          The datum system establishes the coordinate origin for engineering drawings. The 3-2-1 locating principle uses contact targets to completely restrict a rigid body's motion.
        </p>
      </div>

      {/* Main Grid */}
      <div className="grid lg:grid-cols-5 gap-8 items-start">
        {/* Left Side: Text and Explanations (3 cols) */}
        <div className="lg:col-span-3 space-y-6">
          {/* Intro Section */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <Box size={20} className="text-accent" />
              What is a Datum?
            </h3>
            <p className="text-default-600 dark:text-default-300 text-sm leading-relaxed">
              {datumExplanations.intro}
            </p>
          </div>

          <Separator className="my-2" />

          {/* Degrees of Freedom Overview */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <Layers size={20} className="text-accent" />
              Degrees of Freedom (6 DOF)
            </h3>
            <p className="text-default-600 dark:text-default-300 text-sm leading-relaxed">
              {datumExplanations.dofOverview}
            </p>
          </div>

          {/* 3-2-1 Table / Details */}
          <div className="space-y-4">
            <h4 className="font-bold text-lg text-foreground/90">The 3-2-1 Constraint Hierarchy</h4>
            <div className="space-y-3">
              {datumSystemData.map((d) => (
                <div key={d.type} className="border border-divider rounded-xl overflow-hidden bg-background">
                  <div className="bg-default-100/50 px-4 py-2 border-b border-divider flex items-center justify-between font-bold text-sm">
                    <span>{d.label}</span>
                    <span className="text-xs text-accent font-mono">Contacts: {d.contactPoints} points</span>
                  </div>
                  <div className="p-4 space-y-2 text-xs">
                    <p className="text-default-600 dark:text-default-300 leading-relaxed">
                      {d.description}
                    </p>
                    <div className="flex flex-wrap gap-2 pt-1.5 border-t border-divider/50">
                      <span className="text-[10px] font-mono text-default-400 font-bold uppercase self-center">Constrained DOFs:</span>
                      {d.dofTypes.map((type, idx) => (
                        <span key={idx} className="bg-accent/10 border border-accent/20 text-accent font-mono px-2 py-0.5 rounded text-[10px] font-bold">
                          {type}
                        </span>
                      ))}
                    </div>
                    <p className="text-[11px] text-default-400 italic pt-1.5">
                      Real-world: {d.realWorldExample}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* General Rules */}
          <div className="space-y-3">
            <h4 className="font-bold text-lg text-foreground/90">Rules of the Datum System</h4>
            <ul className="list-disc pl-5 space-y-2 text-sm text-default-600 dark:text-default-300">
              {datumExplanations.rules.map((rule, idx) => (
                <li key={idx} className="leading-relaxed">{rule}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Side: Interactive 3D Plane Visualizer (2 cols) */}
        <div className="lg:col-span-2 space-y-6">
          <DatumReferenceFrame />

          <InfoSection type="tip" title="Datum Target Concept">
            <p className="text-xs leading-relaxed">
              {datumExplanations.datumTargets}
            </p>
          </InfoSection>

          <div className="border border-divider rounded-xl p-4 bg-default-50/50 font-mono text-xs space-y-2 shadow-inner">
            <h5 className="font-bold text-xs uppercase tracking-wider text-default-400 flex items-center gap-1">
              <HelpCircle size={14} />
              CMM Alignment Quick tip
            </h5>
            <p className="text-[11px] text-default-500 leading-relaxed">
              When aligning a part on a CMM, always measure the Primary Plane first (leveling), then the Secondary Axis (rotation), and finally the Tertiary Origin (translation). This strictly replicates the physical 3-2-1 clamp assembly!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
