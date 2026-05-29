"use client";

import { useState } from "react";
import { StackUpDimension } from "@/types";
import { calculateStackUp } from "@/lib/calculators/stackUp";
import { InfoSection } from "@/components/content/InfoSection";
import Link from "next/link";
import { ArrowLeft, Layers, Plus, Trash2, HelpCircle } from "lucide-react";
import { Separator } from "@heroui/react";

const initialDimensions: StackUpDimension[] = [
  { id: "1", name: "Base Housing Height", nominal: 50.00, tolerancePlus: 0.15, toleranceMinus: 0.15, direction: "positive" },
  { id: "2", name: "PCB Thickness", nominal: 1.60, tolerancePlus: 0.10, toleranceMinus: 0.10, direction: "negative" },
  { id: "3", name: "Standoff Height", nominal: 10.00, tolerancePlus: 0.05, toleranceMinus: 0.05, direction: "positive" },
  { id: "4", name: "Cover Lip Thickness", nominal: 2.50, tolerancePlus: 0.08, toleranceMinus: 0.08, direction: "negative" }
];

export default function StackUpCalculatorPage() {
  const [dimensions, setDimensions] = useState<StackUpDimension[]>(initialDimensions);

  // Form State for new row
  const [name, setName] = useState("");
  const [nominal, setNominal] = useState(10.00);
  const [plus, setPlus] = useState(0.05);
  const [minus, setMinus] = useState(0.05);
  const [direction, setDirection] = useState<"positive" | "negative">("positive");

  const addDimension = () => {
    if (!name.trim()) return;
    const newDim: StackUpDimension = {
      id: Math.random().toString(),
      name,
      nominal,
      tolerancePlus: plus,
      toleranceMinus: minus,
      direction
    };
    setDimensions([...dimensions, newDim]);
    setName("");
  };

  const removeDimension = (id: string) => {
    setDimensions(dimensions.filter(d => d.id !== id));
  };

  const results = calculateStackUp(dimensions);

  return (
    <div className="content-wrapper py-10 space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col gap-2">
        <Link
          href="/calculators"
          className="inline-flex items-center text-sm text-default-500 hover:text-accent transition-colors gap-1.5 font-medium w-fit"
        >
          <ArrowLeft size={16} />
          Back to Calculators
        </Link>
        <h1 className="text-3xl font-bold tracking-tight text-foreground flex items-center gap-2">
          <Layers size={28} className="text-accent" />
          Tolerance Stack-Up Calculator
        </h1>
        <p className="text-base text-default-500 max-w-2xl leading-relaxed">
          Analyze 1D dimension chains to calculate worst-case assembly gaps and statistical probability limits using Root Sum Squared (RSS) methods.
        </p>
      </div>

      <Separator className="my-2" />

      {/* Main Grid */}
      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Left Side: Table & Add row (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-default-50/50 border border-divider rounded-2xl p-6 space-y-4">
            <h4 className="font-bold text-sm font-mono uppercase tracking-wider">Dimension Chain</h4>
            
            {/* Dimensions Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-xs font-mono text-left border-collapse">
                <thead>
                  <tr className="border-b border-divider text-default-400 font-bold">
                    <th className="py-2.5 px-3">Direction</th>
                    <th className="py-2.5 px-3">Description</th>
                    <th className="py-2.5 px-3 text-right">Nominal (mm)</th>
                    <th className="py-2.5 px-3 text-right">Plus Tol</th>
                    <th className="py-2.5 px-3 text-right">Minus Tol</th>
                    <th className="py-2.5 px-3 text-center">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {dimensions.map((dim) => (
                    <tr key={dim.id} className="border-b border-divider/50 hover:bg-default-100/30 transition-colors">
                      <td className="py-3 px-3">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          dim.direction === "positive" 
                            ? "bg-success/10 text-success border border-success/20" 
                            : "bg-danger/10 text-danger border border-danger/20"
                        }`}>
                          {dim.direction === "positive" ? "+ Add" : "- Sub"}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-foreground font-sans font-medium">{dim.name}</td>
                      <td className="py-3 px-3 text-right font-bold">{dim.nominal.toFixed(2)}</td>
                      <td className="py-3 px-3 text-right text-success">+{dim.tolerancePlus.toFixed(2)}</td>
                      <td className="py-3 px-3 text-right text-danger">-{dim.toleranceMinus.toFixed(2)}</td>
                      <td className="py-3 px-3 text-center">
                        <button
                          onClick={() => removeDimension(dim.id)}
                          className="text-danger hover:text-danger/80 transition-colors p-1.5 rounded-lg hover:bg-danger/10"
                        >
                          <Trash2 size={14} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Quick Add Row form */}
            <div className="border-t border-divider pt-4 space-y-4">
              <h5 className="font-bold text-[10px] text-default-400 uppercase tracking-widest">Add Dimension</h5>
              <div className="grid grid-cols-12 gap-3">
                {/* Direction */}
                <div className="col-span-12 sm:col-span-2 flex flex-col gap-1">
                  <span className="text-[10px] font-bold text-default-500 uppercase">Dir</span>
                  <select
                    value={direction}
                    onChange={(e) => setDirection(e.target.value as "positive" | "negative")}
                    className="h-9 px-2 text-xs border border-divider rounded-lg bg-background text-foreground outline-none"
                  >
                    <option value="positive">+ Add</option>
                    <option value="negative">- Sub</option>
                  </select>
                </div>
                {/* Description */}
                <div className="col-span-12 sm:col-span-4 flex flex-col gap-1">
                  <span className="text-[10px] font-bold text-default-500 uppercase">Description</span>
                  <input
                    type="text"
                    placeholder="e.g. Gasket Thickness"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="h-9 px-3 text-xs border border-divider rounded-lg bg-background text-foreground outline-none placeholder:text-default-300"
                  />
                </div>
                {/* Nominal */}
                <div className="col-span-4 sm:col-span-2 flex flex-col gap-1">
                  <span className="text-[10px] font-bold text-default-500 uppercase">Nominal</span>
                  <input
                    type="number"
                    step="0.01"
                    value={nominal}
                    onChange={(e) => setNominal(parseFloat(e.target.value) || 0)}
                    className="h-9 px-2 text-xs border border-divider rounded-lg bg-background text-foreground outline-none text-right"
                  />
                </div>
                {/* Plus Tol */}
                <div className="col-span-4 sm:col-span-2 flex flex-col gap-1">
                  <span className="text-[10px] font-bold text-default-500 uppercase">Plus (+)</span>
                  <input
                    type="number"
                    step="0.01"
                    value={plus}
                    onChange={(e) => setPlus(parseFloat(e.target.value) || 0)}
                    className="h-9 px-2 text-xs border border-divider rounded-lg bg-background text-foreground outline-none text-right text-success"
                  />
                </div>
                {/* Minus Tol */}
                <div className="col-span-4 sm:col-span-2 flex flex-col gap-1">
                  <span className="text-[10px] font-bold text-default-500 uppercase">Minus (-)</span>
                  <input
                    type="number"
                    step="0.01"
                    value={minus}
                    onChange={(e) => setMinus(parseFloat(e.target.value) || 0)}
                    className="h-9 px-2 text-xs border border-divider rounded-lg bg-background text-foreground outline-none text-right text-danger"
                  />
                </div>
              </div>
              <button
                onClick={addDimension}
                className="inline-flex items-center justify-center gap-1.5 text-xs font-mono font-bold uppercase h-9 px-4 rounded-lg bg-accent text-white hover:bg-accent-hover transition-colors shadow-sm w-full sm:w-auto"
              >
                <Plus size={14} /> Add Dimension
              </button>
            </div>
          </div>
        </div>

        {/* Right Side: Analysis Output & Details (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          {/* Output Results */}
          <div className="bg-default-50/50 border border-divider rounded-2xl p-6 space-y-5">
            <h4 className="font-bold text-sm font-mono uppercase tracking-wider border-b border-divider pb-2">
              Analysis Results
            </h4>

            {/* Worst Case Output */}
            <div className="space-y-2 border-b border-divider pb-4">
              <h5 className="font-bold text-xs text-foreground/80 uppercase font-mono">Worst-Case Method</h5>
              <div className="bg-background border border-divider rounded-xl p-4 font-mono text-xs space-y-1.5 shadow-sm">
                <div className="flex justify-between font-bold">
                  <span>Nominal Gap:</span>
                  <span>{results.nominalGap.toFixed(2)} mm</span>
                </div>
                <div className="flex justify-between text-success">
                  <span>Maximum Gap:</span>
                  <span>{results.worstCaseMax.toFixed(2)} mm</span>
                </div>
                <div className="flex justify-between text-danger">
                  <span>Minimum Gap:</span>
                  <span>{results.worstCaseMin.toFixed(2)} mm</span>
                </div>
              </div>
            </div>

            {/* RSS Output */}
            <div className="space-y-2">
              <h5 className="font-bold text-xs text-foreground/80 uppercase font-mono">Statistical Method (RSS)</h5>
              <div className="bg-background border border-divider rounded-xl p-4 font-mono text-xs space-y-1.5 shadow-sm">
                <div className="flex justify-between font-bold">
                  <span>Nominal Gap:</span>
                  <span>{results.nominalGap.toFixed(2)} mm</span>
                </div>
                <div className="flex justify-between text-success">
                  <span>Max Gap (3σ):</span>
                  <span>{results.rssMax.toFixed(2)} mm</span>
                </div>
                <div className="flex justify-between text-danger">
                  <span>Min Gap (3σ):</span>
                  <span>{results.rssMin.toFixed(2)} mm</span>
                </div>
              </div>
            </div>
          </div>

          <InfoSection type="note" title="Worst-Case vs. RSS Sums">
            <p className="text-xs leading-relaxed">
              <strong>Worst-Case Analysis</strong> assumes all parts are made at their maximum or minimum limit at the same time. This is safe, but leads to overly conservative designs.
            </p>
            <p className="text-xs leading-relaxed mt-2">
              <strong>RSS (Root Sum Squared)</strong> is a statistical method which assumes standard Normal distributions. It predicts that parts will rarely all drift to their limits simultaneously, allowing designers to specify wider, cheaper tolerances.
            </p>
          </InfoSection>
        </div>
      </div>
    </div>
  );
}
