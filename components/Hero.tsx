"use client";

import Image from "next/image";
import Link from "next/link";
import FadeIn from "./FadeIn";

export default function Hero() {
  return (
    <section className="w-full bg-white py-24">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-start">

        {/* LEFT SIDE */}
        <FadeIn>
          <div className="space-y-6">
            <h1 className="text-4xl md:text-5xl font-bold leading-snug text-gray-900">
              Your Trusted Partner for{" "}
              <span className="text-green-900">Kutch Mundra</span> Industrial Land & Consultancy
            </h1>

            <p className="text-xl max-w-lg text-gray-700">
              Get verified land, expert advice, and end-to-end support in one of India&apos;s fastest-growing industrial zones.
            </p>

            <Link
              href="/"
              className="inline-block bg-green-800 text-white px-6 py-3 rounded-full font-semibold hover:scale-95 transition-transform"
            >
              Enquire Now
            </Link>

            {/* Stats Section */}
            <div className="flex flex-col sm:flex-row items-stretch justify-between gap-6 pt-6">
              <FadeIn delay={0.2}>
                <div className="flex-1 text-center rounded-xl border border-gray-400 px-5 py-3 hover:shadow-2xl transition-shadow">
                  <p className="text-3xl font-bold text-green-800">07+</p>
                  <p className="text-lg text-gray-700">Years of Experience</p>
                </div>
              </FadeIn>
              <FadeIn delay={0.4}>
                <div className="flex-1 text-center rounded-xl border border-gray-400 px-5 py-3 hover:shadow-2xl transition-shadow">
                  <p className="text-3xl font-bold text-green-800">45+</p>
                  <p className="text-lg text-gray-700">Successful Projects</p>
                </div>
              </FadeIn>
              <FadeIn delay={0.6}>
                <div className="flex-1 text-center rounded-xl border border-gray-400 px-5 py-3 hover:shadow-2xl transition-shadow">
                  <p className="text-3xl font-bold text-green-800">12+</p>
                  <p className="text-lg text-gray-700">Industries Served</p>
                </div>
              </FadeIn>
            </div>
          </div>
        </FadeIn>

        {/* RIGHT SIDE - Images (No Animation) */}
        <div className="flex flex-col md:flex-row gap-6 justify-center items-start">
          
          <div className="relative w-full h-64 md:h-96 rounded-2xl overflow-hidden border border-gray-300">
            <Image
              src="/bg.jpeg"
              alt="Industrial Land 1"
              fill
              className="object-cover rounded-2xl"
            />
          </div>
          <div className="relative w-full h-64 md:h-96 rounded-2xl overflow-hidden border border-gray-300">
            <Image
              src="/bg.jpeg"
              alt="Industrial Land 2"
              fill
              className="object-cover rounded-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
