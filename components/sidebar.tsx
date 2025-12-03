"use client";
import { ReactNode, useState } from "react";
import Link from "next/link";
import { Footer } from "./footer";

type SidebarProps = {
  children: ReactNode;
  title: string;
};

export default function Sidebar({ children, title }: SidebarProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* NAVBAR */}
      <div className="sticky top-0 z-50 backdrop-blur-lg bg-blue-300/70 py-4 px-6 flex items-center justify-between rounded-b-3xl shadow-md relative">

        {/* LEFT BRAND */}
        <Link
          href="/"
          className="bg-white text-black px-5 py-2 rounded-full font-bold shadow-sm flex items-center gap-2 hover:bg-neutral-100 transition"
        >
          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
          <span className="italic">anchorus</span>
        </Link>

        {/* CENTER MENU DESKTOP */}
        <div className="hidden md:flex bg-white px-6 py-2 rounded-full shadow-sm gap-6 font-semibold text-black">
          <Link href="/" className="hover:text-gray-500 transition">Home</Link>
          <Link href="/profil" className="hover:text-gray-500 transition">Profile</Link>
          <Link href="/berita" className="hover:text-gray-500 transition">Berita</Link>
        </div>

        {/* RIGHT PROFILE */}
        <div className="hidden md:flex bg-white px-5 py-2 rounded-full shadow-sm items-center gap-2 font-semibold">
          <div className="w-4 h-4  bg-purple-400 rounded-t-full"></div>
          <span className="text-black">its time to read news</span> 
        </div>

        {/* MOBILE TOGGLE */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden bg-white px-3 py-1 rounded-full font-semibold shadow-sm"
        >
          {isOpen ? "Close" : "Menu"}
        </button>

      </div>

      {/* MOBILE MENU */}
      {isOpen && (
        <div className="md:hidden bg-white text-black flex flex-col py-3 gap-3 shadow-lg">
          <Link href="/" className="text-center py-2 hover:bg-gray-200" onClick={() => setIsOpen(false)}>Home</Link>
          <Link href="/profil" className="text-center py-2 hover:bg-gray-200" onClick={() => setIsOpen(false)}>Profile</Link>
          <Link href="/berita" className="text-center py-2 hover:bg-gray-200" onClick={() => setIsOpen(false)}>Berita</Link>
          <Link href="/profil" className="text-center py-2 hover:bg-gray-200" onClick={() => setIsOpen(false)}>Profile Saya</Link>
        </div>
      )}

      {/* CONTENT WRAPPER — DARK BLUE */}
      <div className="bg-[#07182E] text-white min-h-screen w-full pt-10 pb-6 px-4">
        <div className="text-2xl font-bold mb-4">{title}</div>

        {/* Children = Page Content */}
        <div>{children}</div>
      </div>

      {/* FOOTER */}
      <Footer />
    
    </>
  );
}
