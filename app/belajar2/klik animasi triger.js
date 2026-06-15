"use client";
import gsap from "gsap";
import { useRef } from "react";

export default function Page() {
  const boxRef = useRef(null);

  const handleClick = () => {
    gsap.to(boxRef.current, {
      x: 200,
      duration: 1,
      rotation: 360,
    });
  };

  return (
    <div className="h-screen flex flex-col items-center justify-center gap-6">
      <div
        ref={boxRef}
        className="w-32 h-32 bg-purple-500"
      ></div>

      <button
        onClick={handleClick}
        className="px-6 py-2 bg-black text-white rounded"
      >
        Klik Aku
      </button>
    </div>
  );
}