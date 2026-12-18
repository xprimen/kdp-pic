import BottomNavbar from "@/components/BottomNavbar";
import KotakTabs from "@/components/Kotak/Tabs";
import TopNavbar from "@/components/TopNavbar";
import { userdata } from "@/lib/utils-server";

async function Kotak() {
  const user = await userdata();
  if (!user) return null;

  return (
    <>
      <TopNavbar title="Kotak" />
      <BottomNavbar role={user.role} />
      <KotakTabs userdata={user} />
    </>
  );
}

export default Kotak;
