import BottomNavbar from "@/components/BottomNavbar";
import TopNavbar from "@/components/TopNavbar";
import UserView from "@/components/UserView";
import { userdata } from "@/lib/utils-server";

const Users = async () => {
  const user = await userdata();
  if (!user) return null;

  return (
    <>
      <TopNavbar title="User PIC" />
      <UserView />
      <BottomNavbar role={user.role} />
    </>
  );
};

export default Users;
