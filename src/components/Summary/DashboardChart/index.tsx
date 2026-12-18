import { Loading, Notice } from "../../Mobile";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  getGrafiksetoranGlobal,
  getGrafiksetoranPW,
} from "@/lib/actions/kotak";
import { numberToString, queryClient } from "@/lib/utils";
import { TChartKotak } from "@/types";
import { useQuery } from "@tanstack/react-query";
import React from "react";
const months = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];

const DashboardChart = () => {
  const [year, setYear] = React.useState(
    new Intl.DateTimeFormat("id-ID", { year: "numeric" }).format(new Date()),
  ); //Tahun Grafik

  const { data, isFetching } = useQuery({
    queryKey: ["historyKotakSetor", year],
    queryFn: async (): Promise<any> => {
      const { accessToken } = (await queryClient.getQueryData(["token"])) as {
        accessToken: string;
      };

      const data_pw = (await getGrafiksetoranPW(
        accessToken,
        Number(year),
      )) as TChartKotak[];

      const data_global = (await getGrafiksetoranGlobal(
        accessToken,
        Number(year),
      )) as TChartKotak[];

      const data_global_edit = data_global.filter((d) =>
        d.month_year.includes(String(year)),
      );

      const res = months.map((month, key: number) => {
        const dataPW = data_pw.find((d, index) => {
          if (Number(year) === 2024) {
            return index === key - 10;
          } else {
            return index === key;
          }
        });
        const dataGLobal = data_global_edit.find((d, index) => {
          if (Number(year) === 2024) {
            return index === key - 10;
          } else {
            return index === key;
          }
        });
        return {
          month,
          donasiPW: Number(dataPW?.total_pendapatan) || 0,
          donasiGlobal: Number(dataGLobal?.total_pendapatan) || 0,
        };
      });

      return res;
    },
  });

  return (
    <section className="surface chart">
      <div className="flexline">
        <h2>Grafik setoran</h2>
        <select
          aria-label="Tahun setoran"
          value={year}
          onChange={(e) => setYear(e.target.value)}
        >
          {Array.from({ length: new Date().getFullYear() - 2023 }, (_, i) => (
            <option key={i}>{2024 + i}</option>
          ))}
        </select>
      </div>
      {isFetching ? (
        <Loading />
      ) : !data ? (
        <Notice>Grafik belum tersedia.</Notice>
      ) : (
        <ResponsiveContainer width="100%" height={180}>
          <BarChart
            data={data}
            margin={{ left: 0, right: 0, top: 20, bottom: 0 }}
            barGap={1}
          >
            <CartesianGrid vertical={false} stroke="var(--line)" />
            <XAxis
              dataKey="month"
              interval={0}
              tickFormatter={(m) => m.slice(0, 3)}
              fontSize={9}
              tickLine={false}
            />
            <YAxis
              width={44}
              domain={[0, (dataMax: number) => Math.ceil(dataMax * 1.15) || 1]}
              tickFormatter={(n) =>
                Intl.NumberFormat("id-ID", { notation: "compact" }).format(n)
              }
              tickLine={false}
              fontSize={9}
            />
            <Tooltip
              formatter={(v) => "Rp" + numberToString(Number(v))}
              contentStyle={{ borderRadius: 12, fontSize: 12 }}
            />
            <Bar
              dataKey="donasiPW"
              name="Setoran Anda"
              fill="var(--green)"
              radius={[3, 3, 0, 0]}
            />
            <Bar
              dataKey="donasiGlobal"
              name="Setoran global"
              fill="var(--gold)"
              radius={[3, 3, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      )}
      <div className="keys">
        <span>Setoran Anda</span>
        <span>Setoran global</span>
      </div>
    </section>
  );
};
export default DashboardChart;
