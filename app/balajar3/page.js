"use client";
import React from "react";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./header.css";

gsap.registerPlugin(ScrollTrigger);

const BelajarTiga = () => {
  const ctnRef = useRef(null);
  const glrRef = useRef(null);

  useGSAP(() => {
    const ctl = gsap.timeline({
      scrollTrigger: {
        trigger: ctnRef.current,
        start: "top 85%",
        toggleActions: "play none none reset",
      },
    });

    ctl.from(".box", {
      y: 150,
      opacity: 0,
      stagger: 0.5,
      duration: 0.5,
    });

    const gtl = gsap.timeline({
      scrollTrigger: {
        trigger: glrRef.current,
        start: "top 85%",
        toggleActions: "play none none reset",
      },
    });

    gtl.from(".galeri", {
      y: 150,
      opacity: 0,
      stagger: 0.5,
      duration: 0.5,
    });
  }, []);
  return (
    <>
      <header className="h-screen w-full"></header>
      <main className="bg-white text-[#0B1220]">
        {/* FEATURES */}
        <section
          ref={ctnRef}
          className="py-24 px-6 max-w-screen-xl mx-auto grid md:grid-cols-3 gap-10 h-full"
        >
          <div className="box border border-gray-200 p-8 rounded-2xl">
            <h3 className="text-xl font-semibold mb-3 text-[#345CAD]">
              Galeri HD
            </h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              Koleksi gambar berkualitas tinggi dengan detail tajam.
            </p>
          </div>

          <div className="box border border-gray-200 p-8 rounded-2xl">
            <h3 className="text-xl font-semibold mb-3 text-[#345CAD]">
              Update Rutin
            </h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              Konten selalu diperbarui setiap minggu.
            </p>
          </div>

          <div className="box border border-gray-200 p-8 rounded-2xl">
            <h3 className="text-xl font-semibold mb-3 text-[#345CAD]">
              User Friendly
            </h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              Tampilan simpel, nyaman digunakan di semua device.
            </p>
          </div>
        </section>

        {/* GALERI */}
        <section ref={glrRef} className="py-24 px-6 bg-[#F5F7FB]">
          <h2 className="text-center text-3xl font-bold mb-14">
            Preview Galeri
          </h2>

          <div className="grid md:grid-cols-3 gap-8 max-w-screen-xl mx-auto">
            <div className="galeri h-60 bg-[#345CAD]/20 rounded-2xl"></div>
            <div className="galeri h-60 bg-[#345CAD]/20 rounded-2xl"></div>
            <div className="galeri h-60 bg-[#345CAD]/20 rounded-2xl"></div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 px-6 text-center">
          <div className="bg-[#345CAD] max-w-3xl mx-auto p-12 rounded-3xl text-white">
            <h2 className="text-3xl font-bold mb-4">Siap Mulai?</h2>
            <p className="text-white/80 mb-6">
              Bergabung sekarang dan temukan karakter favoritmu.
            </p>
            <button className="bg-white text-[#345CAD] px-6 py-3 rounded-xl font-medium">
              Gabung Sekarang
            </button>
          </div>
        </section>
      </main>
    </>
  );
};

export default BelajarTiga;
