// components/footer/Footer.jsx
import Link from 'next/link';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#0a1a2f] border-t border-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Brand & Description */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-green-500 rounded-full"></div>
              <span className="text-xl font-bold">anchorus</span>
            </div>
            <p className="text-gray-400 text-sm">
              Platform berita terkini yang menyajikan informasi terpercaya dan update setiap hari. 
              Tetap terhubung dengan dunia melalui anchorus.
            </p>
            <div className="flex items-center gap-4">
              <Facebook size={20} className="text-gray-400 hover:text-blue-500 cursor-pointer transition" />
              <Twitter size={20} className="text-gray-400 hover:text-sky-500 cursor-pointer transition" />
              <Instagram size={20} className="text-gray-400 hover:text-pink-500 cursor-pointer transition" />
              <Youtube size={20} className="text-gray-400 hover:text-red-500 cursor-pointer transition" />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="text-gray-400 hover:text-white transition">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/berita" className="text-gray-400 hover:text-white transition">
                  Berita Terbaru
                </Link>
              </li>
              <li>
                <Link href="/profil" className="text-gray-400 hover:text-white transition">
                  Profile
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-400 hover:text-white transition">
                  Tentang Kami
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-400 hover:text-white transition">
                  Kontak
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Kategori</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/berita?kategori=fashion" className="text-gray-400 hover:text-white transition">
                  Fashion & Lifestyle
                </Link>
              </li>
              <li>
                <Link href="/berita?kategori=teknologi" className="text-gray-400 hover:text-white transition">
                  Teknologi
                </Link>
              </li>
              <li>
                <Link href="/berita?kategori=otomotif" className="text-gray-400 hover:text-white transition">
                  Otomotif
                </Link>
              </li>
              <li>
                <Link href="/berita?kategori=bisnis" className="text-gray-400 hover:text-white transition">
                  Bisnis & Ekonomi
                </Link>
              </li>
              <li>
                <Link href="/berita?kategori=olahraga" className="text-gray-400 hover:text-white transition">
                  Olahraga
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Kontak Kami</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Mail size={18} className="text-gray-400 mt-1" />
                <div>
                  <p className="font-medium">Email</p>
                  <p className="text-gray-400 text-sm">support@anchorus.com</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone size={18} className="text-gray-400 mt-1" />
                <div>
                  <p className="font-medium">Telepon</p>
                  <p className="text-gray-400 text-sm">+62 812 3456 7890</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin size={18} className="text-gray-400 mt-1" />
                <div>
                  <p className="font-medium">Alamat</p>
                  <p className="text-gray-400 text-sm">Jl. Media No. 123, Jakarta</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter */}
        <div className="py-8 border-t border-gray-800">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-xl font-bold mb-3">Subscribe Newsletter</h3>
            <p className="text-gray-400 mb-6">Dapatkan update berita terbaru langsung ke email Anda</p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Masukkan email Anda"
                className="flex-1 bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
              />
              <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-3 rounded-lg transition-colors whitespace-nowrap">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="py-6 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm mb-4 md:mb-0">
              © {new Date().getFullYear()} anchorus. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <Link href="/privacy" className="text-gray-400 hover:text-white text-sm transition">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-gray-400 hover:text-white text-sm transition">
                Terms of Service
              </Link>
              <Link href="/cookies" className="text-gray-400 hover:text-white text-sm transition">
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}