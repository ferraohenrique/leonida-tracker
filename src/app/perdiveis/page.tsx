import type { Metadata } from "next";
import { DevelopmentNotice } from "@/components/development-notice";
import { PageHeading } from "@/components/page-heading";

export const metadata: Metadata = { title: "Conteúdos perdíveis | Leonida Tracker" };

export default function Page() {
  return (
    <>
      <PageHeading
        title="Conteúdos perdíveis"
        description="Consulte conteúdos perdíveis e as condições verificadas para concluí-los."
      />
      <DevelopmentNotice />
    </>
  );
}
