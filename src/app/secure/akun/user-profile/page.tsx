import TopNavbar from "@/components/TopNavbar";
import UserProfile from "@/components/UserProfile";
import { userdata } from "@/lib/utils-server";

const Page = async () => {
  const user = await userdata();
  if (!user) return null;

  return (
    <>
      <TopNavbar backButton title="Data Profil" />
      <UserProfile userdata={user} />
    </>
  );
};

export default Page;
