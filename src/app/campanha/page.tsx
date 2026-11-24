import type { Metadata } from "next";
import { DevelopmentNotice } from "@/components/development-notice";
import { PageHeading } from "@/components/page-heading";

export const metadata: Metadata = { title: "Guia da campanha | Leonida Tracker" };

export default function Page() {
  return (
    <>
      <PageHeading
        title="Guia da campanha"
        description="Acompanhe a história na ordem em que suas etapas forem confirmadas."
      />
      <DevelopmentNotice />
    </>
  );
}
