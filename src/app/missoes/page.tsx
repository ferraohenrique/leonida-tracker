import type { Metadata } from "next";
import { Checklist } from "@/components/checklist";
import { catalog } from "@/progress/catalog";
import { PageHeading } from "@/components/page-heading";

export const metadata: Metadata = { title: "Missões | Leonida Tracker" };

const entries = catalog.filter((entry) => entry.category === "main-mission" || entry.category === "side-mission");

export default function Page() {
  return (
    <>
      <PageHeading
        title="Missões"
        description="Acompanhe missões principais e secundárias em um só lugar."
      />
      <Checklist entries={entries} />
    </>
  );
}
