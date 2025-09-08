// app/settings/page.tsx (atau sesuaikan sesuai struktur Next.js kamu)
'use client';

import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { Switch } from "@/components/ui/switch"; // atau sesuaikan dengan komponen switch milikmu

export default function SettingPage() {
  return (
    <motion.div
      className="min-h-screen bg-black text-white p-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Tombol Kembali */}
      <Link href="/user/dashboard" className="flex items-center gap-2 mb-6 hover:underline">
        <ArrowLeft className="w-5 h-5" />
        <span>Kembali</span>
      </Link>

      {/* Judul */}
      <h1 className="text-3xl font-bold mb-8 border-b border-white pb-2">Pengaturan</h1>

      {/* Daftar Pengaturan */}
      <div className="space-y-6">
        {/* Mode Gelap */}
        <div className="flex justify-between items-center border-b border-gray-700 pb-4">
          <div>
            <h2 className="text-lg font-medium">Mode Gelap</h2>
            <p className="text-sm text-gray-400">Aktifkan mode gelap untuk tampilan malam hari</p>
          </div>
          <Switch />
        </div>

        {/* Notifikasi */}
        <div className="flex justify-between items-center border-b border-gray-700 pb-4">
          <div>
            <h2 className="text-lg font-medium">Notifikasi</h2>
            <p className="text-sm text-gray-400">Izinkan pemberitahuan dari aplikasi</p>
          </div>
          <Switch />
        </div>

        {/* Bahasa */}
        <div className="flex justify-between items-center border-b border-gray-700 pb-4">
          <div>
            <h2 className="text-lg font-medium">Bahasa</h2>
            <p className="text-sm text-gray-400">Pilih bahasa tampilan aplikasi</p>
          </div>
          <select className="bg-black text-white border border-white p-2 rounded">
            <option>Indonesia</option>
            <option>English</option>
          </select>
        </div>
      </div>
    </motion.div>
  );
}
