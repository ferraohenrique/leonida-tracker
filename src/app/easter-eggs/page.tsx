import type { Metadata } from "next";
import { EasterEggGallery } from "@/components/easter-egg-gallery";
import { PageHeading } from "@/components/page-heading";

export const metadata: Metadata = { title: "Easter Eggs | Leonida Tracker" };

export default function Page() {
  return <>
    <PageHeading title="Easter Eggs" description="Explore segredos documentados em Leonida, diferencie evidências de teorias e registre suas descobertas." />
    <EasterEggGallery />
  </>;
}
