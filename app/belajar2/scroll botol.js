"use client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export default function Page() {
  const containerRef = useRef(null);
  const wrapperRef = useRef(null);
  const textRef = useRef(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "+=3000", // panjang scroll
        scrub: true,
        pin: true,
      },
    });

    // 🔥 BACKGROUND SCROLL (INI YANG BIKIN SECTION PINDAH)
    tl.to(wrapperRef.current, {
      y: "-300vh", // geser 4 section
      ease: "none",
    }, 0);

    // 🔥 TEXT PINDAH SESUAI SECTION

    // section 2 (kanan)
    tl.to(textRef.current, {
      x: 400,
      scale: 0.8,
      duration: 0.5,
    }, 0);

    // section 3 (bawah)
    tl.to(textRef.current, {
      x: 0,
      y: 250,
      scale: 0.7,
      duration: 1,
    }, 1);

    // section 4 (kiri)
    tl.to(textRef.current, {
      x: -400,
      y: 0,
      scale: 0.9,
      duration: 1,
    }, 2);

  });

  return (
    <main>
      
      {/* CONTAINER */}
      <section
        ref={containerRef}
        className="h-screen overflow-hidden relative"
      >

        {/* 🔥 WRAPPER BACKGROUND (YANG DIGESER) */}
        <div ref={wrapperRef} className="absolute top-0 left-0 w-full">

          <div className="h-screen bg-red-200 flex items-center justify-center">
            <h2 className="text-3xl">Section 1 (Tengah)</h2>
          </div>

          <div className="h-screen bg-blue-200 flex items-center justify-end pr-20">
            <h2 className="text-3xl">Section 2 (Kanan)</h2>
          </div>

          <div className="h-screen bg-green-200 flex items-end justify-center pb-20">
            <h2 className="text-3xl">Section 3 (Bawah)</h2>
          </div>

          <div className="h-screen bg-yellow-200 flex items-center justify-start pl-20">
            <h2 className="text-3xl">Section 4 (Kiri)</h2>
          </div>

        </div>

        {/* 🔥 TEXT YANG PINDAH */}
        <h1
          ref={textRef}
          className="text-7xl font-bold absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        >
          HALO
        </h1>
      </section>

      {/* spacer biar keluar dari pin */}
      <div className="h-screen bg-black"></div>
    </main>
  );
}