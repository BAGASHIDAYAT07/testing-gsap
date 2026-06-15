"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function Page() {
  const allData = [
    "Item 1","Item 2","Item 3",
    "Item 4","Item 5","Item 6",
    "Item 7","Item 8","Item 9",
    "Item 10","Item 11","Item 12",
  ];

  const [visible, setVisible] = useState(3);
  const [loading, setLoading] = useState(false);

  const loadMoreRef = useRef(null);

  const visibleData = allData.slice(0, visible);

  // 🔥 OBSERVER
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !loading) {
        setLoading(true);

        // simulasi loading delay
        setTimeout(() => {
          setVisible((prev) => {
            if (prev >= allData.length) return prev;
            return prev + 3;
          });
          setLoading(false);
        }, 1000);
      }
    });

    if (loadMoreRef.current) {
      observer.observe(loadMoreRef.current);
    }

    return () => observer.disconnect();
  }, [loading]);

  // 🔥 GSAP
  useEffect(() => {
    gsap.from(".card", {
      y: 50,
      opacity: 0,
      duration: 0.6,
      stagger: 0.1,
      ease: "power3.out",
    });
  }, [visible]);

  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6">Infinite Scroll</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {visibleData.map((item, i) => (
          <div key={i} className="card p-6 bg-white rounded shadow">
            {item}
          </div>
        ))}
      </div>

      {/* 🔻 Spacer biar bisa scroll */}
      <div className="h-500"></div>

      {/* 🔻 Trigger */}
      {visible < allData.length && (
        <div
          ref={loadMoreRef}
          className="h-20 flex items-center justify-center text-gray-500"
        >
          {loading ? "Loading..." : "Scroll untuk load"}
        </div>
      )}

      {/* 🔻 selesai */}
      {visible >= allData.length && (
        <div className="h-20 flex items-center justify-center text-gray-400">
          Semua data sudah ditampilkan
        </div>
      )}
    </main>
  );
}