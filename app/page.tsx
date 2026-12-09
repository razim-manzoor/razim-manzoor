import { redirect } from "next/navigation";
import EditorialPortfolio from "@/components/composite/EditorialPortfolio";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ view?: string }>;
}) {
  const { view } = await searchParams;
  if (view === "client") {
    redirect("/services");
  }
  return <EditorialPortfolio />;
}
