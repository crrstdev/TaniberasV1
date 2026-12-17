import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white px-4 text-center">
      <h2 className="text-2xl font-bold text-[#173D2B] mb-2">Halaman Tidak Ditemukan</h2>
      <p className="text-gray-600 mb-6">Maaf, halaman yang Anda cari tidak tersedia di TaniBeras.com.</p>
      <Link
        href="/"
        className="px-6 py-3 rounded-xl bg-[#4D8B43] text-white font-semibold hover:bg-[#3f7537] transition-colors"
      >
        Kembali ke Beranda
      </Link>
    </div>
  );
}
