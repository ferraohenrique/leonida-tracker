import type { Metadata } from "next";
import { DevelopmentNotice } from "@/components/development-notice";
import { PageHeading } from "@/components/page-heading";

export const metadata: Metadata = { title: "Guia de platina | Leonida Tracker" };

export default function Page() {
  return (
    <>
      <PageHeading
        title="Guia de platina"
        description="Consulte os troféus e acompanhe os requisitos para a platina no PS5."
      />
      <DevelopmentNotice />
    </>
  );
}
