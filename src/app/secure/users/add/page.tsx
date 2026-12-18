import TopNavbar from "@/components/TopNavbar";
import UserAdd from "@/components/UserAdd";
import AnimateSlideIn from "@/components/utilities/AnimateSlideInRight";
import { userdata } from "@/lib/utils-server";

const Page = async () => {
  const user = await userdata();
  if (!user) return null;

  return (
    <AnimateSlideIn direction="left" className="pb-4">
      <TopNavbar title="Tambah User PIC" backButton />
      <UserAdd userdata={user} />
    </AnimateSlideIn>
  );
};

export default Page;
