"use client";
import { ArrowLeft } from "lucide-react";
import { Button } from "../ui/button";

type Props = {
  backButton?: boolean;
  title: string;
  rightButtons?: React.ReactNode;
  sticky?: "sticky" | "relative" | "absolute" | "fixed" | "static";
};
const TopNavbar = ({
  backButton = false,
  title = "Beranda",
  rightButtons,
  sticky = "sticky",
}: Props) => {
  return (
    <div
      className={`${sticky} topbar out-of-range:shadow-lg top-0 w-full mx-auto z-10 max-w-screen-sm max-h-20 h-20`}
    >
      {/* <div className="w-full max-h-[60px] h-[60px]"> */}
      <div className="flex items-center justify-center h-full px-2">
        {backButton && (
          <div className="flex justify-center min-w-14">
            <Button
              variant="default"
              size="icon"
              onClick={() => window.history.back()}
              className="rounded-full shadow-lg bg-white hover:bg-slate-200 text-slate-600"
            >
              <ArrowLeft />
            </Button>
          </div>
        )}
        <div className="flex-1 px-2 page-title">
          {(
            {
              Kotak: "Kotak donasi",
              "User PIC": "Daftar PIC",
              Akun: "Akun saya",
              "Ganti Password": "Ganti kata sandi",
            } as Record<string, string>
          )[title] || title}
        </div>
        {rightButtons || (backButton && <div className="min-w-14" />)}
      </div>
    </div>
  );
};

export default TopNavbar;
