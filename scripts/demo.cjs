const http = require("node:http");
const person = {
  id: 1,
  userid: "demo",
  nama: "Rani Demo",
  role: "2",
  mawil: "Bandung",
  submawil: "Coblong",
};
const token = {
  accessToken:
    "demo." +
    Buffer.from(JSON.stringify(person)).toString("base64url") +
    ".local",
  refreshToken: "demo-only",
};
const area = { id: 1, nama_mawil: "Bandung" },
  sub = { id: 1, nama_submawil: "Coblong" };
const profile = {
  ...person,
  username: "demo",
  nik: "0000000000000000",
  tlp: "080000000000",
  alamat: "Jalan Contoh 12",
  ktp: "",
  mawil: area,
  submawil: sub,
  sub_mawil: sub,
  role: { role: "PW" },
  roleId: 2,
  Province: { name: "Jawa Barat" },
  reg_regency: { name: "Bandung" },
  RegDistrict: { name: "Coblong" },
  RegVillage: { name: "Dago" },
  propinsi: "32",
  kota: "3273",
  kec: "01",
  kel: "01",
};
const users = ["Dina Demo", "Bima Demo", "Sari Demo"].map((nama, i) => ({
  ...profile,
  nama,
  id: i + 2,
  username: "pic0" + (i + 1),
  role: "3",
  roleId: 3,
}));
const boxes = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1,
  id_kotak: "KDP-" + (1001 + i),
  id_status_kotak: (i % 4) + 1,
  id_pw: 1,
  id_pk: users[i % 3].id,
  PwUser: person,
  PkUser: users[i % 3],
  alamat_prov: "Jawa Barat",
  alamat_kota: "Bandung",
  alamat_kec: "Coblong",
  alamat_kel: "Dago",
  alamat_penempatan: "Toko Contoh " + (i + 1),
  tgl_start: "2026-12-01",
  tgl_stop: "2026-12-14",
  latlang: "-6.89,107.61",
  history: [],
}));
const chart = (y) =>
  "Jan Feb Mar Apr Mei Jun Jul Agu Sep Okt Nov Des"
    .split(" ")
    .map((m, i) => ({
      month_year: m + " " + y,
      total_pendapatan: String(
        [21, 32, 28, 45, 39, 48, 57, 41, 52, 63, 59, 72][i] * 100000,
      ),
    }));
const current = chart(new Date().getFullYear()),
  total = current.at(-1);
const data = {
  terimakotakpw: [0, 1].map((i) => ({
    id: i + 1,
    id_penerima: 1,
    status_terima: i,
    tgl_kirim: "2026-12-0" + (i + 1),
    pengirim: { nama: users[i].nama },
    detail_kirim_kotaks: [
      { id: i + 1, kotak: { kode_kotak: boxes[i].id_kotak } },
    ],
  })),
  allkotaksetorpw: [1, 2].map((i) => ({
    id: i,
    id_kotak: boxes[i].id_kotak,
    id_status_kotak: 4,
    tgl_start: "2026-12-01",
    tgl_stop: "2026-12-09",
    pendapatan_kotak: i * 250000,
    setor: { tgl_setor: "2026-12-10", nama_penyetor: users[i].nama },
  })),
  token,
  users: profile,
  userspk: users,
  kotakpw: boxes,
  mawil: [area],
  submawil: [sub],
  donasibulanini: { ...total, total_pendapatan: "9600000" },
  dashboardkotaksetorPW: total,
  dashboardkotaksetorPWAll: [total],
  donasiperbulan: current,
};
http
  .createServer(async (req, res) => {
    const [, key, arg] = req.url.split("/");
    res.setHeader("Content-Type", "application/json");
    res.setHeader("Access-Control-Allow-Origin", "http://127.0.0.1:3000");
    res.setHeader("Access-Control-Allow-Headers", "authorization,content-type");
    const send = (v) => res.end(JSON.stringify(v));
    if (req.method === "OPTIONS") return res.end();
    if (req.method === "POST" && key === "login") {
      let body = "";
      for await (const chunk of req) body += chunk;
      try {
        const v = JSON.parse(body);
        if (v.username === "demo" && v.password === "demo") return send(token);
      } catch {}
      res.statusCode = 401;
      return send({});
    }
    if (req.method !== "GET") {
      res.statusCode = 405;
      return send({ message: "Demo hanya baca" });
    }
    send(key === "grafiksetoran" ? chart(arg) : (data[key] ?? []));
  })
  .listen(3101, "127.0.0.1", () => {
    console.log("Demo API ready");
    const { spawn } = require("node:child_process");
    const app = spawn(
      process.execPath,
      [
        require.resolve("next/dist/bin/next"),
        "dev",
        "-H",
        "127.0.0.1",
        "-p",
        "3000",
      ],
      {
        stdio: "inherit",
        env: { ...process.env, BASE_API: "http://127.0.0.1:3101" },
      },
    );
    app.on("exit", (code) => process.exit(code ?? 0));
  });
