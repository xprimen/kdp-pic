import { Box, MapPin } from "lucide-react";
import { TKotak, statusMessage } from "@/types";
export function Initials({ name = "" }: { name?: string }) {
  return (
    <span className="initials">
      {name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((x) => x[0])
        .join("")
        .toUpperCase()}
    </span>
  );
}
export function Cube() {
  return (
    <span className="cube">
      <Box />
    </span>
  );
}
export function Badge({ status }: { status: number }) {
  return (
    <span className="badge" data-status={status}>
      {statusMessage[status] || "—"}
    </span>
  );
}
export function BoxRow({
  item,
  children,
  location = false,
}: {
  item: TKotak;
  children?: React.ReactNode;
  location?: boolean;
}) {
  return (
    <article className="boxrow">
      <div className="flexline">
        <Cube />
        <div className="flex-1 min-w-0">
          <b>{item.id_kotak}</b>
          <p>{item.PkUser?.nama || item.PwUser?.nama}</p>
        </div>
        <Badge status={item.id_status_kotak} />
        {children}
      </div>
      {location && item.alamat_penempatan && (
        <p className="flex items-center gap-2 mt-2">
          <MapPin size={16} />
          {item.alamat_penempatan}
        </p>
      )}
    </article>
  );
}
export function Loading() {
  return (
    <div
      role="status"
      aria-label="Memuat"
      className="animate-pulse rounded-2xl bg-slate-100 h-24"
    />
  );
}
export function Notice({ children }: { children: React.ReactNode }) {
  return (
    <p className="notice" role="status">
      {children}
    </p>
  );
}
