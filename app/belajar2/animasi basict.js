'use client'
import gsap from "gsap"
import { useRef } from "react"
import { useGSAP } from "@gsap/react"

export default function Page() {
  const datas = ["k", "i", "c", "a", "w"]
  const containerRef = useRef(null)

  useGSAP(() => {
    const tl = gsap.timeline()

    // 🎬 MASUK
    tl.fromTo(".box",
      { y: 200, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.2
      }
    )

    // 🎬 KELUAR
    tl.to(".box", {
      y: -200,
      opacity: 0,
      duration: 1,
      stagger: 0.2
    }, "+=0.5") // delay setelah masuk

  }, { scope: containerRef })

  return (
    <main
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
    </main>
  )
}