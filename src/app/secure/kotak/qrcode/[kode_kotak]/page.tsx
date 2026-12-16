"use client";
import QRCODEPrint from "@/components/QRCodePrint";
import TopNavbar from "@/components/TopNavbar";
import React from "react";

const Page = ({
  params,
}: {
  params: Promise<{ kode_kotak: string }>;
}) => {
  const { kode_kotak } = React.use(params);
  return (
    <div className="flex flex-col h-screen">
      <TopNavbar title="QRCode Kotak" backButton />
      <QRCODEPrint qr_text={kode_kotak} />
    </div>
  );
};

export default Page;
