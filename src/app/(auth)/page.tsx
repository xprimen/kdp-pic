import { LoginForm } from "@/components/LoginForm";
import Image from "next/image";
import { Box } from "lucide-react";

export const dynamic = "force-dynamic";

export default function Page() {
  return (
    <>
      <header className="hero">
        <Image
          src="/assets/login-almaarij.webp"
          alt=""
          fill
          priority
          sizes="(max-width:500px) 100vw, 500px"
          unoptimized
        />
        <strong>
          <Box size={34} /> KDP PIC
        </strong>
      </header>
      <section className="welcome">
        <svg viewBox="0 0 400 48" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 35 Q85 -18 400 33 V49 H0Z" fill="white" />
        </svg>
        <b>Yayasan Padepokan Fatwa Kehidupan</b>
        <h1>Selamat datang</h1>
        <p>Masuk ke akun KDP PIC</p>
        <LoginForm />
        <footer>KDP PIC</footer>
      </section>
    </>
  );
}
