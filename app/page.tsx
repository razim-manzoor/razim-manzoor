import { AudiencePageLayout } from "@/components/composite/AudiencePageLayout";

export default async function Home({ searchParams }: { searchParams: Promise<{ view?: string }> }) {
  const { view } = await searchParams;
  const initialMode = view === "client" ? "client" : view === "all" ? "all" : "recruiter";
  return <AudiencePageLayout initialMode={initialMode} />;
}
