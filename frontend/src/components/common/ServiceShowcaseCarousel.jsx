import React, { useState, useEffect } from 'react';
import { LuChevronLeft, LuChevronRight, LuSparkles } from 'react-icons/lu';

const SHOWCASE_SLIDES = [
  {
    src: '/IMG_1243.JPG.jpeg',
    title: 'Shop & Showroom Cleaning',
    subtitle: 'Spotless glass displays, fixtures, and retail floors for commercial spaces'
  },
  {
    src: '/IMG_1244.JPG.jpeg',
    title: 'Office & Corporate Deep Cleaning',
    subtitle: 'Mechanized floor scrubbing, workstation sanitization, and trained uniformed crew'
  },
  {
    src: '/IMG_1245.JPG.jpeg',
    title: 'Commercial Spaces & Hygiene Care',
    subtitle: 'Eco-friendly chemicals, professional equipment, and on-time service delivery'
  }
];

export default function ServiceShowcaseCarousel({ className = '' }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SHOWCASE_SLIDES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [isPaused]);

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + SHOWCASE_SLIDES.length) % SHOWCASE_SLIDES.length);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % SHOWCASE_SLIDES.length);
  };

  const currentSlide = SHOWCASE_SLIDES[activeIndex];

  return (
    <div
      className={`max-w-lg mx-auto ${className}`}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="relative">
        <img
          src={currentSlide.src}
          alt={currentSlide.title}
          className="w-full h-auto rounded-3xl shadow-lg block transition-opacity duration-300"
        />

        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous slide"
          className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#10231D]/80 hover:bg-[#E9A23B] text-[#F4EFE6] hover:text-[#10231D] border border-[#E9A23B]/40 flex items-center justify-center transition shadow-md"
        >
          <LuChevronLeft className="w-5 h-5" />
        </button>

        <button
          type="button"
          onClick={goNext}
          aria-label="Next slide"
          className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#10231D]/80 hover:bg-[#E9A23B] text-[#F4EFE6] hover:text-[#10231D] border border-[#E9A23B]/40 flex items-center justify-center transition shadow-md"
        >
          <LuChevronRight className="w-5 h-5" />
        </button>
      </div>

      <div className="mt-3 flex items-center justify-center gap-2">
        {SHOWCASE_SLIDES.map((slide, idx) => (
          <button
            key={slide.src}
            type="button"
            onClick={() => setActiveIndex(idx)}
            aria-label={`Go to slide ${idx + 1}: ${slide.title}`}
            className={`h-2.5 rounded-full transition-all ${
              idx === activeIndex
                ? 'w-7 bg-[#10231D]'
                : 'w-2.5 bg-[#10231D]/25 hover:bg-[#10231D]/50'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
