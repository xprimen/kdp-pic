import QueryClientWrapper from "@/components/QueryClientWrapper";
import { getAccessToken, getRefreshToken } from "@/lib/utils-server";
import React from "react";

type Props = {
  children: React.ReactNode;
};

async function AdminLayout({ children }: Props) {
  const [refreshToken, accessToken] = await Promise.all([
    getRefreshToken(),
    getAccessToken(),
  ]);

  return (
    <QueryClientWrapper
      refreshToken={refreshToken || ""}
      accessToken={accessToken || ""}
    >
      {children}
    </QueryClientWrapper>
  );
}

export default AdminLayout;
