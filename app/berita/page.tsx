// app/berita/page.jsx
'use client';

import { Footer } from '@/components/footer';
import Sidebar from "@/components/sidebar";
import { beritaList } from "@/data/berita";
import Link from "next/link";
import { Calendar, Clock, User, ArrowRight } from 'lucide-react';

export default function BeritaPage() {
  return (
    <Sidebar title=" ">
      <div className="min-h-screen bg-[#0a1a2f] text-white pb-20">
        
        {/* Header */}
        <div className="py-10 px-5">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-4xl font-bold mb-4">Daftar Berita Terkini</h1>
            <p className="text-gray-300 text-lg">
              Temukan berita terbaru dan terpopuler seputar fashion, teknologi, otomotif, dan properti
            </p>
          </div>
        </div>

        {/* Grid Berita */}
        <div className="max-w-6xl mx-auto px-5">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {beritaList.map((berita) => (
              <Link 
                href={`/berita/${berita.slug}`}
                key={berita.id}
                className="group block"
              >
                <div className="bg-[#11233f] rounded-xl overflow-hidden hover:bg-[#132a4a] transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:shadow-blue-500/20 h-full">
                  
                  {/* Image */}
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={berita.image}
                      alt={berita.nama}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="bg-blue-500/90 text-white px-3 py-1 rounded-full text-sm font-medium">
                        {berita.kategori}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-5">
                    <div className="flex items-center gap-4 text-sm text-gray-400 mb-3">
                      <div className="flex items-center gap-1">
                        <Calendar size={14} />
                        <span>{berita.tanggal}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock size={14} />
                        <span>{berita.durasi}</span>
                      </div>
                    </div>

                    <h3 className="text-xl font-bold mb-2 group-hover:text-blue-300 transition-colors">
                      {berita.nama}
                    </h3>
                    
                    <p className="text-gray-300 mb-4 line-clamp-2">
                      {berita.excerpt}
                    </p>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-sm text-gray-400">
                        <User size={14} />
                        <span>{berita.penulis}</span>
                      </div>
                      
                      <div className="flex items-center gap-1 text-blue-400 group-hover:text-blue-300 transition-colors">
                        <span className="text-sm font-medium">Baca Selengkapnya</span>
                        <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Newsletter */}
        <div className="max-w-4xl mx-auto mt-16 px-5">
          <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-2xl p-8 text-center">
            <h2 className="text-2xl font-bold mb-3">Tetap Update!</h2>
            <p className="text-gray-300 mb-6">
              Dapatkan berita terbaru langsung ke email Anda setiap minggu
            </p>
            <div className="max-w-md mx-auto flex gap-3">
              <input
                type="email"
                placeholder="Masukkan email Anda"
                className="flex-1 bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-blue-400"
              />
              <button className="bg-blue-500 hover:bg-blue-600 text-white font-medium px-6 py-3 rounded-lg transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>
    </Sidebar>
    
    
  );
}