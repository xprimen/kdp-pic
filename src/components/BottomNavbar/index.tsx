"use client";
import { BoxIcon, Home, UserRound, Users } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

type TLinks = {
  title: string;
  href: string;
  icon: React.ReactNode;
};

const linksPW: TLinks[] = [
  {
    title: "Beranda",
    href: "/secure",
    icon: <Home size={23} />,
  },
  {
    title: "PIC",
    href: "/secure/users",
    icon: <Users size={23} />,
  },
  {
    title: "Kotak",
    href: "/secure/kotak",
    icon: <BoxIcon size={23} />,
  },
  {
    title: "Akun",
    href: "/secure/akun",
    icon: <UserRound size={23} />,
  },
];
const linksPK: TLinks[] = [
  {
    title: "Beranda",
    href: "/secure",
    icon: <Home size={23} />,
  },
  {
    title: "Kotak",
    href: "/secure/kotak",
    icon: <BoxIcon size={23} />,
  },
  {
    title: "Akun",
    href: "/secure/akun",
    icon: <UserRound size={23} />,
  },
];

type Props = {
  role: string;
};

const BottomNavbar = ({ role }: Props) => {
  const currentPath = usePathname();
  const links = role === "2" ? linksPW : linksPK;

  return (
    <nav className="dock">
      {" "}
      {links?.map((link) => (
        <Link
          replace
          key={link.title}
          href={link.href}
          aria-current={currentPath === link.href ? "page" : undefined}
        >
          {link.icon}
          <span>{link.title}</span>
        </Link>
      ))}
    </nav>
  );
};

export default BottomNavbar;
