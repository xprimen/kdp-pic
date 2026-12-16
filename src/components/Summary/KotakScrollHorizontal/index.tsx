import { BoxRow, Loading, Notice } from "../../Mobile";
import { getKotak } from "@/lib/actions/kotak";
import { queryClient } from "@/lib/utils";
import { TKotak } from "@/types";
import { useQuery } from "@tanstack/react-query";
import { ChevronRight, MapPin } from "lucide-react";
import Link from "next/link";
import React from "react";

const KotakScrollHorizontal = () => {
  const { data, isFetching } = useQuery({
    queryKey: ["kotak"],
    queryFn: async (): Promise<TKotak[]> => {
      const { accessToken } = (await queryClient.getQueryData(["token"])) as {
        accessToken: string;
      };
      const data = await getKotak(accessToken);
      // const filterIdle = data.filter(
      //   (dt: TKotak) => dt.id_status_kotak === 1 || dt.id_status_kotak === 3
      // );
      return data;
    },
    // refetchOnWindowFocus: true,
  });

  return (
    <section className="stack">
      <div className="flexline">
        <h2>Daftar kotak</h2>
        <Link className="maplink" href="/secure/kotak?tab=pasang">
          Detail
          <ChevronRight />
        </Link>
      </div>
      {isFetching ? (
        <Loading />
      ) : data?.length ? (
        data.map((item) => (
          <BoxRow key={item.id} item={item} location>
            {item.id_status_kotak === 2 && (
              <Link
                className="square"
                aria-label="Peta kotak"
                href="/secure/maps"
              >
                <MapPin />
              </Link>
            )}
          </BoxRow>
        ))
      ) : (
        <Notice>Data kotak belum tersedia.</Notice>
      )}
    </section>
  );
};
export default KotakScrollHorizontal;
