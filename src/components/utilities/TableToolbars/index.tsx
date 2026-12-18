import { SlidersHorizontal, Search } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
  SheetDescription,
  SheetClose,
} from "../../ui/sheet";
import Link from "next/link";
import { useState } from "react";
export function useFilters() {
  const [query, search] = useState(""),
    [choice, select] = useState("");
  return {
    query,
    search,
    choice,
    select,
    matches: (value: string, option: string) =>
      (!choice || choice === option) &&
      value.toLowerCase().includes(query.trim().toLowerCase()),
  };
}
export default function TableToolbars({
  href,
  label,
  icon,
  filters: f,
  options,
  pic = false,
  secondary,
}: {
  href: string;
  label: string;
  icon: React.ReactNode;
  filters: ReturnType<typeof useFilters>;
  options: string[];
  pic?: boolean;
  secondary?: { href: string; label: string; icon: React.ReactNode };
}) {
  const input = (
    <div className="credential">
      <Search />
      <input
        className="w-full"
        aria-label="Cari"
        placeholder={pic ? "Cari nama atau username" : "Cari kotak atau nama"}
        value={f.query}
        onChange={(e) => f.search(e.target.value)}
      />
    </div>
  );
  return (
    <>
      {pic && input}
      <div className="tools">
        <Link className="primary-action" href={href}>
          {icon}
          {label}
        </Link>
        {secondary && (
          <Link className="primary-action" href={secondary.href}>
            {secondary.icon}
            {secondary.label}
          </Link>
        )}
        <Sheet>
          <SheetTrigger>
            <SlidersHorizontal size={19} />
            Filter{f.choice || (!pic && f.query) ? " •" : ""}
          </SheetTrigger>
          <SheetContent side="bottom">
            <SheetTitle>Filter {pic ? "PIC" : "kotak"}</SheetTitle>
            <SheetDescription>
              {pic ? "Pilih wilayah" : "Cari dalam daftar ini"}
            </SheetDescription>
            {!pic && input}
            <div className="flex flex-wrap gap-2">
              {["", ...options].map((v) => (
                <button
                  key={v}
                  className="pill"
                  aria-pressed={v === f.choice}
                  onClick={() => f.select(v)}
                >
                  {v || "Semua"}
                </button>
              ))}
            </div>
            <div className="tools">
              <SheetClose className="primary-action">Lihat hasil</SheetClose>
              <button
                onClick={() => {
                  f.search("");
                  f.select("");
                }}
              >
                Reset
              </button>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
}
