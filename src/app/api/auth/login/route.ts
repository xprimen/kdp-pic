import { decodeToken } from "@/lib/utils";
import { LoginDataResponse, LoginFormInput } from "@/types";
import axios, { AxiosResponse } from "axios";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const values = (await request.json()) as LoginFormInput;

    const res: AxiosResponse = await axios.post(
      process.env.BASE_API + "/login",
      values,
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    const accessToken = res.data.accessToken;
    const refreshToken = res.data.refreshToken;
    const decodedData = decodeToken<LoginDataResponse>(accessToken);

    if (decodedData.role === "1001") {
      return NextResponse.json(
        {
          success: false,
          message: "Login Gagal, User Tidak Memiliki Akses",
        },
        { status: 403 }
      );
    }

    const dataSave: LoginDataResponse = {
      role: String(decodedData.role),
      nama: decodedData.nama,
      userid: decodedData.userid,
      id: decodedData.id,
      mawil: decodedData.mawil,
      submawil: decodedData.submawil,
    };

    const isSecureCookie = process.env.COOKIE_SECURE === "true";
    const cookieStore = await cookies();
    cookieStore.set("token", accessToken, {
      path: "/",
      httpOnly: process.env.NODE_ENV === "production",
      secure: isSecureCookie,
    });
    cookieStore.set("refreshToken", refreshToken, {
      path: "/",
      httpOnly: process.env.NODE_ENV === "production",
      secure: isSecureCookie,
    });
    cookieStore.set("userdata", JSON.stringify(dataSave), {
      path: "/",
      httpOnly: process.env.NODE_ENV === "production",
      secure: isSecureCookie,
    });

    return NextResponse.json({
      success: true,
      message: "Berhasil",
      data: dataSave,
    });
  } catch (e) {
    console.log(e);
    return NextResponse.json(
      {
        success: false,
        message:
          "Login Gagal. Cek Kembali Username dan Password Anda atau Hubungi Admin.",
      },
      { status: 401 }
    );
  }
}
