import type { Metadata } from "next";
import { PROGRAMMES } from "@/lib/constants";
import { ProgrammeHero } from "@/components/sections/programmes/programme-detail-hero";
import { ProgrammeHowItWorks } from "@/components/sections/programmes/programme-how-it-works";
import { ProgrammeImpact } from "@/components/sections/programmes/programme-impact";
import { ProgrammeCost } from "@/components/sections/programmes/programme-cost";
import { ProgrammeGallery } from "@/components/sections/programmes/programme-gallery";
import { ProgrammeCTA } from "@/components/sections/programmes/programme-cta";
import { RelatedProgrammes } from "@/components/sections/programmes/related-programmes";

export function generateStaticParams() {
  return PROGRAMMES.map((programme) => ({
    id: programme.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const programme = PROGRAMMES.find((p) => p.id === id);

  if (!programme) {
    return {
      title: "Programme Not Found — Tarannum Saeed Foundation",
    };
  }

  return {
    title: `${programme.name} — Tarannum Saeed Foundation`,
    description: programme.description,
  };
}

export default async function ProgrammeDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <div className="flex flex-col">
      <ProgrammeHero programmeId={id} />
      <ProgrammeHowItWorks programmeId={id} />
      <ProgrammeImpact programmeId={id} />
      <ProgrammeCost programmeId={id} />
      <ProgrammeGallery programmeId={id} />
      <ProgrammeCTA programmeId={id} />
      <RelatedProgrammes programmeId={id} />
    </div>
  );
}
