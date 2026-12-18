"use client";
import SetorSingleKotak from "@/components/Kotak/SetorView/SetorSingleKotak";
import TopNavbar from "@/components/TopNavbar";
import AnimateSlideIn from "@/components/utilities/AnimateSlideInRight";
import React from "react";

const Page = ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = React.use(params);

  return (
    <AnimateSlideIn direction="left" className="pb-4">
      <TopNavbar title="Setor Kotak" backButton />
      <SetorSingleKotak id={Number(id)} />
    </AnimateSlideIn>
  );
};

export default Page;
