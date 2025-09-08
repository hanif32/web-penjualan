'use client';

import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import Image from 'next/image';

export default function CompanyProfile() {
  const router = useRouter();

  return (
    <main className="min-h-screen bg-white text-black px-6 py-10 flex flex-col items-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl w-full bg-black text-white p-8 rounded-3xl shadow-2xl"
      >
        <h1 className="text-4xl font-bold mb-6 text-center text-white">Tentang Perusahaan Kami</h1>

        <div className="relative w-full h-64 rounded-xl overflow-hidden mb-6">
          <Image
            src="/image/ilustrasi.jpg"
            alt="Perusahaan Gadget"
            layout="fill"
            objectFit="cover"
            className="rounded-xl opacity-90 hover:opacity-100 transition-opacity duration-500"
          />
        </div>

        <p className="text-lg leading-relaxed mb-8">
          Kami adalah perusahaan yang bergerak di bidang teknologi, khususnya gadget dan perangkat digital. 
          Misi kami adalah memberikan solusi inovatif, produk berkualitas tinggi, serta layanan pelanggan yang luar biasa. 
          Dengan tim profesional dan berpengalaman, kami terus berkembang untuk memenuhi kebutuhan pasar modern.
        </p>

        {/* Visi dan Misi */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4">Visi & Misi</h2>
          <ul className="list-disc list-inside space-y-2">
            <li>Menjadi pemimpin pasar dalam solusi teknologi modern.</li>
            <li>Menyediakan produk dan layanan yang meningkatkan kehidupan masyarakat.</li>
            <li>Membangun hubungan jangka panjang dengan pelanggan.</li>
          </ul>
        </section>

        {/* Nilai Perusahaan */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4">Nilai-Nilai Perusahaan</h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-white text-black rounded-xl shadow-md">Inovasi</div>
            <div className="p-4 bg-white text-black rounded-xl shadow-md">Kepercayaan</div>
            <div className="p-4 bg-white text-black rounded-xl shadow-md">Integritas</div>
            <div className="p-4 bg-white text-black rounded-xl shadow-md">Kepuasan Pelanggan</div>
          </div>
        </section>

        {/* Tim Kami */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4">Tim Kami</h2>
          <div className="grid grid-cols-2 gap-4">
            {['Andi', 'Budi', 'Citra', 'Dewi'].map((name, i) => (
              <div key={i} className="flex items-center space-x-4 bg-white text-black p-4 rounded-xl shadow-md">
                <div className="w-12 h-12 bg-gray-300 rounded-full" />
                <div>
                  <p className="font-semibold">{name}</p>
                  <p className="text-sm">Spesialis Teknologi</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Testimoni */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4">Testimoni Pelanggan</h2>
          <div className="space-y-4">
            <blockquote className="italic border-l-4 border-white pl-4">
              "Pelayanan cepat dan produk berkualitas! Sangat puas dengan pengalaman saya." – <strong>Rina</strong>
            </blockquote>
            <blockquote className="italic border-l-4 border-white pl-4">
              "Solusi teknologi mereka benar-benar membantu operasional bisnis saya." – <strong>Ahmad</strong>
            </blockquote>
          </div>
        </section>

        {/* CTA */}
        <section className="text-center mt-10">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => router.push('/user/dashboard')}
            className="px-6 py-3 bg-white text-black font-semibold rounded-full shadow-lg border border-black hover:bg-black hover:text-white transition-all duration-500"
          >
            Kembali ke Halaman Utama
          </motion.button>
        </section>
      </motion.div>
    </main>
  );
}
