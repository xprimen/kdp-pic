"use client";
import TopNavbar from "@/components/TopNavbar";
import { Button } from "@/components/ui/button";
import AnimateSlideIn from "@/components/utilities/AnimateSlideInRight";
import { getKotak } from "@/lib/actions/kotak";
import useCurrentLocation from "@/lib/useCurrentLocation";
import { queryClient } from "@/lib/utils";
import { TGeocodeMarkers, TKotak } from "@/types";
import { useQuery } from "@tanstack/react-query";
import { Loader, RotateCw } from "lucide-react";
import dynamic from "next/dynamic";

const Map = dynamic(() => import("@/components/Map"), { ssr: false });

const Maps = () => {
  const { location, error } = useCurrentLocation();
  const { data, isFetching } = useQuery({
    queryKey: ["kotak-terpasang"],
    queryFn: async (): Promise<TGeocodeMarkers> => {
      const { accessToken } = (await queryClient.getQueryData(["token"])) as {
        accessToken: string;
      };
      const data = await getKotak(accessToken);
      const filterData = data.filter((dt: TKotak) => dt.id_status_kotak === 2);
      return filterData.map((d: TKotak) => {
        const geocode = d.latlang?.split(",");
        const lat = geocode ? Number(geocode[0]) : 0;
        const lng = geocode ? Number(geocode[1]) : 0;
        const { latlang, ...sendData } = d;
        return {
          geocode: [lat, lng],
          data: sendData,
        };
      });
    },
  });

  return (
    <AnimateSlideIn direction="left" className="pb-4">
      <TopNavbar
        title="Peta Kotak"
        backButton
        rightButtons={
          <Button
            onClick={() => window.location.reload()}
            type="button"
            variant="outline"
            className="shadow-lg rounded-full p-2"
          >
            <RotateCw />
          </Button>
        }
      />
      <div className="flex h-[calc(100dvh-80px)]">
        {isFetching ? (
          <div className="m-auto">
            <Loader className="mr-2 h-8 w-8 animate-spin" />
          </div>
        ) : error ? (
          <p className="notice mx-auto">
            Lokasi tidak tersedia. Izinkan akses lokasi lalu muat ulang peta.
          </p>
        ) : (
          <Map
            center={[location.latitude, location.longitude]}
            markers={data}
          />
        )}
      </div>
    </AnimateSlideIn>
  );
};

export default Maps;
