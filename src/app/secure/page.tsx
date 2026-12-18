import BottomNavbar from "@/components/BottomNavbar";
import Summary from "@/components/Summary";
import UserGreeting from "@/components/UserGreeting";
import { userdata } from "@/lib/utils-server";

async function Dashboard() {
  const user = await userdata();
  if (!user) return null;

  return (
    <div className="pb-20">
      <BottomNavbar role={user.role} />
      <UserGreeting userdata={user} />
      <Summary userdata={user} />
    </div>
  );
}

export default Dashboard;
