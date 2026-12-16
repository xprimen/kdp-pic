import QueryClientWrapper from "@/components/QueryClientWrapper";
import { getRefreshToken } from "@/lib/utils-server";
import React from "react";

type Props = {
  children: React.ReactNode;
};

async function AdminLayout({ children }: Props) {
  const refreshToken = (await getRefreshToken()) || "";

  return (
    <QueryClientWrapper refreshToken={refreshToken}>
      {children}
    </QueryClientWrapper>
  );
}

export default AdminLayout;
