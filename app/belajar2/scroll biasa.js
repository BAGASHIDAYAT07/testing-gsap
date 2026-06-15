"use client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export default function Page() {
  const datas = ["k", "i", "c", "a", "w"];
  const cntRef = useRef(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: cntRef.current,
        start: "top 80%",
        end: "top 30%",
        scrub: true, // animasi ikut scroll
        // markers: true, 
      },
    });

    tl.fromTo(
      ".box",
      {
        y: 200,
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.3,
      }
    );

    // ubah warna
    tl.to(".box", {
      backgroundColor: "red",
      duration: 1,
      stagger: 0.3,
    });

    // keluar
    tl.to(".box", {
      y: -200,
      opacity: 0,
      duration: 1,
      stagger: 0.3,
    });
  }, {
    scope: cntRef,
  });

  return (
    <main className="min-h-[200vh] bg-black">
      {/* spacer biar bisa discroll */}
      <div className="h-screen"></div>

      <section
        ref={cntRef}
        className="h-screen flex items-center justify-center gap-4"
      >
        {datas.map((item, idx) => (
          <div
            key={idx}
            className="box w-40 h-40 bg-purple-500 flex items-center justify-center text-white"
          >
            <h1 className="text-8xl font-bold uppercase">{item}</h1>
          </div>
        ))}
      </section>

      <div className="h-screen"></div>
    </main>
  );
}