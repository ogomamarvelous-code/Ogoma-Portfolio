import React, { useState, useEffect, useRef } from "react";
import { motion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import ecosip1 from "../../ecosip_1.png";
import fashion from "../../fashion.png";
import pgr1 from "../../Pgr_1.jpg";
import pgr3 from "../../pgr_3.jpg";
import forex1 from "../../forex_1.png";
import pgr4 from "../../pgr_4.jpg";

interface AdSlide {
  image: string;
  title: string;
  subline: string;
}

export default function AdCreativeLookbook() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const viewportRef = useRef<HTMLDivElement>(null);

  const adSlides: AdSlide[] = [
    {
      image: ecosip1,
      title: "Ecosip Stainless Water Bottle",
      subline: "Healthy, BPA-free utility product card optimized for direct-to-consumer e-commerce scaling."
    },
    {
      image: fashion,
      title: "Foxes Vera Editorial Layout",
      subline: "Modern violet-themed conceptual graphic representing high-fashion streetwear collections."
    },
    {
      image: pgr1,
      title: "PGR Travel Testimonials Grid",
      subline: "High-converting feedback layouts compiling successful visa acquisitions."
    },
    {
      image: pgr3,
      title: "PGR Travel Proof Ledger",
      subline: "Interactive visual proof of rapid visa delivery for target demographics."
    },
    {
      image: forex1,
      title: "Forex Money Machine Course",
      subline: "High-intent promotional banner for smartphone-based trading masterclass and mentorship."
    },
    {
      image: pgr4,
      title: "PGR Travel Verified Feedback",
      subline: "Strategic trust builders designed to lower lead cost and convert fast."
    }
  ];

  const scrollToSlide = (index: number) => {
    if (viewportRef.current) {
      const width = viewportRef.current.clientWidth;
      viewportRef.current.scrollTo({
        left: width * index,
        behavior: "smooth"
      });
      setActiveSlide(index);
    }
  };

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const scrollLeft = e.currentTarget.scrollLeft;
    const width = e.currentTarget.clientWidth;
    if (width > 0) {
      const index = Math.round(scrollLeft / width);
      if (index >= 0 && index < adSlides.length && index !== activeSlide) {
        setActiveSlide(index);
      }
    }
  };

  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      const nextSlide = (activeSlide + 1) % adSlides.length;
      scrollToSlide(nextSlide);
    }, 4500);
    return () => clearInterval(interval);
  }, [isHovered, activeSlide, adSlides.length]);

  return (
    <section 
      className="relative z-10 w-full bg-[#0D0D0D] py-20 sm:py-28 border-t border-neutral-900/60 overflow-hidden" 
      id="ad-creative-lookbook"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Heading with Syne Bold */}
        <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-16">
          <span className="text-[10px] font-syne font-extrabold tracking-[0.25em] text-[#B8CDDC] uppercase">
            Creative Portfolio
          </span>
          <h2 className="font-syne font-bold text-[32px] sm:text-[48px] text-white tracking-tight leading-none mt-3">
            Ad Creative Lookbook
          </h2>
          <p className="font-sans text-[#A3A3A3] text-xs sm:text-sm leading-relaxed font-light mt-4 max-w-xl mx-auto">
            When creativity meets strategy, go through some of my graphic designs for multiple industries.
          </p>
        </div>

        {/* Carousel Container */}
        <div 
          className="w-full max-w-[550px] mx-auto px-1 relative"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Scroll snap 1080x1080 viewport */}
          <div 
            ref={viewportRef}
            onScroll={handleScroll}
            className="flex overflow-x-auto snap-x snap-mandatory scrollbar-none aspect-square w-full bg-[#1E2225] rounded-xl border border-white/[0.05] shadow-2xl relative select-none"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {adSlides.map((slide, idx) => (
              <div 
                key={idx}
                className="flex-shrink-0 w-full h-full snap-start relative overflow-hidden aspect-square"
              >
                <img 
                  src={slide.image} 
                  alt={slide.title} 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover pointer-events-none select-none transition-transform duration-700 hover:scale-105"
                />
                
                {/* Visual Glassmorphism overlay for slide detail text */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent p-6 sm:p-8 flex flex-col justify-end">
                  <span className="text-[10px] font-mono tracking-widest text-[#B8CDDC] uppercase mb-1">
                    Creative Card 0{idx + 1} / 0{adSlides.length}
                  </span>
                  <h3 className="font-syne font-bold text-base sm:text-lg text-white tracking-tight mb-2">
                    {slide.title}
                  </h3>
                  {/* Subheadline with modern Inter (font-sans) font */}
                  <p className="font-sans text-neutral-300 text-xs sm:text-sm font-light leading-relaxed">
                    {slide.subline}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Controls: Pagination Indicator Dots and Navigation Arrows */}
          <div className="flex items-center justify-between mt-6 px-1">
            {/* Dots navigation indicator */}
            <div className="flex gap-2">
              {adSlides.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => scrollToSlide(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    activeSlide === idx ? "w-6 bg-[#B8CDDC]" : "w-1.5 bg-neutral-700 hover:bg-neutral-500"
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            {/* Quick Action Navigation Arrows */}
            <div className="flex gap-2">
              <button 
                onClick={() => scrollToSlide((activeSlide - 1 + adSlides.length) % adSlides.length)}
                className="w-8 h-8 rounded-full border border-white/[0.06] bg-[#1E2225] hover:bg-[#252a2e] text-[#B8CDDC] hover:text-white flex items-center justify-center transition-all duration-300 hover:border-[#B8CDDC]/50"
                aria-label="Previous slide"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
              <button 
                onClick={() => scrollToSlide((activeSlide + 1) % adSlides.length)}
                className="w-8 h-8 rounded-full border border-white/[0.06] bg-[#1E2225] hover:bg-[#252a2e] text-[#B8CDDC] hover:text-white flex items-center justify-center transition-all duration-300 hover:border-[#B8CDDC]/50"
                aria-label="Next slide"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
