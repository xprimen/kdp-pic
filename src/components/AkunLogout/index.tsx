"use client";
import { logoutAction } from "@/lib/actions/login";
import { Button } from "../ui/button";
import { queryClient } from "@/lib/utils";

const AkunLogout = () => {
  return (
    <Button
      variant="outline"
      onClick={async () => {
        queryClient.removeQueries();
        await logoutAction();
      }}
      className="mx-4 mt-4 uppercase bg-green-500 hover:bg-green-600 text-white hover:text-white border-0"
    >
      Logout
    </Button>
  );
};

export default AkunLogout;
