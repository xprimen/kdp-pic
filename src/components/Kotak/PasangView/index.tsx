"use client";
import { Loading, Notice, BoxRow } from "../../Mobile";
import { Box, ScanLine, QrCode as Code } from "lucide-react";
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

const PasangView = ({ userdata }: Props) => {
  const router = useRouter();
  const { data, isFetching } = useQuery({
    queryKey: ["kotakIdle"],
    queryFn: async (): Promise<TKotak[]> => {
      const { accessToken } = (await queryClient.getQueryData(["token"])) as {
        accessToken: string;
      };
      const data = await getKotak(accessToken);
      const filterIdle = data.filter(
        (dt: TKotak) => dt.id_status_kotak === 1 || dt.id_status_kotak === 3,
      );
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
        href="/secure/kotak/pasang/scan"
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
            <BoxRow item={dt} location={false}>
              <button
                className="square"
                aria-label={"QR " + dt.id_kotak}
                onClick={() => router.push("/cetak_qrcode/" + dt.id_kotak)}
              >
                <Code size={22} />
              </button>
            </BoxRow>
            {userdata.role === "2" && dt.id_pk === null && (
              <CardFooter className="p-0">
                <Link
                  href={`/secure/kotak/pasang/${dt.id}`}
                  className="box-action"
                >
                  <Box size="14" />
                  <span>Pasang</span>
                </Link>
              </CardFooter>
            )}
            {userdata.role === "3" && dt.id_pk === userdata.id && (
              <CardFooter className="p-0">
                <Link
                  href={`/secure/kotak/pasang/${dt.id}`}
                  className="box-action"
                >
                  <Box size="14" />
                  <span>Pasang</span>
                </Link>
              </CardFooter>
            )}
          </div>
        ))
      )}
    </div>
  );
};
export default PasangView;
