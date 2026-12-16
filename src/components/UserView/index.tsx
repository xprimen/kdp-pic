"use client";
import { getUsers } from "@/lib/actions/users";
import { queryClient } from "@/lib/utils";
import { useQuery } from "@tanstack/react-query";
import { Plus, MapPin, ChevronRight } from "lucide-react";
import { Initials, Loading, Notice } from "../Mobile";
import TableToolbars, { useFilters } from "../utilities/TableToolbars";

const UserView = () => {
  const { data: users, isFetching } = useQuery({
    queryKey: ["userspk"],
    queryFn: async () => {
      const { accessToken } = (await queryClient.getQueryData(["token"])) as {
        accessToken: string;
      };
      return getUsers(accessToken);
    },
  });

  const f = useFilters();
  const rows = users?.filter((u) =>
    f.matches(u.nama + " " + u.username, u.mawil.nama_mawil),
  );
  return (
    <section className="stack px-4">
      <TableToolbars
        pic
        href="/secure/users/add"
        label="Tambah PIC"
        icon={<Plus />}
        filters={f}
        options={Array.from(
          new Set(users?.map((u) => u.mawil.nama_mawil).filter(Boolean)),
        )}
      />
      {isFetching ? (
        <Loading />
      ) : rows?.length ? (
        rows.map((u) => (
          <details className="person" key={u.username}>
            <summary className="flexline">
              <Initials name={u.nama} />
              <div className="flex-1">
                <b>{u.nama}</b>
                <p>@{u.username}</p>
                <p className="flex items-center gap-1">
                  <MapPin size={14} />
                  {u.mawil.nama_mawil} • {u.sub_mawil.nama_submawil}
                </p>
              </div>
              <ChevronRight size={20} />
            </summary>
            <p className="pt-3">
              {u.alamat || "Alamat belum tersedia"} ·{" "}
              {u.tlp || "Telepon belum tersedia"}
            </p>
          </details>
        ))
      ) : (
        <Notice>
          {users ? "Tidak ada PIC yang cocok." : "Daftar PIC gagal dimuat."}
        </Notice>
      )}
    </section>
  );
};
export default UserView;
