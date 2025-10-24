"use client";

import Image from "next/image";
import Link from "next/link";
import FadeIn from "./FadeIn";

export default function Services() {
  const services = [
    {
      title: "Industrial Land Consulting - Kutch Mundra",
      image: "/bg.jpeg",
      points: [
        "Land selection based on zone & industry type.",
        "Government & Private allotment options.",
        "Customized solutions for MSMEs and Corporates."
      ]
    },
    {
      title: "Project Development Support",
      image: "/bg.jpeg",
      points: [
        "Assistance in layout & infrastructure planning.",
        "Regulatory & environmental clearances.",
        "Vendor & construction management."
      ]
    },
    {
      title: "Industrial Documentation & Legal",
      image: "/bg.jpeg",
      points: [
        "End-to-end documentation assistance.",
        "Legal guidance for land acquisition.",
        "Government policy advisory support."
      ]
    }
  ];

  return (
    <section className="w-full bg-white py-4">
      <div className="max-w-7xl mx-auto px-6 text-center">

        {/* Heading */}
        <FadeIn>
          <h2 className="text-4xl font-bold text-gray-900 mb-12">
            Services We Offer
          </h2>
        </FadeIn>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <FadeIn key={index} delay={index * 0.2}>
              <div className="border border-gray-300 rounded-xl p-6 text-left shadow-sm hover:shadow-md transition-shadow">
                <div className="w-full h-48 relative rounded-lg overflow-hidden mb-4">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover"
                  />
                </div>

                <p className="text-xl font-semibold mb-4">{service.title}</p>

                <ul className="list-disc list-inside text-gray-700 space-y-2 mb-6">
                  {service.points.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>

                <Link
                  href="/"
                  className="inline-block bg-green-800 text-white px-5 py-2 rounded-full font-semibold hover:bg-green-700 transition-colors"
                >
                  Enquire Now
                </Link>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
