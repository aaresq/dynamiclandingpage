// components/footer/FooterSimple.jsx
import Link from 'next/link';
import { Heart } from 'lucide-react';

export default function FooterSimple() {
  return (
    <footer className="bg-[#0a1a2f] border-t border-gray-800 text-white py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          
          {/* Left */}
          <div className="mb-6 md:mb-0">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-6 h-6 bg-blue-500 rounded-full"></div>
              <span className="text-lg font-bold">anchorus</span>
            </div>
            <p className="text-gray-400 text-sm">
              Berita terkini dan terpercaya untuk Anda
            </p>
          </div>

          {/* Center - Links */}
          <div className="flex flex-wrap justify-center gap-6 mb-6 md:mb-0">
            <Link href="/" className="text-gray-400 hover:text-white text-sm transition">
              Home
            </Link>
            <Link href="/berita" className="text-gray-400 hover:text-white text-sm transition">
              Berita
            </Link>
            <Link href="/profil" className="text-gray-400 hover:text-white text-sm transition">
              Profile
            </Link>
            <Link href="/about" className="text-gray-400 hover:text-white text-sm transition">
              About
            </Link>
            <Link href="/contact" className="text-gray-400 hover:text-white text-sm transition">
              Contact
            </Link>
          </div>

          {/* Right - Copyright */}
          <div className="text-center md:text-right">
            <p className="text-gray-400 text-sm">
              Made with <Heart size={14} className="inline text-red-500" /> in Indonesia
            </p>
            <p className="text-gray-500 text-xs mt-2">
              © {new Date().getFullYear()} anchorus. All rights reserved.
            </p>
          </div>

        </div>

        {/* Bottom Line */}
        <div className="mt-8 pt-6 border-t border-gray-800 text-center">
          <p className="text-gray-500 text-xs">
            Disclaimer: Semua berita yang disajikan telah melalui proses verifikasi
          </p>
        </div>
      </div>
    </footer>
  );
}