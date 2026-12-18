export const createInitialData = () => {
  const users = [
    {
      id: 1,
      username: "pw",
      password: "123",
      nama: "Budi Santoso (PW)",
      roleId: 2,
      role: { role: "PIC Wilayah" },
      nik: "3201010101900001",
      ktp: null,
      tlp: "081234567890",
      alamat: "Jl. Merdeka No. 10, Bandung",
      id_mawil: 1,
      id_submawil: 1,
      mawil: { id: 1, nama_mawil: "Jawa Barat" },
      sub_mawil: { id: 1, nama_submawil: "Bandung Raya" },
      submawil: { nama_submawil: "Bandung Raya" },
      propinsi: "32",
      kota: "3273",
      kec: "327301",
      kel: "3273011001",
      Province: { name: "Jawa Barat" },
      reg_regency: { name: "Kota Bandung" },
      RegDistrict: { name: "Sukasari" },
      RegVillage: { name: "Isola" },
      url: "",
    },
    {
      id: 2,
      username: "pk",
      password: "123",
      nama: "Ahmad Fauzi (PK)",
      roleId: 3,
      role: { role: "PIC Kotak" },
      nik: "3201010101920002",
      ktp: null,
      tlp: "081298765432",
      alamat: "Jl. Asia Afrika No. 45, Bandung",
      id_mawil: 1,
      id_submawil: 1,
      mawil: { id: 1, nama_mawil: "Jawa Barat" },
      sub_mawil: { id: 1, nama_submawil: "Bandung Raya" },
      submawil: { nama_submawil: "Bandung Raya" },
      propinsi: "32",
      kota: "3273",
      kec: "327302",
      kel: "3273021001",
      Province: { name: "Jawa Barat" },
      reg_regency: { name: "Kota Bandung" },
      RegDistrict: { name: "Coblong" },
      RegVillage: { name: "Dago" },
      url: "",
    },
    {
      id: 3,
      username: "pk2",
      password: "123",
      nama: "Siti Aminah (PK)",
      roleId: 3,
      role: { role: "PIC Kotak" },
      nik: "3201010101950003",
      ktp: null,
      tlp: "081311223344",
      alamat: "Jl. Soekarno Hatta No. 120, Bandung",
      id_mawil: 1,
      id_submawil: 2,
      mawil: { id: 1, nama_mawil: "Jawa Barat" },
      sub_mawil: { id: 2, nama_submawil: "Cimahi" },
      submawil: { nama_submawil: "Cimahi" },
      propinsi: "32",
      kota: "3277",
      kec: "327701",
      kel: "3277011001",
      Province: { name: "Jawa Barat" },
      reg_regency: { name: "Kota Cimahi" },
      RegDistrict: { name: "Cimahi Selatan" },
      RegVillage: { name: "Leuwigajah" },
      url: "",
    },
  ];

  const mawils = [
    { id: 1, nama_mawil: "Jawa Barat" },
    { id: 2, nama_mawil: "DKI Jakarta" },
  ];

  const submawils = {
    1: [
      { id: 1, nama_submawil: "Bandung Raya" },
      { id: 2, nama_submawil: "Cimahi" },
    ],
    2: [
      { id: 3, nama_submawil: "Jakarta Selatan" },
      { id: 4, nama_submawil: "Jakarta Timur" },
    ],
  };

  const propinsis = [
    { id: "32", name: "Jawa Barat" },
    { id: "31", name: "DKI Jakarta" },
  ];

  const kotas = {
    "32": [
      { id: "3273", name: "Kota Bandung" },
      { id: "3277", name: "Kota Cimahi" },
    ],
    "31": [
      { id: "3174", name: "Jakarta Selatan" },
      { id: "3175", name: "Jakarta Timur" },
    ],
  };

  const kecamatans = {
    "3273": [
      { id: "327301", name: "Sukasari" },
      { id: "327302", name: "Coblong" },
    ],
    "3277": [{ id: "327701", name: "Cimahi Selatan" }],
    "3174": [{ id: "317401", name: "Kebayoran Baru" }],
    "3175": [{ id: "317501", name: "Matraman" }],
  };

  const kelurahans = {
    "327301": [{ id: "3273011001", name: "Isola" }],
    "327302": [{ id: "3273021001", name: "Dago" }],
    "327701": [{ id: "3277011001", name: "Leuwigajah" }],
    "317401": [{ id: "3174011001", name: "Senayan" }],
    "317501": [{ id: "3175011001", name: "Pisangan Baru" }],
  };

  const kotaks = [
    {
      id: 1,
      id_kotak: "KDP-0001",
      id_status_kotak: 1,
      latlang: "-6.917464,107.619123",
      tgl_start: null,
      tgl_stop: null,
      alamat_prov: "32",
      alamat_kota: "3273",
      alamat_kec: "327301",
      alamat_kel: "3273011001",
      alamat_penempatan: "Warung Makan Barokah",
      id_pw: 1,
      id_pk: 2,
      PwUser: { nama: "Budi Santoso (PW)" },
      PkUser: { nama: "Ahmad Fauzi (PK)" },
    },
    {
      id: 2,
      id_kotak: "KDP-0002",
      id_status_kotak: 2,
      latlang: "-6.903449,107.618782",
      tgl_start: "2026-11-01T00:00:00.000Z",
      tgl_stop: null,
      alamat_prov: "32",
      alamat_kota: "3273",
      alamat_kec: "327302",
      alamat_kel: "3273021001",
      alamat_penempatan: "Minimarket Dago Jaya",
      id_pw: 1,
      id_pk: 2,
      PwUser: { nama: "Budi Santoso (PW)" },
      PkUser: { nama: "Ahmad Fauzi (PK)" },
    },
    {
      id: 3,
      id_kotak: "KDP-0003",
      id_status_kotak: 2,
      latlang: "-6.89148,107.610659",
      tgl_start: "2026-11-10T00:00:00.000Z",
      tgl_stop: null,
      alamat_prov: "32",
      alamat_kota: "3273",
      alamat_kec: "327302",
      alamat_kel: "3273021001",
      alamat_penempatan: "Kopi Kenangan Kita",
      id_pw: 1,
      id_pk: 3,
      PwUser: { nama: "Budi Santoso (PW)" },
      PkUser: { nama: "Siti Aminah (PK)" },
    },
    {
      id: 4,
      id_kotak: "KDP-0004",
      id_status_kotak: 0,
      latlang: "",
      tgl_start: null,
      tgl_stop: null,
      alamat_prov: "32",
      alamat_kota: "3273",
      alamat_kec: "327301",
      alamat_kel: "3273011001",
      alamat_penempatan: "",
      id_pw: 1,
      id_pk: null,
      PwUser: { nama: "Budi Santoso (PW)" },
      PkUser: null,
    },
  ];

  const ekspedisis = [
    {
      id: 1,
      id_penerima: 1,
      status_terima: 0,
      tgl_kirim: "2026-12-01T00:00:00.000Z",
      user_input: "admin",
      pengirim: { nama: "Admin Pusat" },
      detail_kirim_kotaks: [
        {
          id: 101,
          id_kirim: 1,
          id_kotak: 4,
          kotak: { kode_kotak: "KDP-0004" },
          status_terima: 0,
        },
      ],
    },
  ];

  const belumSetor = [
    {
      id: 1,
      id_trkotak: 201,
      kode_kotak: "KDP-0005",
      pendapatan_kotak: 250000,
      tgl_start: "2026-11-01",
      tgl_stop: "2026-12-05",
      id_status_kotak: 3,
    },
  ];

  const sudahSetor = [
    {
      id: 2,
      id_trkotak: 202,
      id_kotak: "KDP-0006",
      kode_kotak: "KDP-0006",
      pendapatan_kotak: 450000,
      tgl_start: "2026-10-01",
      tgl_stop: "2026-11-01",
      id_status_kotak: 4,
      setor: {
        tgl_setor: "2026-11-05",
        foto_bukti: "",
        nama_penyetor: "Budi Santoso (PW)",
      },
    },
  ];

  const grafikSetoran = [
    { month_year: "Sep 2026", total_pendapatan: "1200000" },
    { month_year: "Okt 2026", total_pendapatan: "1850000" },
    { month_year: "Nov 2026", total_pendapatan: "2100000" },
    { month_year: "Des 2026", total_pendapatan: "700000" },
  ];

  return {
    users,
    mawils,
    submawils,
    propinsis,
    kotas,
    kecamatans,
    kelurahans,
    kotaks,
    ekspedisis,
    belumSetor,
    sudahSetor,
    grafikSetoran,
  };
};
