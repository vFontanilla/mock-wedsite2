"use client";
import Image from "next/image";

export default function HeroSection() {
  return (
    <div className="px-0">
      <div className="relative w-full h-[40vh] sm:h-[50vh] lg:h-[100vh]">
        {/* Background Image */}
        <Image
          src="/images/16_9.jpg"
          alt="Hero section"
          fill
          sizes="100vw"
          className="object-cover"
          priority
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40" />

        {/* Centered Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          {/* Names */}
          <h1 className="text-white text-4xl sm:text-6xl lg:text-8xl font-bold tracking-wide drop-shadow-2xl animate-fadeInUp">
            John <span className="text-[#471423]">&</span> Dowy
          </h1>

          {/* Divider line */}
          <div className="w-24 h-[2px] bg-white/70 my-4 animate-fadeIn" />

          {/* Date */}
          <p className="text-white text-lg sm:text-2xl lg:text-3xl font-light drop-shadow-md animate-fadeInUp delay-200">
            August 25, 2026
          </p>

          {/* Time */}
          <p className="text-white text-base sm:text-xl lg:text-2xl font-light drop-shadow-md animate-fadeInUp delay-300">
            3:00 PM
          </p>

          {/* Venue */}
          <p className="text-white text-sm sm:text-lg lg:text-xl font-medium drop-shadow-md animate-fadeInUp delay-400">
            Nature’s Village, Talisay City
          </p>

          {/* Subtitle */}
          <p className="text-white/80 text-base sm:text-lg lg:text-xl italic mt-3 animate-fadeInUp delay-500">
            Join us for a day full of love & celebration
          </p>
        </div>
      </div>
    </div>
  );
}
