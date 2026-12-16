import { Cube, Loading, Notice } from "../../Mobile";
import Link from "next/link";
import { MapPin, ChevronRight } from "lucide-react";
import { getKotak, getKotakSetor } from "@/lib/actions/kotak";
import { queryClient } from "@/lib/utils";
import { TKotak, TKotakSetor } from "@/types";
import { useQuery } from "@tanstack/react-query";

const TotalKotak = () => {
  const { data, isFetching } = useQuery({
    queryKey: ["kotakDashboard"],
    queryFn: async (): Promise<{
      total: number;
      belumSetor: number;
      terpasang: number;
      idle: number;
    }> => {
      const { accessToken } = (await queryClient.getQueryData(["token"])) as {
        accessToken: string;
      };
      const data = await getKotak(accessToken);
      const kotakTerpasang = data.filter(
        (dt: TKotak) => dt.id_status_kotak === 2,
      );
      const kotakIdle = data.filter((dt: TKotak) => dt.id_status_kotak === 1);

      let kotakBelumSetor = (await getKotakSetor(accessToken)) as TKotakSetor[];
      kotakBelumSetor = kotakBelumSetor.filter(
        (dt: TKotakSetor) => dt.id_status_kotak === 3,
      );

      const totalKotak = kotakIdle.length + kotakTerpasang.length;

      return {
        total: totalKotak,
        terpasang: kotakTerpasang.length,
        idle: kotakIdle.length,
        belumSetor: kotakBelumSetor.length,
      };
    },
    refetchOnMount: true,
  });

  if (!data)
    return isFetching ? (
      <Loading />
    ) : (
      <Notice>Data kotak belum tersedia.</Notice>
    );
  const parts = [data.terpasang, data.idle, data.belumSetor];
  return (
    <section className="surface">
      <div className="flexline">
        <h2 className="flex items-center gap-2">
          <Cube />
          {data.total} Kotak
        </h2>
        <Link className="maplink" href="/secure/maps">
          <MapPin size={19} />
          Peta kotak
          <ChevronRight size={16} />
        </Link>
      </div>
      <div className="meter">
        {parts.map((n, i) => (
          <span key={i} style={{ flexGrow: n }} />
        ))}
      </div>
      <div className="counts">
        {["Terpasang", "Idle", "Pending"].map((v, i) => (
          <span key={i}>
            {parts[i]} {v}
          </span>
        ))}
      </div>
    </section>
  );
};
export default TotalKotak;
