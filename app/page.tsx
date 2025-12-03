'use client';

import Sidebar from "@/components/sidebar";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <Sidebar title="">
      <div className="min-h-screen bg-[#0a1a2f] text-white pb-20">

        {/* Hero Section */}
        <div className="py-10 px-5 rounded-xl mt-5">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-4xl font-semibold mb-3 text-center">
              Berita Terbaru
            </h1>
            <p className="text-center opacity-80">
              Update info menarik setiap hari buat kamu 🔥
            </p>
          </div>
        </div>

        {/* Grid: Highlight */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-6xl mx-auto mt-10 px-5">

          {/* Big Image dengan efek hover */}
          <div className="md:col-span-2 group relative rounded-xl overflow-hidden cursor-pointer transform transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:shadow-blue-500/20">
            <Image
              src="https://images.unsplash.com/photo-1517841905240-472988babdf9"
              width={800}
              height={288}
              className="w-full h-72 object-cover group-hover:scale-110 transition-transform duration-500"
              alt="highlight"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="absolute bottom-0 p-5 backdrop-blur-sm bg-black/40 text-white w-full group-hover:bg-black/60 transition-all duration-300">
              <h2 className="text-xl font-bold">Fashion Trend 2025</h2>
              <p className="text-sm opacity-80">3 menit baca</p>
            </div>
            {/* Overlay efek saat hover */}
            <div className="absolute inset-0 border-2 border-transparent group-hover:border-blue-400/50 rounded-xl transition-all duration-300"></div>
          </div>

          {/* Small Images */}
          <div className="flex flex-col gap-5">
            {/* Porsche Card dengan efek hover */}
            <div className="group relative rounded-xl overflow-hidden cursor-pointer transform transition-all duration-300 hover:scale-[1.03] hover:shadow-lg hover:shadow-blue-500/10">
              <Image
                src="https://images.unsplash.com/photo-1502877338535-766e1452684a"
                width={400}
                height={128}
                className="w-full h-32 object-cover group-hover:scale-110 transition-transform duration-500"
                alt="car"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute bottom-0 p-3 backdrop-blur-sm bg-black/40 text-white w-full group-hover:bg-black/60 transition-all duration-300">
                Porsche Cayman 2025
              </div>
            </div>

            {/* Gadget Card dengan efek hover */}
            <div className="group relative rounded-xl overflow-hidden cursor-pointer transform transition-all duration-300 hover:scale-[1.03] hover:shadow-lg hover:shadow-blue-500/10">
              <Image
                src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8"
                width={400}
                height={128}
                className="w-full h-32 object-cover group-hover:scale-110 transition-transform duration-500"
                alt="tech"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute bottom-0 p-3 backdrop-blur-sm bg-black/40 text-white w-full group-hover:bg-black/60 transition-all duration-300">
                Gadget Review Terbaru
              </div>
            </div>
          </div>
        </div>

        {/* Artikel Pilihan */}
        <div className="max-w-6xl mx-auto mt-12 px-5">
          <h1 className="text-3xl font-semibold mb-6">Artikel Pilihan</h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

            {/* Card 1 dengan efek hover */}
            <div className="group bg-[#11233f] p-5 rounded-xl cursor-pointer transform transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:shadow-blue-500/20 hover:bg-[#132a4a]">
              <div className="relative overflow-hidden rounded-lg mb-4">
                <Image
                  src="/tokyo.jpg"
                  width={500}
                  height={224}
                  alt="gedung"
                  className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <h2 className="font-bold text-2xl pb-3 group-hover:text-blue-300 transition-colors duration-300">
                Selamat datang di halaman utama Toko Bangunan Pencakar Langit
              </h2>
              <p className="opacity-90 group-hover:opacity-100 transition-opacity duration-300">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean
                rhoncus efficitur turpis non faucibus...
              </p>
              <Link
                href="/berita"
                className="float-right mt-4 inline-block p-2 rounded-3xl text-white bg-[#AC433C] transform transition-all duration-300 hover:scale-110 hover:bg-[#c04a42] hover:shadow-lg group-hover:translate-x-2"
              >
                Baca selengkapnya...
              </Link>
              {/* Border efek saat hover */}
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-blue-400/30 rounded-xl transition-all duration-300 pointer-events-none"></div>
            </div>

            {/* Card 2 dengan efek hover */}
            <div className="group bg-[#11233f] p-5 rounded-xl cursor-pointer transform transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:shadow-blue-500/20 hover:bg-[#132a4a]">
              <div className="relative overflow-hidden rounded-lg mb-4">
                <Image
                  src="/tokyo.jpg"
                  width={500}
                  height={224}
                  alt="gedung"
                  className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <h2 className="font-bold text-2xl pb-3 group-hover:text-blue-300 transition-colors duration-300">
                Selamat datang di halaman utama Toko Bangunan Pencakar Langit
              </h2>
              <p className="opacity-90 group-hover:opacity-100 transition-opacity duration-300">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean
                rhoncus efficitur turpis non faucibus...
              </p>
              <Link
                href="/berita"
                className="float-right mt-4 inline-block p-2 rounded-3xl text-white bg-[#AC433C] transform transition-all duration-300 hover:scale-110 hover:bg-[#c04a42] hover:shadow-lg group-hover:translate-x-2"
              >
                Baca selengkapnya...
              </Link>
              {/* Border efek saat hover */}
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-blue-400/30 rounded-xl transition-all duration-300 pointer-events-none"></div>
            </div>

          </div>
        </div>
      </div>
    </Sidebar>
  );
}