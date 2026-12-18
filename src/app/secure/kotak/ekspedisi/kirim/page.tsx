import EkspedisiKirim from "@/components/Kotak/EkspedisiView/EkspedisiKirim";
import TopNavbar from "@/components/TopNavbar";
import AnimateSlideIn from "@/components/utilities/AnimateSlideInRight";

const Page = () => {
  return (
    <AnimateSlideIn direction="left" className="pb-4">
      <TopNavbar title="Kirim Kotak" backButton />
      <EkspedisiKirim />
    </AnimateSlideIn>
  );
};

export default Page;
