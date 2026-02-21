"use client";

import { useState, useCallback } from "react";
import dynamic from "next/dynamic";
import Loader from "@/components/Loader";

const SplineScene = dynamic(() => import("@/components/SplineScene"), {
  ssr: false,
});

export default function Home() {
  const [loading, setLoading] = useState(true);

  const handleLoaderComplete = useCallback(() => {
    setLoading(false);
  }, []);

  return (
    <main className="relative w-full h-screen bg-black">
      {loading && <Loader onComplete={handleLoaderComplete} />}
      <div
        className={`w-full h-full transition-opacity duration-700 ${
          loading ? "opacity-0" : "opacity-100"
        }`}
      >
        <SplineScene />
      </div>
    </main>
  );
}
