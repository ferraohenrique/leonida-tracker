import type { Metadata } from "next";
import { DevelopmentNotice } from "@/components/development-notice";
import { PageHeading } from "@/components/page-heading";

export const metadata: Metadata = { title: "Conclusão 100% | Leonida Tracker" };

export default function Page() {
  return (
    <>
      <PageHeading
        title="Conclusão 100%"
        description="Acompanhe os requisitos que contam para a conclusão de 100% dentro do jogo."
      />
      <DevelopmentNotice />
    </>
  );
}
