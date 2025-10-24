"use client";

import Image from "next/image";
import Link from "next/link";
import { Instagram, Phone, MessageSquare } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-50 text-gray-800 border-t border-gray-200 pt-16">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 items-start">
        {/* LEFT SIDE - LOGO & ABOUT */}
        <div className="md:col-span-2 space-y-4">
          <div className="flex items-center gap-3">
            <Image
              src="/logo.png"
              alt="Indus Mundra"
              width={60}
              height={60}
              className="object-contain"
            />
            <h3 className="text-2xl font-bold text-green-900">Indus Mundra</h3>
          </div>

          <p className="text-gray-700 max-w-md">
            Indus Mundra Help Consulting — your partner in land consultancy for
            industrial needs: allotment support, rate checks, and more.
          </p>

          {/* Social Icons */}
          <div className="flex gap-4 pt-2">
            <Link href="#" className="p-2 rounded-full border border-gray-300 hover:bg-green-700 hover:text-white transition-all">
              <Instagram className="w-5 h-5" />
            </Link>
            <Link href="#" className="p-2 rounded-full border border-gray-300 hover:bg-green-700 hover:text-white transition-all">
              <MessageSquare className="w-5 h-5" />
            </Link>
            <Link href="tel:+919999999999" className="p-2 rounded-full border border-gray-300 hover:bg-green-700 hover:text-white transition-all">
              <Phone className="w-5 h-5" />
            </Link>
          </div>
        </div>

        {/* QUICK LINKS */}
        <div className="flex flex-col">
          <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-gray-700">
            <li>
              <Link href="/" className="hover:text-green-700 transition-colors">
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-green-700 transition-colors">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-green-700 transition-colors">
                Services
              </Link>
            </li>
            <li>
              <Link href="/enquiry" className="hover:text-green-700 transition-colors">
                Enquire Now
              </Link>
            </li>
          </ul>
        </div>

        {/* CONTACT + MAP */}
        <div className="flex flex-col">
          <h4 className="text-lg font-semibold mb-4">Find Us On Map</h4>
          <div className="w-full h-40 md:h-52 rounded-lg overflow-hidden border border-gray-300 mb-4">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14751.190169486815!2d69.719995!3d22.838701!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395120d1ec2a83b1%3A0x1898e7b69cbe54f2!2sMundra%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1689600000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>

          <div className="text-gray-700 space-y-1">
            <p className="font-semibold">Contact Now:</p>
            <p>📞 +91 99999 99999</p>
            <p>📧 info@indusmundra.com</p>
          </div>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="bg-green-800 text-white py-4">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-sm">
          <p>© 2025 Indus Mundra | All Rights Reserved</p>
          <p className="mt-2 md:mt-0">
            Developed by{" "}
            <span className="font-semibold text-white hover:underline">
              Jay Rai Web
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
