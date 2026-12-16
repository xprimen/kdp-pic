"use client";
export default function Failure({ reset }: { reset: () => void }) {
  return (
    <section className="stack p-4">
      <h1 className="page-title">Halaman gagal dimuat</h1>
      <button className="primary-action" onClick={reset}>
        Coba lagi
      </button>
      <a className="maplink" href="/secure">
        Kembali ke beranda
      </a>
    </section>
  );
}
