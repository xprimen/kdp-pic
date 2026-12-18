"use server";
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
