import EkspedisiUpdate from "@/components/Kotak/EkspedisiView/EkspedisiUpdate";
import TopNavbar from "@/components/TopNavbar";
import AnimateSlideIn from "@/components/utilities/AnimateSlideInRight";

const Page = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  return (
    <AnimateSlideIn direction="left" className="pb-4">
      <TopNavbar title="Penerimaan Kotak" backButton />
      <EkspedisiUpdate id={Number(id)} />
    </AnimateSlideIn>
  );
};

export default Page;
