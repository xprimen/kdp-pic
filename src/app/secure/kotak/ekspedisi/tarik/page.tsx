import EkspedisiTarik from "@/components/Kotak/EkspedisiView/EkspedisiTarik";
import TopNavbar from "@/components/TopNavbar";
import AnimateSlideIn from "@/components/utilities/AnimateSlideInRight";

const Page = () => {
  return (
    <AnimateSlideIn direction="left" className="pb-4">
      <TopNavbar title="Tarik Kotak" backButton />
      <EkspedisiTarik />
    </AnimateSlideIn>
  );
};

export default Page;
