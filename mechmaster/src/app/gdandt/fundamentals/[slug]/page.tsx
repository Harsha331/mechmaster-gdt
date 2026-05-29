import { fundamentalsData } from "@/data/gdandt/fundamentals";
import { TopicPage } from "@/components/content/TopicPage";
import { FeatureControlFrame } from "@/components/svg/FeatureControlFrame";
import { DatumReferenceFrame } from "@/components/svg/DatumReferenceFrame";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return fundamentalsData.map((f) => ({
    slug: f.slug,
  }));
}

export default async function FundamentalTopicPage({ params }: PageProps) {
  const { slug } = await params;
  const topic = fundamentalsData.find((f) => f.slug === slug);

  if (!topic) {
    notFound();
  }

  // Map illustrations dynamically to slugs
  const getIllustration = (topicSlug: string) => {
    switch (topicSlug) {
      case "what-is-gdandt":
        return (
          <FeatureControlFrame
            symbol="position"
            tolerance="⌀0.25"
            modifier="M"
            primaryDatum="A"
            secondaryDatum="B"
            tertiaryDatum="C"
          />
        );
      case "datum-concept":
      case "degrees-of-freedom":
        return <DatumReferenceFrame />;
      default:
        // Return a default illustration for other pages if needed
        return (
          <FeatureControlFrame
            symbol="position"
            tolerance="⌀0.15"
            primaryDatum="A"
            secondaryDatum="B"
          />
        );
    }
  };

  // Find other fundamental topics for the navigation links
  const relatedTopics = fundamentalsData
    .filter((f) => f.slug !== slug)
    .slice(0, 3)
    .map((f) => ({
      title: f.title,
      href: `/gdandt/fundamentals/${f.slug}`
    }));

  return (
    <TopicPage
      title={topic.title}
      definition={topic.definition}
      explanation={topic.engineeringExplanation}
      industryUsage={topic.industryUsage}
      manufacturingImportance={topic.manufacturingImportance}
      inspectionMethod={topic.inspectionMethod}
      commonMistakes={topic.commonMistakes}
      keyPoints={topic.keyPoints}
      illustration={getIllustration(slug)}
      backHref="/gdandt"
      relatedTopics={relatedTopics}
    />
  );
}
