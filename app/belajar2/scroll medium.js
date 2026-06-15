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
    // set posisi awal (kayak kesapu dari kanan)
    gsap.set(".box", {
      x: 150,
      opacity: 0,
      skewX: 20,
    });

    // muncul pas scroll
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: cntRef.current,
        start: "top 80%",
        toggleActions: "play none none reset"
      },
    });
    
    // ngikut scrol
    // const tl = gsap.timeline({
    //   scrollTrigger: {
    //     trigger: cntRef.current,
    //     start: "top 80%",
    //     end: "top 30%",
    //     scrub: true,
    //   },
    // });


    // masuk (efek sapu)
    tl.to(".box", {
      x: 0,
      opacity: 1,
      skewX: 0,
      duration: 1,
      ease: "power3.out",
      stagger: 0.2,
    });

    // ubah warna
    tl.to(".box", {
      backgroundColor: "black",
      color: "white",
      duration: 1,
      stagger: 0.2,
    });

    // keluar ke kiri (kayak kesapu lagi)
    tl.to(".box", {
      x: -150,
      opacity: 0,
      skewX: -20,
      duration: 1,
      ease: "power3.in",
      stagger: 0.2,
    });
  }, {
    scope: cntRef,
  });

  return (
    <main className="min-h-[200vh] bg-white">
      {/* spacer atas */}
      <div className="h-screen"></div>

      <section
        ref={cntRef}
        className="h-screen bg-blue-700 flex items-center justify-center gap-4"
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

      {/* spacer bawah */}
      <div className="h-screen"></div>
    </main>
  );
}