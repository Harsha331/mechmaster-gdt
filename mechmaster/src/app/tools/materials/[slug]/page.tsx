import { materialsData } from "@/data/tools/materials";
import { ComparisonTable } from "@/components/content/ComparisonTable";
import { InfoSection } from "@/components/content/InfoSection";
import { Separator } from "@heroui/react";
import Link from "next/link";
import { ArrowLeft, BookOpen, ShieldAlert } from "lucide-react";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return materialsData.map((t) => ({
    slug: t.slug,
  }));
}

export default async function MaterialsTopicPage({ params }: PageProps) {
  const { slug } = await params;
  const topic = materialsData.find((t) => t.slug === slug);

  if (!topic) {
    notFound();
  }

  return (
    <div className="content-wrapper py-10 space-y-8 animate-fade-in max-w-4xl">
      {/* Header */}
      <div className="flex flex-col gap-2">
        <Link
          href="/tools/materials"
          className="inline-flex items-center text-sm text-default-500 hover:text-accent transition-colors gap-1.5 font-medium w-fit"
        >
          <ArrowLeft size={16} />
          Back to Materials
        </Link>
        <h1 className="text-3xl font-bold tracking-tight text-foreground flex items-center gap-2">
          <ShieldAlert size={28} className="text-accent" />
          {topic.title}
        </h1>
        <p className="text-lg text-default-500 leading-relaxed font-medium">
          {topic.description}
        </p>
      </div>

      <Separator className="my-2" />

      {/* Main Body */}
      <div className="space-y-8">
        {/* Overview */}
        <div className="space-y-3">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <BookOpen size={20} className="text-accent" />
            Overview
          </h3>
          <p className="text-default-600 dark:text-default-300 text-base leading-relaxed whitespace-pre-line">
            {topic.content.overview}
          </p>
        </div>

        {/* Sections */}
        {topic.content.sections.map((section, idx) => (
          <div key={idx} className="space-y-4">
            <h4 className="font-bold text-lg text-foreground/90">{section.title}</h4>
            
            {section.type === "text" && (
              <p className="text-default-600 dark:text-default-300 text-sm leading-relaxed whitespace-pre-line">
                {section.content}
              </p>
            )}

            {(section.type === "table" || section.type === "comparison") && section.tableData && (
              <div className="space-y-2">
                <p className="text-sm text-default-500 leading-relaxed">{section.content}</p>
                <ComparisonTable
                  headers={section.tableData.headers}
                  rows={section.tableData.rows}
                />
              </div>
            )}
          </div>
        ))}

        {/* Tips & Warnings */}
        <div className="grid md:grid-cols-2 gap-6 pt-4">
          {topic.content.tips && topic.content.tips.length > 0 && (
            <InfoSection type="tip" title="Material Selection Tip">
              <p className="text-xs">{topic.content.tips[0]}</p>
            </InfoSection>
          )}

          {topic.content.warnings && topic.content.warnings.length > 0 && (
            <InfoSection type="warning" title="Critical Warning">
              <p className="text-xs">{topic.content.warnings[0]}</p>
            </InfoSection>
          )}
        </div>
      </div>
    </div>
  );
}
