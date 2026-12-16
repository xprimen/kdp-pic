"use client";
import { LoginDataResponse, TUserProfile } from "@/types";
import { Initials } from "../Mobile";
import { useQuery } from "@tanstack/react-query";
import { queryClient } from "@/lib/utils";
import { getUserProfile } from "@/lib/actions/users";

type Props = {
  userdata: LoginDataResponse;
};
const UserGreeting = ({ userdata }: Props) => {
  const { data: userProfile } = useQuery({
    queryKey: ["userProfile"],
    queryFn: async () => {
      const { accessToken } = (await queryClient.getQueryData(["token"])) as {
        accessToken: string;
      };
      const userProfile = (await getUserProfile(
        accessToken,
        userdata.id,
      )) as TUserProfile;
      return userProfile;
    },
  });

  const name = userProfile?.nama || userdata.nama;
  return (
    <header className="hello">
      <div>
        <h1>Halo, {name}</h1>
        <p>
          {new Date().toLocaleDateString("id-ID", {
            month: "long",
            year: "numeric",
          })}
        </p>
      </div>
      <Initials name={name} />
    </header>
  );
};
export default UserGreeting;
