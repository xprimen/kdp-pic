"use client";
import { Loading, Notice, Cube } from "../../Mobile";
import { GitPullRequestArrow, Truck } from "lucide-react";
import TableToolbars, {
  useFilters,
} from "@/components/utilities/TableToolbars";
import { getEkspedisiKotak } from "@/lib/actions/kotak";
import { queryClient } from "@/lib/utils";
import { TEkspedisiKotak } from "@/types";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";

const EkspedisiView = () => {
  const { data, isFetching } = useQuery({
    queryKey: ["ekspedisi"],
    queryFn: async (): Promise<TEkspedisiKotak[]> => {
      const { accessToken } = (await queryClient.getQueryData(["token"])) as {
        accessToken: string;
      };
      return await getEkspedisiKotak(accessToken);
    },
  });

  const f = useFilters();
  const rows = data?.filter((d) =>
    f.matches(
      d.pengirim.nama +
        " " +
        d.detail_kirim_kotaks?.map((k) => k.kotak.kode_kotak).join(" "),
      d.status_terima === 1 ? "Diterima" : "Menunggu",
    ),
  );
  return (
    <div className="stack px-4">
      <TableToolbars
        href="/secure/kotak/ekspedisi/kirim"
        label="Kirim kotak"
        icon={<Truck />}
        secondary={{
          href: "/secure/kotak/ekspedisi/tarik",
          label: "Tarik kotak",
          icon: <GitPullRequestArrow />,
        }}
        filters={f}
        options={Array.from(
          new Set(
            data?.map((d) => (d.status_terima === 1 ? "Diterima" : "Menunggu")),
          ),
        )}
      />
      {isFetching ? (
        <Loading />
      ) : !rows?.length ? (
        <Notice>
          {!data
            ? "Gagal memuat data."
            : f.query || f.choice
              ? "Tidak ada hasil yang cocok."
              : "Belum ada kiriman kotak."}
        </Notice>
      ) : (
        rows.map((dt) => (
          <Link
            key={dt.id}
            className="surface stack"
            href={"/secure/kotak/ekspedisi/" + dt.id}
          >
            <div className="flexline">
              <Cube />
              <b className="flex-1">Dari {dt.pengirim.nama}</b>
              <span
                className="badge"
                data-status={dt.status_terima === 1 ? 2 : 0}
              >
                {dt.status_terima === 1 ? "Diterima" : "Menunggu"}
              </span>
            </div>
            <p>
              {dt.detail_kirim_kotaks
                ?.map((k) => k.kotak.kode_kotak)
                .join(", ")}
            </p>
            <p>
              Penerima #{dt.id_penerima} ·{" "}
              {new Date(dt.tgl_kirim).toLocaleDateString("id-ID")}
            </p>
          </Link>
        ))
      )}
    </div>
  );
};
export default EkspedisiView;
