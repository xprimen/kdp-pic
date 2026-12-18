import TopNavbar from "@/components/TopNavbar";
import UserChangePassword from "@/components/UserChangePassword";
import { userdata } from "@/lib/utils-server";

const GantiPassword = async () => {
  const user = await userdata();
  if (!user) return null;

  return (
    <>
      <TopNavbar backButton title="Ganti Password" />
      <UserChangePassword userdata={user} />
    </>
  );
};

export default GantiPassword;
