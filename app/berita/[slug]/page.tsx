// app/berita/[slug]/page.jsx
'use client';

import { useParams } from 'next/navigation';
import Sidebar from "@/components/sidebar";
import { beritaList } from "@/data/berita";
import { Calendar, Clock, User, ArrowLeft, Share2, Bookmark, Facebook, Twitter, Linkedin } from 'lucide-react';
import Link from "next/link";
import { useRouter } from 'next/navigation';

export default function DetailBerita() {
  const params = useParams();
  const router = useRouter();
  
  // Ambil slug dari params
  const slug = params?.slug;
  
  // Cari berita berdasarkan slug
  const berita = beritaList.find(b => b.slug === slug);
  
  // Jika berita tidak ditemukan
  if (!berita) {
    return (
      <Sidebar title="Artikel Tidak Ditemukan">
        <div className="min-h-screen bg-[#0a1a2f] text-white flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-3xl font-bold mb-4">Artikel Tidak Ditemukan</h1>
            <p className="text-gray-400 mb-6">Artikel yang Anda cari tidak tersedia.</p>
            <Link 
              href="/berita"
              className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors"
            >
              <ArrowLeft size={20} />
              <span>Kembali ke Daftar Berita</span>
            </Link>
          </div>
        </div>
      </Sidebar>
    );
  }

  return (
    <Sidebar title={berita.nama}>
      <div className="min-h-screen bg-[#0a1a2f] text-white pb-20">
        
        {/* Back Button */}
        <div className="max-w-4xl mx-auto px-5 pt-8">
          <Link 
            href="/berita"
            className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors mb-6"
          >
            <ArrowLeft size={20} />
            <span>Kembali ke Daftar Berita</span>
          </Link>
        </div>

        {/* Article Header */}
        <div className="max-w-4xl mx-auto px-5">
          <div className="mb-6">
            <span className="bg-blue-500 text-white px-4 py-1.5 rounded-full text-sm font-medium">
              {berita.kategori}
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
            {berita.nama}
          </h1>

          <div className="flex flex-wrap items-center gap-4 text-gray-300 mb-8">
            <div className="flex items-center gap-2">
              <User size={18} />
              <span className="font-medium">{berita.penulis}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar size={18} />
              <span>{berita.tanggal}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock size={18} />
              <span>{berita.durasi}</span>
            </div>
          </div>
        </div>

        {/* Featured Image */}
        <div className="max-w-4xl mx-auto px-5 mb-10">
          <div className="relative rounded-2xl overflow-hidden">
            <img
              src={berita.image}
              alt={berita.nama}
              className="w-full h-[400px] md:h-[500px] object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
              <p className="text-white/90 italic">Gambar: {berita.nama}</p>
            </div>
          </div>
        </div>

        {/* Article Content */}
        <div className="max-w-3xl mx-auto px-5">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Main Content */}
            <div className="lg:w-3/4">
              <div 
                className="prose prose-lg prose-invert max-w-none"
                dangerouslySetInnerHTML={{ __html: berita.konten }}
              />

              {/* Share Section */}
              <div className="mt-12 pt-8 border-t border-gray-800">
                <h3 className="text-xl font-bold mb-4">Bagikan Artikel</h3>
                <div className="flex items-center gap-4">
                  <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors">
                    <Facebook size={18} />
                    <span>Facebook</span>
                  </button>
                  <button className="flex items-center gap-2 bg-sky-500 hover:bg-sky-600 text-white px-4 py-2 rounded-lg transition-colors">
                    <Twitter size={18} />
                    <span>Twitter</span>
                  </button>
                  <button className="flex items-center gap-2 bg-blue-700 hover:bg-blue-800 text-white px-4 py-2 rounded-lg transition-colors">
                    <Linkedin size={18} />
                    <span>LinkedIn</span>
                  </button>
                  <button className="flex items-center gap-2 bg-gray-700 hover:bg-gray-800 text-white px-4 py-2 rounded-lg transition-colors">
                    <Share2 size={18} />
                    <span>Lainnya</span>
                  </button>
                  <button className="ml-auto flex items-center gap-2 text-gray-400 hover:text-yellow-400 transition-colors">
                    <Bookmark size={20} />
                    <span>Simpan</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:w-1/4">
              <div className="sticky top-24">
                {/* Related Articles */}
                <div className="bg-[#11233f] rounded-xl p-5 mb-6">
                  <h3 className="text-lg font-bold mb-4">Artikel Terkait</h3>
                  <div className="space-y-4">
                    {beritaList
                      .filter(b => b.id !== berita.id)
                      .slice(0, 3)
                      .map((related) => (
                        <Link
                          key={related.id}
                          href={`/berita/${related.slug}`}
                          className="block group"
                        >
                          <div className="flex items-start gap-3">
                            <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
                              <img
                                src={related.image}
                                alt={related.nama}
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                              />
                            </div>
                            <div>
                              <h4 className="font-medium text-sm group-hover:text-blue-300 transition-colors line-clamp-2">
                                {related.nama}
                              </h4>
                              <p className="text-xs text-gray-400 mt-1">
                                {related.kategori}
                              </p>
                            </div>
                          </div>
                        </Link>
                      ))}
                  </div>
                </div>

                {/* Author Info */}
                <div className="bg-[#11233f] rounded-xl p-5">
                  <h3 className="text-lg font-bold mb-4">Tentang Penulis</h3>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold">
                      {berita.penulis.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-bold">{berita.penulis}</h4>
                      <p className="text-sm text-gray-400">Editor Senior</p>
                    </div>
                  </div>
                  <p className="text-sm text-gray-300">
                    Seorang profesional dengan pengalaman lebih dari 10 tahun di bidang {berita.kategori.toLowerCase()}.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* More Articles */}
        <div className="max-w-6xl mx-auto px-5 mt-16">
          <h2 className="text-3xl font-bold mb-8">Baca Juga</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {beritaList
              .filter(b => b.id !== berita.id)
              .slice(0, 3)
              .map((article) => (
                <Link
                  key={article.id}
                  href={`/berita/${article.slug}`}
                  className="group"
                >
                  <div className="bg-[#11233f] rounded-xl overflow-hidden hover:bg-[#132a4a] transition-all duration-300 h-full">
                    <div className="h-48 overflow-hidden">
                      <img
                        src={article.image}
                        alt={article.nama}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-5">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-medium text-blue-400 bg-blue-400/10 px-2 py-1 rounded">
                          {article.kategori}
                        </span>
                        <span className="text-sm text-gray-400">{article.durasi}</span>
                      </div>
                      <h3 className="text-lg font-bold mb-2 group-hover:text-blue-300 transition-colors">
                        {article.nama}
                      </h3>
                      <p className="text-sm text-gray-300 line-clamp-2">
                        {article.excerpt}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </div>
    </Sidebar>
  );
}