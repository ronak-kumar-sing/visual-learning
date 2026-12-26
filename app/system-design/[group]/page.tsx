import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { GROUPS, getGroup } from "@/lib/system-design/topics";
import { PathOverview } from "@/components/system-design/PathOverview";
import { Navigation } from "@/components/system-design/Navigation";

export function generateStaticParams() {
  return GROUPS.map((g) => ({ group: g.slug }));
}

export async function generateMetadata(props: PageProps<"/system-design/[group]">): Promise<Metadata> {
  const { group: slug } = await props.params;
  const group = getGroup(slug);
  if (!group) return {};
  return {
    title: `${group.title} — Visual Learning`,
    description: `Explore ${group.topics.length} interactive lessons in ${group.title}.`,
  };
}

export default async function GroupPage(props: PageProps<"/system-design/[group]">) {
  const { group: slug } = await props.params;
  const group = getGroup(slug);
  if (!group) notFound();
  return (
    <>
      <Navigation />
      <PathOverview group={group} />
    </>
  );
}
