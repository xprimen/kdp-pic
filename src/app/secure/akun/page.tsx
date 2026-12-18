import AkunLogout from "@/components/AkunLogout";
import BottomNavbar from "@/components/BottomNavbar";
import TopNavbar from "@/components/TopNavbar";
import { Label } from "@/components/ui/label";
import UserInfo from "@/components/UserInfo";
import { userdata } from "@/lib/utils-server";
import { ChevronRight, KeyRoundIcon, UserRound } from "lucide-react";
import Link from "next/link";

const links = [
  {
    title: "Data profil",
    href: "/secure/akun/user-profile",
    icon: <UserRound />,
  },
  {
    title: "Ganti kata sandi",
    href: "/secure/akun/ganti-password",
    icon: <KeyRoundIcon />,
  },
];

const Akun = async () => {
  const user = await userdata();
  if (!user) return null;

  return (
    <>
      <TopNavbar title="Akun" />
      <BottomNavbar role={user.role} />
      <div className="stack account">
        <UserInfo userdata={user} />
        {links.map((link) => (
          <Link
            key={link.title}
            href={link.href}
            prefetch={true}
            className="surface flex items-center gap-4"
          >
            {link.icon}
            <Label className="flex-1">{link.title}</Label>
            <ChevronRight className="self-end" />
          </Link>
        ))}
        <AkunLogout />
      </div>
    </>
  );
};

export default Akun;
