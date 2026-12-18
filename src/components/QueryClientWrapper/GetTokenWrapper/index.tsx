"use client";
import { Button } from "@/components/ui/button";
import { ToastAction } from "@/components/ui/toast";
import { useToast } from "@/components/ui/use-toast";
import { logoutAction } from "@/lib/actions/login";
import { getUserProfile } from "@/lib/actions/users";
import { decodeToken } from "@/lib/utils";
import { LoginDataResponse, TUserProfile } from "@/types";
import { useQuery } from "@tanstack/react-query";
import axios, { AxiosError } from "axios";
import { usePathname, useRouter } from "next/navigation";
import { PropsWithChildren, useCallback, useEffect } from "react";

const GetTokenWrapper = ({
  children,
  refreshToken,
  accessToken = "",
}: PropsWithChildren<{ refreshToken?: string | ""; accessToken?: string }>) => {
  const router = useRouter();
  const { toast } = useToast();
  const pathname = usePathname();
  const { data, isPending, refetch } = useQuery({
    queryKey: ["token"],
    enabled: Boolean(refreshToken),
    initialData: accessToken ? { accessToken } : undefined,
    initialDataUpdatedAt: 0,
    refetchInterval: 1000 * 60,
    staleTime: 1000 * 30,
    queryFn: async () => {
      try {
        const res = await axios.get(`${process.env.BASE_API}/token`, {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${refreshToken}`,
          },
        });
        return res.data ?? null;
      } catch (error) {
        const axiosError = error as AxiosError;
        if (axiosError.response?.status === 403 || axiosError.response?.status === 401) {
          await logoutAction();
        }
        throw error;
      }
    },
  });

  const { data: userProfile } = useQuery({
    queryKey: ["userProfile"],
    queryFn: async () => {
      const decodedToken = decodeToken<LoginDataResponse>(data.accessToken);
      return getUserProfile(data.accessToken, decodedToken.id);
    },
    enabled: Boolean(data?.accessToken),
  });

  const showInfo = useCallback(
    (userdataProfile: TUserProfile | undefined) => {
      if (
        userdataProfile &&
        Object.values(userdataProfile).some((value) => value === null) &&
        pathname !== "/secure/akun/user-profile"
      ) {
        return toast({
          title: "Informasi",
          variant: "default",
          className: "border-info-foreground",
          description: (
            <>
              <div className="flex flex-col space-y-2 items-start">
                <span className="text-sm">
                  Silahkan lengkapi data diri Anda untuk dapat menggunakan
                  aplikasi ini
                </span>
                <ToastAction
                  altText="Lengkapi Profil"
                  className="bg-primary text-primary-foreground hover:bg-secondary hover:text-secondary-foreground"
                  onClick={() => router.push("/secure/akun/user-profile")}
                >
                  Lengkapi Profil
                </ToastAction>
              </div>
            </>
          ),
        });
      }
      return null;
    },
    [pathname, router, toast],
  );

  useEffect(() => {
    if (userProfile) showInfo(userProfile);
  }, [showInfo, userProfile]);

  // The protected forms read the existing query cache when they mount.
  if (!data?.accessToken) {
    return (
      <main className="max-w-screen-sm mx-auto p-4">
        {isPending ? (
          <div
            className="animate-pulse h-48 rounded-2xl bg-white"
            role="status"
            aria-label="Memuat halaman"
          />
        ) : (
          <section className="surface stack">
            <p>Halaman belum dapat dimuat. Periksa koneksi Anda.</p>
            <Button onClick={() => refetch()}>Coba lagi</Button>
            <button onClick={() => logoutAction()}>Keluar</button>
          </section>
        )}
      </main>
    );
  }
  return <div>{children}</div>;
};

export default GetTokenWrapper;
