"use client";
import gsap from "gsap";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";

export default function Page() {
  const datas = ["k", "i", "c", "a", "w"];
  const cntRef = useRef(null)

  useGSAP(() => {
    const tl = gsap.timeline()

    tl.fromTo(".box", {
      y: 200,
      opacity: 0,
    },{
      y: 0,
      opacity: 1,
      duration: 1,
      stagger: 0.5,
    })

    tl.to(".box", {
      duration: 1,
      stagger: 0.5,
      backgroundColor: "red",
    }, "+=0.5")
    
    tl.to(".box", {
      y: -200,
      opacity: 0,
      duration: 1,
      stagger: 0.5,
    }, "+=0.5")

  },{
    scope: cntRef
  });

  return (
    <main ref={cntRef} className="h-screen flex items-center justify-center gap-4">
      {datas.map((item, idx) => (
        <div
          key={idx}
          className="box w-40 h-40 bg-purple-500 flex items-center justify-center text-white"
        >
          <h1 className="text-8xl font-bold uppercase">{item}</h1>
        </div>
      ))}
    </main>
  );
}
