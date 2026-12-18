"use client";
import {
  getHanyaSetoranPW,
  getTotalDonasi,
  getTotalSetor,
} from "@/lib/actions/kotak";
import { numberToString, queryClient } from "@/lib/utils";
import { useQuery } from "@tanstack/react-query";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { Loading, Notice } from "../Mobile";
import DashboardChart from "./DashboardChart";
import KotakScrollHorizontal from "./KotakScrollHorizontal";
import TotalKotak from "./TotalKotak";
import { LoginDataResponse } from "@/types";

type Props = {
  userdata: LoginDataResponse;
};

const Summary = ({ userdata }: Props) => {
  const { data: total, isError } = useQuery({
    queryKey: ["totalDonasi"],
    queryFn: async () => {
      const { accessToken } = (await queryClient.getQueryData(["token"])) as {
        accessToken: string;
      };
      const dataTotalDonasi = (await getTotalDonasi(accessToken)) as {
        total_pendapatan: string;
        month_year: string;
      };
      const dataTotalSetor = (await getTotalSetor(accessToken)) as {
        total_pendapatan: string;
        month_year: string;
      };

      const dataTotalSetorPW = (await getHanyaSetoranPW(accessToken)) as {
        total_pendapatan: string;
        month_year: string;
      };

      return {
        total_setor_pw: {
          month_year: dataTotalSetorPW
            ? dataTotalSetorPW?.month_year
            : new Intl.DateTimeFormat("id-ID", {
                year: "numeric",
                month: "short",
              }).format(new Date()),
          nilai: dataTotalSetorPW
            ? numberToString(Number(dataTotalSetorPW.total_pendapatan))
            : 0,
        },
        total_donasi: {
          month_year: dataTotalDonasi?.month_year,
          nilai: numberToString(Number(dataTotalDonasi.total_pendapatan)),
        },
        total_setor: {
          month_year: dataTotalSetor
            ? dataTotalSetor.month_year
            : Intl.DateTimeFormat("id-ID", {
                year: "numeric",
                month: "short",
              }).format(new Date()),
          nilai: dataTotalSetor
            ? numberToString(Number(dataTotalSetor.total_pendapatan))
            : 0,
        },
      };
    },
    refetchOnMount: true,
  });

  const [hidden, setHidden] = useState(false);
  const amount = (v: string | number) => (hidden ? "••••••" : "Rp" + v);
  return (
    <div className="overview">
      {isError ? (
        <Notice>Ringkasan belum dapat dimuat.</Notice>
      ) : !total ? (
        <Loading />
      ) : (
        <section className="money donation">
          <button
            className="flex items-center gap-3"
            onClick={() => setHidden(!hidden)}
            aria-pressed={hidden}
            aria-label={hidden ? "Tampilkan nominal" : "Sembunyikan nominal"}
          >
            Total donasi {hidden ? <EyeOff size={21} /> : <Eye size={21} />}
          </button>
          <strong>{amount(total.total_donasi.nilai)}</strong>
          <div className="split">
            {userdata.role === "2" && (
              <div>
                Disetor PW<b>{amount(total.total_setor_pw.nilai || 0)}</b>
              </div>
            )}
            <div>
              Total disetor<b>{amount(total.total_setor.nilai || 0)}</b>
            </div>
          </div>
        </section>
      )}
      <TotalKotak />
      <DashboardChart />
      <KotakScrollHorizontal />
    </div>
  );
};
export default Summary;
