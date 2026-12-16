"use client";
import { Loading, Notice, BoxRow } from "../../Mobile";
import {
  Box,
  ScanLine,
  QrCode as Code,
  CalendarDays,
  PencilLine,
} from "lucide-react";
import TableToolbars, {
  useFilters,
} from "@/components/utilities/TableToolbars";
import { getKotak } from "@/lib/actions/kotak";
import { queryClient } from "@/lib/utils";
import { LoginDataResponse, TKotak, statusMessage as statuses } from "@/types";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CardFooter } from "@/components/ui/card";
type Props = {
  userdata: LoginDataResponse;
};

const BukaView = ({ userdata }: Props) => {
  const router = useRouter();
  const { data, isFetching } = useQuery({
    queryKey: ["kotakTerpasang"],
    queryFn: async (): Promise<TKotak[]> => {
      const { accessToken } = (await queryClient.getQueryData(["token"])) as {
        accessToken: string;
      };
      const data = await getKotak(accessToken);
      const filterIdle = data.filter((dt: TKotak) => dt.id_status_kotak === 2);
      return filterIdle;
    },
  });

  const f = useFilters();
  const rows = data?.filter((d) =>
    f.matches(
      d.id_kotak +
        " " +
        (d.PkUser?.nama || d.PwUser?.nama) +
        " " +
        d.alamat_penempatan,
      statuses[d.id_status_kotak],
    ),
  );
  return (
    <div className="stack px-4">
      <TableToolbars
        href="/secure/kotak/buka/scan"
        label="Scan kotak"
        icon={<ScanLine />}
        filters={f}
        options={Array.from(
          new Set(data?.map((d) => statuses[d.id_status_kotak])),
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
              : "Belum ada kotak di tab ini."}
        </Notice>
      ) : (
        rows.map((dt) => (
          <div key={dt.id} className="boxgroup">
            <BoxRow item={dt} location={true}>
              <button
                className="square"
                aria-label={"QR " + dt.id_kotak}
                onClick={() => router.push("/cetak_qrcode/" + dt.id_kotak)}
              >
                <Code size={22} />
              </button>
            </BoxRow>
            <p className="flex gap-2 items-center px-3 pb-3">
              <CalendarDays size={16} />
              {dt.tgl_start &&
                new Date(dt.tgl_start).toLocaleDateString("id-ID", {
                  dateStyle: "long",
                })}
            </p>
            {userdata.role === "2" && dt.id_pk === null && (
              <>
                <CardFooter className="grid grid-cols-2 justify-between p-0">
                  <Link
                    href={`/secure/kotak/pasang/${dt.id}`}
                    className="box-action"
                  >
                    <PencilLine size="14" />
                    <span>Edit</span>
                  </Link>
                  <Link
                    href={`/secure/kotak/buka/${dt.id}`}
                    className="box-action"
                  >
                    <Box size="14" />
                    <span>Buka</span>
                  </Link>
                </CardFooter>
              </>
            )}
            {userdata.role === "3" && dt.id_pk === userdata.id && (
              <>
                <CardFooter className="grid grid-cols-2 justify-between p-0">
                  <Link
                    href={`/secure/kotak/pasang/${dt.id}`}
                    className="box-action"
                  >
                    <PencilLine size="14" />
                    <span>Edit</span>
                  </Link>
                  <Link
                    href={`/secure/kotak/buka/${dt.id}`}
                    className="box-action"
                  >
                    <Box size="14" />
                    <span>Buka</span>
                  </Link>
                </CardFooter>
              </>
            )}
          </div>
        ))
      )}
    </div>
  );
};
export default BukaView;
