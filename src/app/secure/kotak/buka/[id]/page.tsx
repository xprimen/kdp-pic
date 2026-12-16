import BukaUpdate from "@/components/Kotak/BukaView/BukaUpdate";
import TopNavbar from "@/components/TopNavbar";
import AnimateSlideIn from "@/components/utilities/AnimateSlideInRight";

const Page = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  return (
    <AnimateSlideIn direction="left" className="pb-4">
      <TopNavbar title="Buka Kotak" backButton />
      {/* <EkspedisiUpdate id={Number(id)} /> */}
      <BukaUpdate id={Number(id)} />
    </AnimateSlideIn>
  );
};

export default Page;
