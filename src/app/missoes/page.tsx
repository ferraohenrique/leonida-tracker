import type { Metadata } from "next";
import { DevelopmentNotice } from "@/components/development-notice";
import { PageHeading } from "@/components/page-heading";

export const metadata: Metadata = { title: "Missões | Leonida Tracker" };

export default function Page() {
  return (
    <>
      <PageHeading
        title="Missões"
        description="Acompanhe missões principais e secundárias em um só lugar."
      />
      <DevelopmentNotice />
    </>
  );
}
