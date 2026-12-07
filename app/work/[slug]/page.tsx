import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyView } from "@/components/CaseStudyView";
import {
  CASE_STUDY_SLUGS,
  DIRECT_MAIL_STUDY,
  OLIST_STUDY,
  type CaseStudySlug,
} from "@/lib/case-studies";

export function generateStaticParams() {
  return CASE_STUDY_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  if (slug === "direct-mail-audit") {
    return {
      title: `${DIRECT_MAIL_STUDY.title} | Razim Manzoor`,
      description: DIRECT_MAIL_STUDY.subtitle,
      alternates: { canonical: `/work/${slug}` },
    };
  }
  if (slug === "olist-delivery-bi") {
    return {
      title: `${OLIST_STUDY.title} | Razim Manzoor`,
      description: OLIST_STUDY.subtitle,
      alternates: { canonical: `/work/${slug}` },
    };
  }
  return { title: "Case Study Not Found | Razim Manzoor" };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!CASE_STUDY_SLUGS.includes(slug as CaseStudySlug)) {
    notFound();
  }
  return <CaseStudyView slug={slug as CaseStudySlug} />;
}
