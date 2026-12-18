import http from "node:http";
import { createInitialData } from "./data.mjs";

const PORT = Number(process.env.MOCK_API_PORT || 4000);
const state = createInitialData();

const encodeBase64Url = (obj) =>
  Buffer.from(JSON.stringify(obj))
    .toString("base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");

const createJwt = (payload) => {
  const header = encodeBase64Url({ alg: "HS256", typ: "JWT" });
  const body = encodeBase64Url({
    ...payload,
    iat: Math.floor(Date.now() / 1000),
    exp: Math.floor(Date.now() / 1000) + 3600,
  });
  return `${header}.${body}.mock-signature`;
};

const decodeJwtPayload = (token) => {
  if (!token) return null;
  const parts = token.split(".");
  if (parts.length < 2) return null;
  try {
    const base64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
    return JSON.parse(Buffer.from(base64, "base64").toString("utf8"));
  } catch {
    return null;
  }
};

const sendJson = (res, statusCode, data) => {
  res.writeHead(statusCode, {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET,POST,PATCH,PUT,DELETE,OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type,Authorization",
  });
  res.end(JSON.stringify(data));
};

const readBody = (req) =>
  new Promise((resolve, reject) => {
    let raw = "";
    req.on("data", (chunk) => {
      raw += chunk;
    });
    req.on("end", () => {
      if (!raw) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch (err) {
        reject(err);
      }
    });
    req.on("error", reject);
  });

const getAuthUser = (req) => {
  const auth = req.headers.authorization || "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7) : "";
  return decodeJwtPayload(token);
};

const server = http.createServer(async (req, res) => {
  if (req.method === "OPTIONS") {
    res.writeHead(204, {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET,POST,PATCH,PUT,DELETE,OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type,Authorization",
    });
    return res.end();
  }

  const url = new URL(req.url || "/", `http://localhost:${PORT}`);
  const path = url.pathname.replace(/\/+$/, "") || "/";
  const method = req.method || "GET";

  try {
    // 1. Auth: Login
    if (method === "POST" && path === "/login") {
      const body = await readBody(req);
      const user = state.users.find(
        (u) => u.username === body.username && u.password === body.password
      );
      if (!user) {
        return sendJson(res, 401, { message: "Username atau password salah" });
      }
      const payload = {
        id: user.id,
        userid: user.username,
        nama: user.nama,
        role: String(user.roleId),
        mawil: String(user.id_mawil),
        submawil: String(user.id_submawil),
      };
      return sendJson(res, 200, {
        accessToken: createJwt(payload),
        refreshToken: createJwt(payload),
      });
    }

    // 2. Auth: Refresh token
    if (method === "GET" && path === "/token") {
      const tokenPayload = getAuthUser(req);
      if (!tokenPayload) {
        return sendJson(res, 403, { message: "Forbidden" });
      }
      return sendJson(res, 200, {
        accessToken: createJwt({
          id: tokenPayload.id,
          userid: tokenPayload.userid,
          nama: tokenPayload.nama,
          role: tokenPayload.role,
          mawil: tokenPayload.mawil,
          submawil: tokenPayload.submawil,
        }),
      });
    }

    // Require auth for all other endpoints
    const authUser = getAuthUser(req);
    if (!authUser) {
      return sendJson(res, 401, { message: "Unauthorized" });
    }

    // 3. Users & Wilayah
    if (method === "GET" && path === "/userspk") {
      return sendJson(
        res,
        200,
        state.users.filter((u) => u.roleId !== 2).map((u) => ({ ...u, role: u.role.role }))
      );
    }

    if (method === "POST" && path === "/users") {
      const body = await readBody(req);
      const newId = state.users.length + 1;
      const newUser = {
        id: newId,
        username: body.username || `pk${newId}`,
        password: body.password || "123",
        nama: body.nama || "User Baru",
        roleId: Number(body.role || 3),
        role: { role: Number(body.role) === 2 ? "PIC Wilayah" : "PIC Kotak" },
        nik: body.nik || "3201010101990000",
        ktp: body.ktp || null,
        tlp: body.tlp || "",
        alamat: body.alamat || "",
        id_mawil: Number(body.id_mawil || 1),
        id_submawil: Number(body.id_submawil || 1),
        mawil: { id: Number(body.id_mawil || 1), nama_mawil: "Jawa Barat" },
        sub_mawil: { id: Number(body.id_submawil || 1), nama_submawil: "Bandung Raya" },
        submawil: { nama_submawil: "Bandung Raya" },
        propinsi: body.propinsi || "32",
        kota: body.kota || "3273",
        kec: body.kec || "327301",
        kel: body.kel || "3273011001",
        Province: { name: "Jawa Barat" },
        reg_regency: { name: "Kota Bandung" },
        RegDistrict: { name: "Sukasari" },
        RegVillage: { name: "Isola" },
        url: "",
      };
      state.users.push(newUser);
      return sendJson(res, 201, { message: "User created", data: newUser });
    }

    if (method === "GET" && path.startsWith("/users/")) {
      const id = Number(path.split("/")[2]);
      const user = state.users.find((u) => u.id === id);
      if (!user) return sendJson(res, 404, { message: "User not found" });
      return sendJson(res, 200, user);
    }

    if (method === "PATCH" && path.startsWith("/editusers/")) {
      const id = Number(path.split("/")[2]);
      const body = await readBody(req);
      const user = state.users.find((u) => u.id === id);
      if (!user) return sendJson(res, 404, { message: "User not found" });
      Object.assign(user, body);
      return sendJson(res, 200, { message: "Profile updated", data: user });
    }

    if (method === "PATCH" && path.startsWith("/users/")) {
      const id = Number(path.split("/")[2]);
      const body = await readBody(req);
      const user = state.users.find((u) => u.id === id || u.username === String(path.split("/")[2]));
      if (!user) return sendJson(res, 404, { message: "User not found" });
      if (body.password) user.password = body.password;
      return sendJson(res, 200, { message: "Password updated" });
    }

    if (method === "GET" && path === "/mawil") {
      return sendJson(res, 200, state.mawils);
    }

    if (method === "GET" && path.startsWith("/submawil/")) {
      const mawilId = Number(path.split("/")[2]);
      return sendJson(res, 200, state.submawils[mawilId] || []);
    }

    if (method === "GET" && path === "/propinsi") {
      return sendJson(res, 200, state.propinsis);
    }

    if (method === "GET" && path.startsWith("/kota/")) {
      const provId = path.split("/")[2];
      return sendJson(res, 200, state.kotas[provId] || []);
    }

    if (method === "GET" && path.startsWith("/kec/")) {
      const kotaId = path.split("/")[2];
      return sendJson(res, 200, state.kecamatans[kotaId] || []);
    }

    if (method === "GET" && path.startsWith("/kel/")) {
      const kecId = path.split("/")[2];
      return sendJson(res, 200, state.kelurahans[kecId] || []);
    }

    // 4. Kotak & Ekspedisi
    if (method === "GET" && path === "/kotakpw") {
      return sendJson(res, 200, state.kotaks);
    }

    if (method === "GET" && path === "/terimakotakpw") {
      return sendJson(res, 200, state.ekspedisis);
    }

    if (method === "POST" && path === "/terimakotakpw") {
      const body = await readBody(req);
      const eksp = state.ekspedisis.find((e) => e.id === Number(body.id_kirim));
      if (eksp) {
        eksp.status_terima = 1;
        eksp.detail_kirim_kotaks.forEach((d) => {
          if (body.kotak?.includes(d.kotak.kode_kotak)) {
            d.status_terima = 1;
            const kotak = state.kotaks.find((k) => k.id === d.id_kotak);
            if (kotak) kotak.id_status_kotak = 1;
          }
        });
      }
      return sendJson(res, 200, { message: "Penerimaan berhasil" });
    }

    if (method === "POST" && path === "/kotakkirimpk") {
      const body = await readBody(req);
      const newId = state.ekspedisis.length + 1;
      const details = (body.kotak || []).map((kode, idx) => {
        const found = state.kotaks.find((k) => k.id_kotak === kode);
        return {
          id: newId * 100 + idx,
          id_kirim: newId,
          id_kotak: found ? found.id : idx + 1,
          kotak: { kode_kotak: kode },
          status_terima: 0,
        };
      });
      state.ekspedisis.push({
        id: newId,
        id_penerima: Number(body.kepada || 2),
        status_terima: 0,
        tgl_kirim: body.tgl_kirim || new Date().toISOString(),
        user_input: authUser.nama || "PW",
        pengirim: { nama: authUser.nama || "PW" },
        detail_kirim_kotaks: details,
      });
      return sendJson(res, 201, { message: "Kirim kotak berhasil" });
    }

    if (method === "PATCH" && path.startsWith("/penempatan/")) {
      const id = Number(path.split("/")[2]);
      const body = await readBody(req);
      const kotak = state.kotaks.find((k) => k.id === id);
      if (!kotak) return sendJson(res, 404, { message: "Kotak not found" });
      Object.assign(kotak, {
        ...body,
        id_status_kotak: 2,
      });
      return sendJson(res, 200, { message: "Penempatan berhasil", data: kotak });
    }

    if (method === "PATCH" && path.startsWith("/unboxing/")) {
      const id = Number(path.split("/")[2]);
      const body = await readBody(req);

      if (body.tgl_setor !== undefined) {
        const idx = state.belumSetor.findIndex((s) => s.id === id);
        if (idx !== -1) {
          const item = state.belumSetor.splice(idx, 1)[0];
          state.sudahSetor.unshift({
            ...item,
            id_kotak: item.kode_kotak,
            id_status_kotak: 4,
            setor: {
              tgl_setor: body.tgl_setor,
              foto_bukti: body.foto_bukti || "",
              nama_penyetor: authUser.nama || "PIC",
            },
          });
        }
        return sendJson(res, 200, { message: "Setor single berhasil" });
      }

      const kotak = state.kotaks.find((k) => k.id === id);
      if (kotak) {
        kotak.id_status_kotak = 3;
        kotak.tgl_stop = body.tgl_stop || new Date().toISOString();
        state.belumSetor.push({
          id: Date.now(),
          id_trkotak: Date.now(),
          kode_kotak: kotak.id_kotak,
          pendapatan_kotak: Number(body.pendapatan_kotak || 0),
          tgl_start: kotak.tgl_start ? String(kotak.tgl_start).slice(0, 10) : "2026-12-01",
          tgl_stop: String(body.tgl_stop || new Date().toISOString()).slice(0, 10),
          id_status_kotak: 3,
        });
      }
      return sendJson(res, 200, { message: "Unboxing berhasil" });
    }

    if (method === "DELETE" && path.startsWith("/unboxing/")) {
      const id = Number(path.split("/")[2]);
      const kotak = state.kotaks.find((k) => k.id === id);
      if (kotak) kotak.id_status_kotak = 2;
      return sendJson(res, 200, { message: "Unboxing dihapus" });
    }

    // 5. Setor
    if (method === "GET" && path === "/setorkotak") {
      return sendJson(res, 200, state.belumSetor);
    }

    if (method === "GET" && path === "/allkotaksetorpw") {
      return sendJson(res, 200, state.sudahSetor);
    }

    if (method === "PATCH" && path === "/setor") {
      const body = await readBody(req);
      const ids = body.kotak || [];
      ids.forEach((id) => {
        const idx = state.belumSetor.findIndex((s) => s.id === id || s.id_trkotak === id);
        if (idx !== -1) {
          const item = state.belumSetor.splice(idx, 1)[0];
          state.sudahSetor.unshift({
            ...item,
            id_kotak: item.kode_kotak,
            id_status_kotak: 4,
            setor: {
              tgl_setor: body.tgl_setor,
              foto_bukti: body.foto_bukti || "",
              nama_penyetor: authUser.nama || "PIC",
            },
          });
        }
      });
      return sendJson(res, 200, { message: "Setor multi kotak berhasil" });
    }

    // 6. Dashboard & Grafik
    if (method === "GET" && path === "/donasibulanini") {
      const total =
        state.belumSetor.reduce((acc, s) => acc + Number(s.pendapatan_kotak || 0), 0) +
        state.sudahSetor.reduce((acc, s) => acc + Number(s.pendapatan_kotak || 0), 0);
      return sendJson(res, 200, {
        total_pendapatan: String(total),
        month_year: "Des 2026",
      });
    }

    if (method === "GET" && path === "/dashboardkotaksetorPW") {
      const total = state.sudahSetor.reduce(
        (acc, s) => acc + Number(s.pendapatan_kotak || 0),
        0
      );
      return sendJson(res, 200, {
        total_pendapatan: String(total),
        month_year: "Des 2026",
      });
    }

    if (method === "GET" && path === "/dashboardkotaksetorPWAll") {
      const total = state.sudahSetor.reduce(
        (acc, s) => acc + Number(s.pendapatan_kotak || 0),
        0
      );
      return sendJson(res, 200, [
        {
          total_pendapatan: String(total),
          month_year: "Des 2026",
        },
      ]);
    }

    if (method === "GET" && (path.startsWith("/grafiksetoran/") || path === "/donasiperbulan")) {
      return sendJson(res, 200, state.grafikSetoran);
    }

    return sendJson(res, 404, { message: `Mock route not found: ${method} ${path}` });
  } catch (err) {
    return sendJson(res, 500, { message: err?.message || "Internal Mock Error" });
  }
});

server.listen(PORT, () => {
  console.log(`[Mock Backend] Running at http://localhost:${PORT}`);
});
