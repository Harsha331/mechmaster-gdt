import { symbolsData } from "@/data/gdandt/symbols";
import { TopicPage } from "@/components/content/TopicPage";
import { FlatnessZone } from "@/components/svg/FlatnessZone";
import { TruePositionHole } from "@/components/svg/TruePositionHole";
import { FeatureControlFrame } from "@/components/svg/FeatureControlFrame";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return symbolsData.map((s) => ({
    slug: s.slug,
  }));
}

export default async function SymbolDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const symbol = symbolsData.find((s) => s.slug === slug);

  if (!symbol) {
    notFound();
  }

  // Map illustrations dynamically to symbol slugs
  const getIllustration = (symbolSlug: string) => {
    switch (symbolSlug) {
      case "flatness":
        return <FlatnessZone />;
      case "position":
        return <TruePositionHole />;
      case "straightness":
        return (
          <FeatureControlFrame
            symbol="straightness"
            tolerance="0.05"
            modifier="M"
          />
        );
      case "perpendicularity":
        return (
          <FeatureControlFrame
            symbol="perpendicularity"
            tolerance="0.08"
            primaryDatum="A"
          />
        );
      case "parallelism":
        return (
          <FeatureControlFrame
            symbol="parallelism"
            tolerance="0.05"
            primaryDatum="B"
          />
        );
      case "angularity":
        return (
          <FeatureControlFrame
            symbol="angularity"
            tolerance="0.10"
            primaryDatum="A"
          />
        );
      case "circular-runout":
        return (
          <FeatureControlFrame
            symbol="circular-runout"
            tolerance="0.03"
            primaryDatum="A-B"
          />
        );
      default:
        return (
          <FeatureControlFrame
            symbol={symbol.id}
            tolerance="0.1"
            primaryDatum="A"
          />
        );
    }
  };

  const keyPoints = [
    `Category: ${symbol.category.toUpperCase()}`,
    `Tolerance Zone: ${symbol.toleranceZone}`,
    `Datum Required: ${symbol.datumRequired ? "Yes" : "No"}`,
    `ASME Reference: ${symbol.asmeReference}`,
    `ISO Reference: ${symbol.isoReference}`
  ];

  // Find other symbol pages for sidebar/cross links
  const relatedTopics = symbolsData
    .filter((s) => s.slug !== slug)
    .slice(0, 3)
    .map((s) => ({
      title: `${s.name} (${s.symbol})`,
      href: `/gdandt/symbols/${s.slug}`
    }));

  return (
    <TopicPage
      title={`${symbol.name} (${symbol.symbol})`}
      definition={symbol.meaning}
      explanation={symbol.application}
      manufacturingImportance={`Manufacturing impact: ${symbol.manufacturingExample}`}
      inspectionMethod={`Inspection technique: ${symbol.inspectionMethod}`}
      commonMistakes={symbol.whenNotToUse.map(item => `When NOT to use: ${item}`)}
      keyPoints={keyPoints}
      illustration={getIllustration(slug)}
      backHref="/gdandt/symbols"
      relatedTopics={relatedTopics}
    />
  );
}
