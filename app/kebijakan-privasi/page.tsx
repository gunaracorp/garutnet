import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kebijakan Privasi GarutNet",
  description:
    "Bagaimana GarutNet mengumpulkan, menggunakan, dan melindungi data pribadi calon pelanggan yang mengajukan pengecekan ketersediaan layanan.",
  alternates: { canonical: "/kebijakan-privasi" },
};

const SECTIONS: { t: string; ps: string[] }[] = [
  {
    t: "1. Data yang kami kumpulkan",
    ps: [
      "Melalui formulir Cek Coverage, kami mengumpulkan: nama lengkap, nomor WhatsApp, kabupaten/kota, kecamatan, desa/kelurahan, nama jalan/perumahan, nomor rumah atau patokan lokasi, jenis bangunan, produk yang diminati, serta catatan tambahan yang Anda kirimkan secara sukarela.",
      "Kami juga mengumpulkan data teknis standar seperti waktu pengiriman formulir untuk keperluan pencatatan permintaan.",
    ],
  },
  {
    t: "2. Tujuan penggunaan data",
    ps: [
      "Data kontak dan lokasi digunakan semata untuk keperluan pemeriksaan ketersediaan layanan dan tindak lanjut permintaan Anda melalui GarutNet, termasuk membantu proses administrasi pengajuan berlangganan.",
      "Kami tidak menjual atau menyewakan data Anda kepada pihak ketiga untuk keperluan pemasaran mereka.",
    ],
  },
  {
    t: "3. Data yang TIDAK kami minta",
    ps: [
      "Kami tidak menyimpan NIK, foto KTP, password akun, atau data pembayaran sensitif pada formulir dan dashboard pemasaran umum.",
      "Dokumen identitas diserahkan melalui saluran resmi dan aman sesuai proses pendaftaran penyedia layanan, bukan melalui formulir website ini.",
    ],
  },
  {
    t: "4. Persetujuan (consent)",
    ps: [
      "Dengan mencentang kotak persetujuan pada formulir, Anda mengizinkan penggunaan informasi kontak dan lokasi untuk keperluan pemeriksaan ketersediaan layanan dan tindak lanjut permintaan Anda melalui GarutNet.",
      "Anda dapat menarik persetujuan dengan menghubungi kami melalui WhatsApp atau email resmi.",
    ],
  },
  {
    t: "5. Penyimpanan dan keamanan",
    ps: [
      "Data disimpan pada basis data internal pengelola kanal dengan akses terbatas untuk tim yang menangani permintaan pengecekan.",
      "Dashboard administrasi diproteksi dan tidak terbuka untuk publik.",
    ],
  },
  {
    t: "6. Hak Anda",
    ps: [
      "Anda berhak meminta informasi data yang kami simpan tentang Anda, meminta koreksi, atau meminta penghapusan data yang Anda kirimkan melalui formulir, dengan menghubungi kontak resmi kami.",
    ],
  },
  {
    t: "7. Penyedia layanan terkait",
    ps: [
      "GarutNet adalah kanal informasi lokal. Produk dan layanan internet XL HOME disediakan oleh PT XLSMART Telecom Sejahtera Tbk. Ketentuan privasi layanan internet Anda sebagai pelanggan mengikuti kebijakan penyedia layanan resmi.",
    ],
  },
  {
    t: "8. Pembaruan kebijakan",
    ps: [
      "Kebijakan privasi ini dapat diperbarui sewaktu-waktu. Perubahan penting akan diinformasikan pada halaman ini dengan tanggal pembaruan yang jelas.",
    ],
  },
];

export default function KebijakanPrivasiPage() {
  return (
    <>
      <section className="hero-band border-b border-navy-100/70">
        <div className="mx-auto max-w-6xl px-5 py-14 lg:px-8 lg:py-18">
          <div className="chip mb-4">Kebijakan Privasi</div>
          <h1 className="max-w-3xl text-[32px] font-extrabold leading-tight tracking-tight text-navy-900 sm:text-[42px]">
            Privasi Data <span className="text-gradient">Calon Pelanggan.</span>
          </h1>
          <p className="mt-4 max-w-3xl text-[15.5px] leading-relaxed text-navy-600">
            GarutNet menjaga data pribadi yang Anda kirimkan melalui formulir pemeriksaan ketersediaan layanan.
            Berikut kebijakan lengkapnya.
          </p>
          <p className="mt-2 text-[13px] font-semibold text-navy-500">Terakhir diperbarui: 6 Desember 2026</p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-14 lg:px-8">
        <div className="space-y-8">
          {SECTIONS.map((s) => (
            <div key={s.t}>
              <h2 className="text-[18px] font-extrabold text-navy-900">{s.t}</h2>
              {s.ps.map((p) => (
                <p key={p.slice(0, 40)} className="mt-3 text-[14.5px] leading-relaxed text-navy-600">
                  {p}
                </p>
              ))}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
