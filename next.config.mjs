/** @type {import('next').NextConfig} */
// Gambar statis, tanpa Image Optimization Vercel (kuota bulanan tim habis, 16 Okt 2026):
// next/image memakai image-loader.js yang menunjuk varian WebP siap pakai di public/_img/.
// Setelah menambah atau mengganti foto di public/images, jalankan ulang:
//   node scripts/static-images.mjs . --dirs public/images
const nextConfig = {
  images: {
    loader: "custom",
    loaderFile: "./image-loader.js",
    deviceSizes: [640, 828, 1080, 1280, 1920],
    imageSizes: [64, 128, 256, 384],
  },
  async headers() {
    return [{ source: "/_img/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] }];
  },
  // Rute lama berbahasa Inggris diarahkan ke halaman berbahasa Indonesia.
  async redirects() {
    return [
      { source: "/about", destination: "/tentang", permanent: true },
      { source: "/services", destination: "/layanan", permanent: true },
      { source: "/contact", destination: "/kontak", permanent: true },
      // Foto ini sudah diganti, tetapi Google masih mencari berkas lamanya: arahkan ke foto penggantinya.
      { source: "/images/rute/ruang-tunggu.webp", destination: "/images/armada/armada-sampul.webp", permanent: true },
    ];
  },
};

export default nextConfig;
