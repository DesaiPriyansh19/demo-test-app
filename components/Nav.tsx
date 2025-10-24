"use client";

import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="w-full bg-white  top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <div className="">
          <Image
            src="/logo.png" // 👈 place your logo in the /public folder
            alt="Logo"
            width={60}
            height={60}
            className="object-contain"
          />
        </div>

        {/* Navigation Links */}
        <ul className="hidden md:flex space-x-10 text-gray-700 font-medium text-lg">
          <li>
            <Link href="/" className="hover:text-green-800 transition-colors">
              Home
            </Link>
          </li>
          <li>
            <Link href="/about" className="hover:text-green-800 transition-colors">
              About Us
            </Link>
          </li>
          <li>
            <Link href="/services" className="hover:text-green-800 transition-colors">
              Services
            </Link>
          </li>
        </ul>

        {/* Enquire Now Button */}
        <div>
          <Link
            href="/enquiry"
            className="bg-green-800 text-white px-5 py-2 rounded-full font-semibold  hover:scale-95 hover:shadow-2xl transition-colors"
          >
            Enquire Now
          </Link>
        </div>
      </div>
    </nav>
  );
}
