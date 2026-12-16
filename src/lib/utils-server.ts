import { LoginDataResponse } from "@/types";
import { cookies } from "next/headers";

export const userdata = async (): Promise<LoginDataResponse | null> => {
  const cookieStore = await cookies();
  const data = cookieStore.get("userdata")?.value;
  if (!data) return null;
  try {
    return JSON.parse(data) as LoginDataResponse;
  } catch {
    return null;
  }
};

export const getRefreshToken = async () => {
  const cookieStore = await cookies();
  return cookieStore.get("refreshToken")?.value;
};

export const getAccessToken = async () => {
  const cookieStore = await cookies();
  return cookieStore.get("token")?.value;
};
