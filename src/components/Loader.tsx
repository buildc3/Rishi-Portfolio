"use client";

import { useEffect, useState } from "react";

export default function Loader({ onComplete }: { onComplete: () => void }) {
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => setFadeOut(true), 5500);
    const completeTimer = setTimeout(() => onComplete(), 6000);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-black transition-opacity duration-500 ${
        fadeOut ? "opacity-0" : "opacity-100"
      }`}
    >
      <svg
        width="120"
        height="120"
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="animate-spin-slow"
      >
        {/* Outer ring */}
        <circle
          cx="60"
          cy="60"
          r="54"
          stroke="url(#gradient1)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="260 80"
          className="animate-dash"
        />
        {/* Inner ring */}
        <circle
          cx="60"
          cy="60"
          r="38"
          stroke="url(#gradient2)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="180 60"
          className="animate-dash-reverse"
        />
        {/* Center dot */}
        <circle cx="60" cy="60" r="6" fill="white" className="animate-pulse" />

        <defs>
          <linearGradient id="gradient1" x1="0" y1="0" x2="120" y2="120">
            <stop offset="0%" stopColor="#a78bfa" />
            <stop offset="50%" stopColor="#818cf8" />
            <stop offset="100%" stopColor="#6366f1" />
          </linearGradient>
          <linearGradient id="gradient2" x1="120" y1="0" x2="0" y2="120">
            <stop offset="0%" stopColor="#c084fc" />
            <stop offset="100%" stopColor="#8b5cf6" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
