/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, ArrowDown, ArrowRight, Download, Eye, User, Mail, MessageSquare, Linkedin, Instagram, Facebook } from "lucide-react";
import AdCreativeLookbook from "./components/AdCreativeLookbook";
import pgrLogo from "../pgr_logo.jpg";
import apexLogo from "../apex_logo.jpg";
import hustlithimLogo from "../hustlithim_logo.jpg";
import headerImage from "./assets/images/header_image.jpg";
import pgrMetaAdScreenshot from "./assets/images/pgr_meta_ad_screenshot.png";
import leadwayPropertyMetaAdScreenshot from "./assets/images/leadway_property_meta_ad_screenshot.jpg";
import aboutMeImage2 from "./assets/images/about_me_image_2.jpg";
import mssCert from "./assets/images/mss_cert.jpg";
import kimbarretCert from "./assets/images/kimbarret_cert.jpg";
import alephCert from "./assets/images/aleph_cert.jpg";

function CountingNumber({ value }: { value: string }) {
  const [displayValue, setDisplayValue] = useState("0");
  const elementRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const match = value.match(/^(₦?)([\d.]+)(.*)$/);
    if (!match) {
      setDisplayValue(value);
      return;
    }

    const prefix = match[1] || "";
    const target = parseFloat(match[2]);
    const suffix = match[3] || "";
    const isDecimal = match[2].includes(".");

    let observer: IntersectionObserver | null = null;
    let animationFrameId: number;

    const startAnimation = () => {
      const duration = 2000;
      const startTime = performance.now();

      const updateCount = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        const easeOutQuad = (t: number) => t * (2 - t);
        const currentCount = easeOutQuad(progress) * target;
        
        const formattedCount = isDecimal 
          ? currentCount.toFixed(1) 
          : Math.floor(currentCount).toString();

        setDisplayValue(`${prefix}${formattedCount}${suffix}`);

        if (progress < 1) {
          animationFrameId = requestAnimationFrame(updateCount);
        } else {
          setDisplayValue(value);
        }
      };

      animationFrameId = requestAnimationFrame(updateCount);
    };

    if (elementRef.current) {
      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            startAnimation();
            if (observer) {
              observer.unobserve(entry.target);
            }
          }
        },
        { threshold: 0.1 }
      );
      observer.observe(elementRef.current);
    }

    return () => {
      if (observer && elementRef.current) {
        observer.unobserve(elementRef.current);
      }
      cancelAnimationFrame(animationFrameId);
    };
  }, [value]);

  return <span ref={elementRef}>{displayValue}</span>;
}

export default function App() {
  const [hoveredMetric, setHoveredMetric] = useState<number | null>(null);
  const [formName, setFormName] = useState("");
  const [formProjectType, setFormProjectType] = useState("");
  const [selectedProjectType, setSelectedProjectType] = useState("Lead Gen");
  const [customProjectType, setCustomProjectType] = useState("");
  const [formSubmitted, setFormSubmitted] = useState(false);

  const [formName2, setFormName2] = useState("");
  const [formProjectType2, setFormProjectType2] = useState("");
  const [selectedProjectType2, setSelectedProjectType2] = useState("Lead Gen");
  const [customProjectType2, setCustomProjectType2] = useState("");
  const [formSubmitted2, setFormSubmitted2] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (window.location.hash) {
      const hash = window.location.hash;
      const targetId = hash.replace("#", "");
      const timer = setTimeout(() => {
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 300);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
    e.preventDefault();
    const pathname = window.location.pathname;
    const isHomepage = pathname === "/" || pathname === "/index.html" || pathname === "" || !pathname.includes(".html");
    
    if (isHomepage) {
      const targetId = hash.replace("#", "");
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      setIsMobileMenuOpen(false);
    } else {
      window.location.href = `/index.html${hash}`;
    }
  };



  const metrics = [
    { value: "₦14M+", label: "Tracked Revenue" },
    { value: "250K+", label: "Targeted Reach" },
    { value: "150+", label: "Qualified Leads" },
    { value: "4+", label: "Industries Served" },
  ];

  const campaigns = [
    {
      id: "campaign-pgr",
      client: "PGR TRAVEL & VISA",
      subtitle: "Meta ad",
      goal: "Generate high-intent travel inquiries",
      metrics: [
        { value: "93.2K+", label: "Audience Reach" },
        { value: "20", label: "Direct Sales" }
      ],
      highlight: "RESULT: ₦5M – ₦9.2M Revenue Generated",
    },
    {
      id: "campaign-leadway",
      client: "LEADWAY PROPERTY",
      subtitle: "Sleek Instagram",
      goal: "Secure qualified real estate investors",
      metrics: [
        { value: "50", label: "Qualified Leads" },
        { value: "6", label: "Converted Clients" }
      ],
      highlight: "RESULT: Cost Per Lead kept under ₦2,379",
    },

  ];

  return (
    <div className="min-h-screen bg-[#0D0D0D] text-white font-sans flex flex-col justify-between overflow-x-hidden relative selection:bg-[#B8CDDC] selection:text-[#0D0D0D]">
      
      {/* Premium Fixed Header */}
      <header 
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: '72px',
          backgroundColor: 'rgba(13, 13, 13, 0.9)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          borderBottom: '1px solid rgba(184, 205, 220, 0.05)',
          zIndex: 100
        }}
        className="w-full flex items-center"
        id="app-header"
      >
        <div className="max-w-7xl mx-auto w-full px-6 md:px-12 flex items-center justify-between">
          {/* Identity */}
          <a 
            href="/" 
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
              setIsMobileMenuOpen(false);
            }}
            className="font-syne font-bold text-[16px] text-white tracking-tight hover:opacity-80 transition-opacity cursor-pointer"
            id="header-logo-link"
          >
            OGOMA MARVELOUS E.
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-4 lg:gap-8" id="desktop-nav">
            <a 
              href="/casestudies.html"
              className="text-[#B8CDDC] hover:text-[#F97316] transition-all duration-300 font-sans text-[11px] lg:text-[13px] uppercase tracking-[0.06em] font-medium"
              id="nav-link-work"
            >
              <span className="lg:hidden">Projects</span>
              <span className="hidden lg:inline">View Projects</span>
            </a>
            <a 
              href="#about-me"
              onClick={(e) => handleNavClick(e, '#about-me')}
              className="text-[#B8CDDC] hover:text-[#F97316] transition-all duration-300 font-sans text-[11px] lg:text-[13px] uppercase tracking-[0.06em] font-medium"
              id="nav-link-about"
            >
              <span className="lg:hidden">About</span>
              <span className="hidden lg:inline">About & Credentials</span>
            </a>
            <a 
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="bg-[#B8CDDC] text-[#0D0D0D] hover:bg-[#F97316] transition-all duration-300 font-sans text-[11px] lg:text-[13px] uppercase tracking-[0.06em] font-bold px-3.5 py-2 lg:px-5 lg:py-2.5 rounded-[4px] shadow-sm whitespace-nowrap"
              id="nav-link-contact"
            >
              <span className="lg:hidden">Talk</span>
              <span className="hidden lg:inline">Let's Talk</span>
            </a>
          </nav>

          {/* Mobile Toggle Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden flex flex-col justify-between w-6 h-3.5 z-[101] relative group cursor-pointer focus:outline-none"
            aria-label="Toggle Menu"
            id="mobile-nav-toggle"
          >
            <span className={`h-[1.5px] bg-[#B8CDDC] transition-all duration-300 ease-out ${isMobileMenuOpen ? 'rotate-45 translate-y-[6px] w-6' : 'w-6'}`} />
            <span className={`h-[1.5px] bg-[#B8CDDC] transition-all duration-300 ease-out ${isMobileMenuOpen ? '-rotate-45 -translate-y-[6.5px] w-6' : 'w-4 ml-auto group-hover:w-6'}`} />
          </button>
        </div>
      </header>

      {/* Mobile Right-side Off-canvas Navigation Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black z-[110] cursor-pointer"
              id="mobile-drawer-backdrop"
            />

            {/* Off-canvas Drawer Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              className="fixed top-0 right-0 h-screen w-[280px] sm:w-[320px] bg-[#0D0D0D] border-l border-neutral-900 shadow-2xl z-[120] flex flex-col justify-between p-8"
              id="mobile-overlay-menu"
            >
              <div className="flex flex-col gap-12 mt-8">
                {/* Drawer Header / Close button */}
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-mono text-[20px] tracking-[0.2em] uppercase text-neutral-500">
                      Menu Navigation
                    </span>
                    <div className="h-[1px] w-12 bg-[#F97316] mt-2" />
                  </div>
                  <button 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-neutral-400 hover:text-white transition-colors duration-200 cursor-pointer focus:outline-none p-1"
                    aria-label="Close menu"
                  >
                    <span className="text-xl font-light">✕</span>
                  </button>
                </div>

                <nav className="flex flex-col gap-8" id="mobile-nav-links">
                  <a 
                    href="/casestudies.html"
                    className="font-syne font-bold text-[15px] text-[#B8CDDC] hover:text-[#F97316] transition-colors duration-300 tracking-wide"
                    id="mobile-link-work"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    View Projects
                  </a>
                  <a 
                    href="#about-me"
                    onClick={(e) => {
                      handleNavClick(e, '#about-me');
                      setIsMobileMenuOpen(false);
                    }}
                    className="font-syne font-bold text-[15px] text-[#B8CDDC] hover:text-[#F97316] transition-colors duration-300 tracking-wide"
                    id="mobile-link-about"
                  >
                    About & Credentials
                  </a>
                  <a 
                    href="#contact"
                    onClick={(e) => {
                      handleNavClick(e, '#contact');
                      setIsMobileMenuOpen(false);
                    }}
                    className="font-syne font-bold text-[15px] text-[#B8CDDC] hover:text-[#F97316] transition-colors duration-300 tracking-wide"
                    id="mobile-link-contact"
                  >
                    Let's Talk
                  </a>
                </nav>
              </div>

              {/* Drawer Footer */}
              <div className="flex flex-col gap-4 border-t border-neutral-900/80 pt-6">
                <span className="font-mono text-[9px] tracking-wider text-neutral-600 uppercase">
                  Direct Line
                </span>
                <a 
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=ogomamarvelous@gmail.com" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-sans text-xs text-neutral-400 hover:text-white transition-colors duration-300"
                >
                  ogomamarvelous@gmail.com
                </a>
                <div className="flex items-center gap-4 mt-2">
                  <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-neutral-400 hover:text-white transition-colors">
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-neutral-400 hover:text-white transition-colors">
                    <Instagram className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* 1. CANVAS BACKGROUND WATERMARK */}
      <div className="absolute inset-0 z-0 flex items-center justify-center select-none pointer-events-none overflow-hidden">
        <motion.span 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 0.03, scale: 1 }}
          transition={{ duration: 1.8, ease: "easeOut" }}
          className="font-syne font-extrabold text-[22vw] leading-none text-white tracking-tighter uppercase"
        >
          MARVEL
        </motion.span>
      </div>

      {/* Ambient Glow 1: Hero area upper-left viewport background to frame primary headline */}
      <div className="ambient-orange-hue -top-24 -left-24 opacity-80 pointer-events-none z-0" id="ambient-glow-hero" />

      {/* Decorative vertical lines and subtle grids for the premium editorial look */}
      <div className="absolute inset-y-0 left-6 md:left-12 w-[1px] bg-neutral-900/40 pointer-events-none z-10" />
      <div className="absolute inset-y-0 right-6 md:right-12 w-[1px] bg-neutral-900/40 pointer-events-none z-10" />

      {/* 2. SUBJECT LAYER & INTERFACE LAYER (HERO SECTION) */}
      <main className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-12 pt-28 pb-12 md:pt-40 md:pb-20 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center flex-grow">
        
        {/* Ambient Glow behind the main section elements with minimal 30% opacity */}
        <div className="ambient-orange-hue left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-30 pointer-events-none z-0" id="ambient-glow-main" />
        
        {/* INTERFACE LAYER (Left-Aligned Text Block) */}
        <div className="lg:col-span-7 flex flex-col items-start text-left z-20">
          


          {/* Headline */}
          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-syne font-extrabold text-[44px] md:text-[55px] leading-[1.08] text-white tracking-tight mb-6 max-w-2xl"
            id="hero-headline"
          >
            Turn Every Ad Spend Into <span className="text-[#B8CDDC]">Growth.</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="font-sans text-neutral-400 text-base sm:text-lg md:text-xl font-light leading-relaxed max-w-lg mb-10"
            id="hero-subheadline"
          >
            Paid acquisition built for startups and business brands.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto"
            id="cta-buttons-container"
          >
            {/* Primary CTA Button */}
            <a 
              href="/casestudies.html"
              id="cta-primary"
              className="bg-[#B8CDDC] text-[#0D0D0D] px-8 py-4 font-syne font-extrabold text-xs tracking-[0.15em] uppercase transition-all duration-300 hover:bg-white hover:shadow-[0_0_24px_rgba(184,205,220,0.35)] flex items-center justify-center gap-2.5 rounded-none group cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5 text-[#0D0D0D] group-hover:scale-110 transition-transform duration-300" />
              <span>View Case Studies</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#0D0D0D] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
            </a>

            {/* Secondary CTA Button */}
            <a 
              href="https://drive.google.com/file/d/16D8uwJcuTA1LgBtKViTpYQdZ_SE4l0LL/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              id="cta-secondary"
              className="border border-[#B8CDDC] text-[#B8CDDC] bg-transparent px-8 py-4 font-syne font-extrabold text-xs tracking-[0.15em] uppercase transition-all duration-300 hover:bg-[#B8CDDC]/10 flex items-center justify-center gap-2.5 rounded-none group cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-[#B8CDDC] group-hover:translate-y-0.5 transition-transform duration-300" />
              <span>Download Resume</span>
            </a>
          </motion.div>
        </div>

        {/* SUBJECT LAYER (Professional Portrait Layout) */}
        <div className="lg:col-span-5 relative w-full flex justify-center lg:justify-end z-10">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, ease: "easeOut", delay: 0.5 }}
            className="relative w-full max-w-[340px] md:max-w-[390px] aspect-[3/4] border border-neutral-800 p-2.5 bg-neutral-900/20 backdrop-blur-sm group overflow-hidden"
            id="portrait-frame"
          >
            {/* Precision Orange Accent Marker on the Frame */}
            <div className="absolute top-0 right-0 w-[2px] h-10 bg-[#F97316] z-20" />
            <div className="absolute top-0 right-0 w-10 h-[2px] bg-[#F97316] z-20" />

            {/* Inner border outline */}
            <div className="absolute inset-2.5 border border-neutral-800/60 pointer-events-none z-10" />

            {/* Portrait Image */}
            <img 
              src={headerImage} 
              alt="Ogoma Marvelous E. Professional Portrait" 
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover filter grayscale opacity-75 group-hover:grayscale-0 group-hover:opacity-95 transition-all duration-700 ease-out select-none pointer-events-none"
              id="portrait-image"
            />

            {/* Minimal Editorial Vignette Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-transparent to-transparent opacity-80 pointer-events-none z-10" />
          </motion.div>
        </div>
      </main>

      {/* Visual separation line */}
      <div className="w-full h-[1px] bg-[#1A1A1A] relative z-10" id="hero-footer-separator" />

      {/* 3. PERFORMANCE SNAPSHOT MATRIX */}
      <div className="relative z-10 w-full bg-[#090909]/80 border-t border-neutral-900 backdrop-blur-md" id="performance-snapshot-section">
        <div className="max-w-7xl mx-auto w-full px-6 md:px-12 py-0 text-[15px]">
          <div 
            className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-neutral-900 border-b border-neutral-900"
            id="performance-matrix"
          >
            {metrics.map((metric, idx) => (
              <div 
                key={idx}
                id={`metric-col-${idx + 1}`}
                onMouseEnter={() => setHoveredMetric(idx)}
                onMouseLeave={() => setHoveredMetric(null)}
                className="p-8 sm:p-10 flex flex-col justify-center items-start relative overflow-hidden group/cell transition-all duration-500 hover:bg-neutral-900/20 cursor-default"
              >
                {/* Precision Orange Bottom Indicator on Hover */}
                <div 
                  className={`absolute bottom-0 left-0 h-[2px] bg-[#F97316] transition-all duration-500 ease-out ${
                    hoveredMetric === idx ? "w-full" : "w-0"
                  }`} 
                />

                {/* Stat Headline */}
                <span className="font-syne font-extrabold text-white mb-2.5 tracking-tight group-hover/cell:translate-x-1 transition-transform duration-300 text-[25px] md:text-[25px] lg:text-[44px]">
                  <CountingNumber value={metric.value} />
                </span>

                {/* Stat Label */}
                <span className="font-sans text-[14px] uppercase tracking-[0.2em] text-neutral-500 group-hover/cell:text-neutral-300 transition-colors duration-300">
                  {metric.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Visual separation line */}
      <div className="w-full h-[1px] bg-[#1A1A1A] relative z-10" id="snapshot-highlights-separator" />

      {/* 4. SELECTED CAMPAIGN HIGHLIGHTS GRID */}
      <div id="campaign-highlights" className="scroll-mt-[100px]" />
      <section className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-12 py-16 md:py-24" id="campaign-highlights-section">
        
        {/* Ambient Glow 2: Campaign Highlights wide background cloud to enhance 3D depth */}
        <div className="ambient-orange-hue-wide left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-90 pointer-events-none z-0" id="ambient-glow-campaigns" />
        
        {/* Section Header */}
        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6" id="highlights-header">
          <div className="max-w-xl">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F97316]" />
            </div>
            <h2 className="font-syne font-extrabold text-[37px] md:text-[49px] text-white tracking-tight">
              Campaign Highlights
            </h2>
          </div>
          {/* Drag/Swipe hint only visible on mobile */}
          <div className="block md:hidden text-right">
            <span className="text-[10px] font-semibold tracking-[0.15em] text-neutral-500 uppercase flex items-center gap-2">
              Swipe to Explore <span className="animate-bounce">→</span>
            </span>
          </div>
        </div>

        {/* Campaign Highlights Grid */}
        <div 
          className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 pt-2 px-0"
          id="campaigns-container"
        >
          {campaigns.map((camp, idx) => (
            <div 
              key={camp.id}
              className="relative w-full"
            >
              {/* BACK-SHADOW LAYER: heavily blurred, low-intensity, non-aggressive orange cloud separate from card */}
              <div className="absolute inset-4 bg-[#F97316]/0.08 rounded-[16px] blur-[40px] pointer-events-none z-0" />

              {/* Physical Card in the front */}
              <motion.div
                id={camp.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: idx * 0.1 }}
                className="relative z-10 h-full bg-[#1E2225] rounded-[16px] p-5 md:p-8 flex flex-col justify-between border border-white/[0.04] hover:border-white/[0.08] transition-all duration-500 ease-out hover:-translate-y-1.5"
              >
                <div>
                  {/* Top Visual Frame / Image Placeholder */}
                  <div className="h-48 md:h-56 rounded-[12px] bg-[#121416]/90 border border-white/[0.04] overflow-hidden relative mb-2.5">
                    {camp.id === "campaign-pgr" && (
                      <div className="absolute inset-0 w-full h-full">
                        <img 
                          src={pgrMetaAdScreenshot} 
                          alt="PGR Meta Ad" 
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                        />
                      </div>
                    )}

                    {camp.id === "campaign-leadway" && (
                      <div className="absolute inset-0 w-full h-full">
                        <img 
                          src={leadwayPropertyMetaAdScreenshot} 
                          alt="Leadway Property Meta Ad" 
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                        />
                      </div>
                    )}
                  </div>

                  {/* Client Name */}
                  <div className="flex items-center justify-between mb-3 mt-4">
                    <span className="text-sm md:text-base font-syne font-extrabold tracking-tight text-[#FFFFFF] uppercase">
                      {camp.client}
                    </span>
                  </div>

                  {/* Campaign Goal */}
                  <p className="font-sans text-neutral-400 text-xs sm:text-sm font-light leading-relaxed mb-6">
                    {camp.goal}
                  </p>

                  {/* Metrics Line */}
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-white/[0.05] pt-5 mb-6">
                    {camp.metrics.map((m, mIdx) => (
                      <div key={mIdx} className="flex items-center gap-1.5">
                        {mIdx > 0 && <span className="text-neutral-700 mr-2">|</span>}
                        <span className="font-syne font-extrabold text-[#B8CDDC] tracking-tight text-base">
                          {m.value}
                        </span>
                        <span className="font-sans text-[11px] uppercase tracking-[0.05em] text-neutral-500 mt-0.5">
                          {m.label}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Highlight Box inside a subtle, slightly darker sub-container */}
                  <div className="bg-[#131618] border border-white/[0.03] p-4 rounded-xl mb-6 flex items-center gap-3">
                    {/* Precision Orange Accent Point */}
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F97316] shrink-0" />
                    <span className="font-sans text-xs sm:text-sm text-neutral-300 font-medium tracking-wide">
                      {camp.highlight}
                    </span>
                  </div>
                </div>

                {/* CTA Link */}
                <div className="mt-auto pt-2">
                  <a 
                    href={camp.id === "campaign-pgr" ? "/casestudies.html#pgr" : camp.id === "campaign-leadway" ? "/casestudies.html#leadway" : "/casestudies.html"}
                    className="font-syne text-[11px] uppercase tracking-[0.15em] font-extrabold text-[#B8CDDC] hover:text-white transition-colors duration-300 flex items-center gap-1 group/link"
                  >
                    <span>Read Success Story</span>
                    <span className="group-hover/link:translate-x-1 transition-transform duration-300">→</span>
                  </a>
                </div>
              </motion.div>
            </div>
          ))}
        </div>

        {/* View Projects CTA Button */}
        <div className="mt-16 text-center" id="view-projects-cta-container">
          <motion.a
            href="/casestudies.html"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-8 py-4 bg-transparent border-2 border-[#B8CDDC] text-[#B8CDDC] font-syne font-extrabold text-xs tracking-[0.15em] uppercase transition-all duration-300 hover:bg-[#B8CDDC] hover:text-[#0D0D0D] hover:shadow-[0_0_30px_rgba(184,205,220,0.25)] rounded-none group cursor-pointer"
            id="view-projects-cta-btn"
          >
            <span>View Projects</span>
            <span className="group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform duration-300">↗</span>
          </motion.a>
        </div>
      </section>

      {/* 4. ABOUT ME & THREE-STEP PROCESS */}
      <div id="about-me" className="scroll-mt-[100px]" />
      <section className="relative z-10 w-full bg-[#0D0D0D] py-16 sm:py-24 border-t border-neutral-900/60" id="about-process-section">
        <div className="max-w-7xl mx-auto px-6 md:px-12 mb-10 sm:mb-14 text-center">
          <h2 className="font-syne font-extrabold text-[36px] sm:text-[55px] text-white tracking-tight leading-none text-center">
            Who Am I?
          </h2>
        </div>
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-[3.5fr_3fr_3.5fr] gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Personal Introduction */}
          <div className="space-y-6">
            <div className="space-y-2">
              <span className="text-[10px] font-syne font-extrabold tracking-[0.2em] text-[#B8CDDC] uppercase">
                Performance Advertising Specialist
              </span>
              <h2 className="font-syne font-extrabold text-[20px] md:text-[30px] text-white tracking-tight leading-none pt-4 md:pt-0">
                Ogoma Marvelous E.
              </h2>
            </div>
            
            <p className="font-sans text-[#A3A3A3] text-[12px] md:text-[14px] leading-relaxed font-light">
              I help businesses use paid ads to get more customers, generate real leads, and grow their sales. Instead of confusing jargon, I focus on what actually matters: creating ads that stop the scroll and bringing back clear results that show exactly where your budget went. No guesswork. Just honest, proven numbers.
            </p>

          </div>

          {/* Center Column: Image Placeholder */}
          <div className="flex justify-center items-center w-full relative">
            {/* Ambient Glow 3: Soft studio back-light behind the portrait placeholder */}
            <div className="ambient-orange-hue left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-100 scale-75 pointer-events-none z-0" id="ambient-glow-about" />
            
            <div className="relative z-10 aspect-[3/4] w-full max-w-[340px] lg:max-w-none rounded-[16px] bg-[#1E2225]/80 border border-white/[0.05] overflow-hidden flex flex-col items-center justify-center group/portrait shadow-xl" id="portrait-placeholder-container">
              {/* Actual Professional Portrait Image */}
              <img 
                src={aboutMeImage2} 
                alt="Ogoma Marvelous E. Professional Portrait" 
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover/portrait:opacity-100 transition-all duration-700 ease-out select-none pointer-events-none"
                id="about-portrait-image"
              />

              {/* Ambient gradient behind */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#F97316]/5 to-transparent opacity-60 group-hover/portrait:opacity-100 transition-opacity duration-700 pointer-events-none" />
              
              {/* Camera Frame/Corner Brackets for editorial feel */}
              <div className="absolute top-4 left-4 w-4 h-4 border-t border-l border-white/20 pointer-events-none" />
              <div className="absolute top-4 right-4 w-4 h-4 border-t border-r border-white/20 pointer-events-none" />
              <div className="absolute bottom-4 left-4 w-4 h-4 border-b border-l border-white/20 pointer-events-none" />
              <div className="absolute bottom-4 right-4 w-4 h-4 border-b border-r border-white/20 pointer-events-none" />

              {/* Technical Grid Accent Overlay */}
              <div className="absolute inset-4 border border-dashed border-white/[0.03] rounded-lg pointer-events-none" />
              
              {/* Absolute bottom corner tag */}
              <div className="absolute bottom-5 text-[9px] font-mono tracking-widest text-white/50 uppercase bg-black/40 px-2 py-0.5 rounded pointer-events-none z-10">
                M.O. STRATEGIC HUB // 2026
              </div>
            </div>
          </div>

          {/* Right Column: Three Compact Mini-Cards */}
          <div className="space-y-4 sm:space-y-6">
            {/* Card 1 */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="bg-[#1E2225] rounded-[16px] p-4 border border-white/[0.03] flex flex-col gap-2 hover:border-white/[0.08] transition-all duration-300"
            >
              <h3 className="font-syne font-extrabold text-[14px] sm:text-[15px] text-white tracking-tight">
                Ads that Stops the Scroll
              </h3>
              <p className="font-sans text-[#A3A3A3] text-[15px] leading-relaxed font-light">
                I create clean, attractive ads that catch your customer's attention instantly while they are scrolling.
              </p>
            </motion.div>

            {/* Card 2 */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-[#1E2225] rounded-[16px] p-4 border border-white/[0.03] flex flex-col gap-2 hover:border-white/[0.08] transition-all duration-300"
            >
              <h3 className="font-syne font-extrabold text-[14px] sm:text-[15px] text-white tracking-tight">
                The Right Audience that will Buy.
              </h3>
              <p className="font-sans text-[#A3A3A3] text-[15px] leading-relaxed font-light">
                I make sure your budget is spent only on people who are genuinely interested in buying what you sell.
              </p>
            </motion.div>

            {/* Card 3 */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-[#1E2225] rounded-[16px] p-4 border border-white/[0.03] flex flex-col gap-2 hover:border-white/[0.08] transition-all duration-300"
            >
              <h3 className="font-syne font-extrabold text-[14px] sm:text-[15px] text-white tracking-tight">
                Data Driven Decision on Every Dollar Spent.
              </h3>
              <p className="font-sans text-[#A3A3A3] text-[15px] leading-relaxed font-light">
                I track the numbers closely so we can scale what works and stop what doesn't.
              </p>
            </motion.div>
          </div>

        </div>
      </section>

      {/* DUPLICATE LET'S TALK SECTION */}
      <section className="relative z-10 w-full bg-[#0D0D0D] py-20 sm:py-28 border-t border-neutral-900/60" id="contact-section-duplicate">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-16 sm:mb-24">
          
          {/* Column 1: WhatsApp Action Engine */}
          <div className="space-y-6 relative" id="whatsapp-action-container-duplicate">
            {/* Ambient Glow */}
            <div className="ambient-orange-hue left-0 -bottom-24 opacity-80 pointer-events-none z-0" id="ambient-glow-contact-duplicate" />
            
            <h2 className="font-syne font-extrabold text-[32px] sm:text-[44px] md:text-[48px] text-white tracking-tight leading-[1.1] relative z-10">
              Let's Scale Your Brand.
            </h2>
            <p className="font-sans text-[#A3A3A3] text-sm sm:text-base leading-relaxed font-light max-w-md relative z-10">
              Skip the back-and-forth emails. Tap below to launch a direct message and discuss your campaign goals with me immediately.
            </p>
            <div className="pt-2 relative z-10">
              <a 
                href="https://wa.me/2347064516902" 
                target="_blank" 
                rel="noopener noreferrer"
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#B8CDDC] text-[#0D0D0D] hover:bg-white transition-all duration-300 font-syne font-extrabold uppercase tracking-widest text-[11px] sm:text-[12px] h-[52px] px-8 rounded-full shadow-lg"
              >
                <span>Contact me on WhatsApp</span>
                <ArrowRight className="hidden lg:block w-4 h-4 transition-transform group-hover:translate-x-1" />
                <ArrowDown className="block lg:hidden w-4 h-4 animate-bounce" />
              </a>
            </div>
          </div>

          {/* Column 2: Formal Inquiry / Direct Mail Link */}
          <div className="bg-[#2a2c2f]/35 backdrop-blur-xl rounded-[16px] p-6 sm:p-8 border border-white/15 space-y-6 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)]" id="formal-inquiry-box-duplicate">
            <div className="flex items-center justify-between">
              <span className="font-syne font-extrabold uppercase tracking-[0.2em] text-[11px] text-[#B8CDDC]">
                Formal Inquiry
              </span>
              <Mail className="w-4 h-4 text-[#B8CDDC]" />
            </div>

            {formSubmitted2 ? (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-[#0D0D0D]/40 backdrop-blur-md border border-white/10 rounded-xl p-6 text-center space-y-2"
              >
                <p className="font-syne font-extrabold text-white text-sm">Inquiry received.</p>
                <p className="font-sans text-xs text-neutral-300">I'll get back to you shortly.</p>
                <button 
                  onClick={() => {
                    setFormSubmitted2(false);
                    setFormName2("");
                    setFormProjectType2("");
                    setSelectedProjectType2("Lead Gen");
                    setCustomProjectType2("");
                  }}
                  className="mt-3 font-sans text-[10px] uppercase tracking-wider text-[#B8CDDC] underline hover:text-white"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <form 
                onSubmit={(e) => {
                  e.preventDefault();
                  const finalProjectType = selectedProjectType2 === "Other" ? customProjectType2 : selectedProjectType2;
                  if (formName2.trim() && finalProjectType.trim()) {
                    setFormProjectType2(finalProjectType);
                    setFormSubmitted2(true);
                    const firstLetter = finalProjectType.trim().charAt(0).toLowerCase();
                    const article = ["a", "e", "i", "o", "u"].includes(firstLetter) ? "an" : "a";
                    const prefilledMessage = `Hi Marvelous I am interested in your meta ads strategy and management service. It is ${article} ${finalProjectType} Project. What's your pricing like?`;
                    const encodedMessage = encodeURIComponent(prefilledMessage);
                    window.open(`https://wa.me/2347064516902?text=${encodedMessage}`, "_blank");
                  }
                }}
                className="space-y-4"
              >
                <div className="flex flex-col space-y-1.5">
                  <input 
                    type="text"
                    required
                    placeholder="Your Name"
                    value={formName2}
                    onChange={(e) => setFormName2(e.target.value)}
                    className="w-full bg-[#0D0D0D]/50 border border-white/10 rounded-lg p-3 text-sm text-white placeholder-neutral-400 focus:outline-none focus:border-[#B8CDDC] transition-colors"
                  />
                </div>
                <div className="flex flex-col space-y-1.5">
                  <select 
                    value={selectedProjectType2}
                    onChange={(e) => setSelectedProjectType2(e.target.value)}
                    className="w-full bg-[#0D0D0D]/50 border border-white/10 rounded-lg p-3 text-sm text-white focus:outline-none focus:border-[#B8CDDC] transition-colors appearance-none cursor-pointer"
                    style={{
                      backgroundImage: `url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23B8CDDC' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e")`,
                      backgroundRepeat: "no-repeat",
                      backgroundPosition: "right 12px center",
                      backgroundSize: "16px"
                    }}
                  >
                    <option value="Lead Gen" className="bg-[#1E2225] text-white">Lead Gen</option>
                    <option value="E-commerce" className="bg-[#1E2225] text-white">E-commerce</option>
                    <option value="Scaling" className="bg-[#1E2225] text-white">Scaling</option>
                    <option value="Automation" className="bg-[#1E2225] text-white">Automation</option>
                    <option value="Other" className="bg-[#1E2225] text-white">Other</option>
                  </select>
                </div>

                {selectedProjectType2 === "Other" && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="flex flex-col space-y-1.5"
                  >
                    <input 
                      type="text"
                      required
                      placeholder="Specify your project type"
                      value={customProjectType2}
                      onChange={(e) => setCustomProjectType2(e.target.value)}
                      className="w-full bg-[#0D0D0D]/50 border border-white/10 rounded-lg p-3 text-sm text-white placeholder-neutral-400 focus:outline-none focus:border-[#B8CDDC] transition-colors"
                    />
                  </motion.div>
                )}

                <button 
                  type="submit"
                  className="w-full bg-[#B8CDDC] hover:bg-white text-[#0D0D0D] py-3 rounded-lg text-xs font-syne uppercase tracking-widest font-extrabold transition-colors duration-300 shadow-md"
                >
                  Submit Inquiry
                </button>
              </form>
            )}

            <div className="border-t border-white/[0.04] pt-5 text-center flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2">
              <span className="font-sans text-xs text-neutral-400">For Recruiters:</span>
              <a 
                href="mailto:ogomamarvelous@gmail.com" 
                className="font-syne text-[14px] sm:text-[15px] text-white font-bold tracking-tight hover:text-[#B8CDDC] transition-colors underline decoration-white/20 hover:decoration-[#B8CDDC]"
              >
                ogomamarvelous@gmail.com
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* 4.4. PREMIUM EDITORIAL CREDENTIALS SECTION */}
      <section className="relative z-10 w-full bg-[#0D0D0D] py-20 sm:py-28 border-t border-neutral-900/60 overflow-hidden" id="credentials-section">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          {/* Section Header */}
          <div className="max-w-3xl mb-12 sm:mb-16">
            <span className="text-[10px] font-syne font-extrabold tracking-[0.25em] text-[#B8CDDC] uppercase">
              Professional Authority
            </span>
            <h2 className="font-syne font-bold text-[32px] sm:text-[48px] text-white tracking-tight leading-none mt-3">
              Verified Credentials
            </h2>
            <p className="font-sans text-[#A3A3A3] text-xs sm:text-sm leading-relaxed font-light mt-4 max-w-xl">
              My 3 years of continuous learning and adapting to Industry changes and general marketing knowledge.
            </p>
          </div>

          {/* Credentials Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {/* Cert 1 */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="group/cert bg-[#1E2225]/40 backdrop-blur-[12px] border border-white/[0.05] hover:border-[#B8CDDC]/30 rounded-[16px] overflow-hidden flex flex-col h-full shadow-lg hover:shadow-2xl hover:shadow-[#B8CDDC]/5 -translate-y-0 hover:-translate-y-1 transition-all duration-300"
            >
              {/* Image Container with Consistent Margins/Aspect */}
              <div className="p-4 pb-0">
                <div className="aspect-[4/3] w-full rounded-[12px] overflow-hidden border border-white/[0.03] bg-neutral-950/40 relative">
                  <img 
                    src={mssCert} 
                    alt="Marketing and Structure School Certification" 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover/cert:scale-[1.03] transition-transform duration-500 opacity-95 group-hover/cert:opacity-100"
                  />
                  {/* Subtle inner dark vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>

              {/* Text Content */}
              <div className="p-6 flex flex-col flex-grow justify-between">
                <div>
                  <span className="font-mono text-[9px] tracking-widest text-[#B8CDDC] uppercase block">
                    Issued by: Naija Brand Chick
                  </span>
                  <h3 className="font-syne font-bold text-[18px] sm:text-[20px] text-white tracking-tight leading-tight mt-2 mb-3">
                    Marketing and Structure School
                  </h3>
                  <p className="font-sans text-[#A3A3A3] text-[13px] leading-relaxed font-light">
                    Understanding the audience and their buyer profile, a deep lesson on how to conduct market research and craft offers that balance both audience expectations and the business's profit margin, and learning how to utilise the D&D Messaging formula to ensure buyers understand the marketing messages in 3 seconds.
                  </p>
                </div>

                {/* Bottom Verification Label */}
                <div className="mt-6 pt-4 border-t border-white/[0.03] flex items-center justify-between">
                  <span className="text-[9px] font-mono tracking-wider text-white/40 uppercase">
                    CREDENTIAL TYPE: CORE
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-[#B8CDDC]/10 border border-[#B8CDDC]/20 text-[9px] font-mono text-[#B8CDDC] tracking-wide">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#B8CDDC]" />
                    VERIFIED
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Cert 2 */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="group/cert bg-[#1E2225]/40 backdrop-blur-[12px] border border-white/[0.05] hover:border-[#B8CDDC]/30 rounded-[16px] overflow-hidden flex flex-col h-full shadow-lg hover:shadow-2xl hover:shadow-[#B8CDDC]/5 -translate-y-0 hover:-translate-y-1 transition-all duration-300"
            >
              {/* Image Container with Consistent Margins/Aspect */}
              <div className="p-4 pb-0">
                <div className="aspect-[4/3] w-full rounded-[12px] overflow-hidden border border-white/[0.03] bg-neutral-950/40 relative">
                  <img 
                    src={kimbarretCert} 
                    alt="Social Media Marketing Certificate" 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover/cert:scale-[1.03] transition-transform duration-500 opacity-95 group-hover/cert:opacity-100"
                  />
                  {/* Subtle inner dark vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>

              {/* Text Content */}
              <div className="p-6 flex flex-col flex-grow justify-between">
                <div>
                  <span className="font-mono text-[9px] tracking-widest text-[#B8CDDC] uppercase block">
                    Issued by: Kim Barrett
                  </span>
                  <h3 className="font-syne font-bold text-[18px] sm:text-[20px] text-white tracking-tight leading-tight mt-2 mb-3">
                    Social Media Marketing Certificate
                  </h3>
                  <p className="font-sans text-[#A3A3A3] text-[13px] leading-relaxed font-light">
                    A deep dive into understanding copies and creatives that turn an audience into buyers with the right budget, learning how to utilise the YSV high-converting ad formula to create copies and creatives that speak to pain, and the potential outcome of the buyer's persona.
                  </p>
                </div>

                {/* Bottom Verification Label */}
                <div className="mt-6 pt-4 border-t border-white/[0.03] flex items-center justify-between">
                  <span className="text-[9px] font-mono tracking-wider text-white/40 uppercase">
                    CREDENTIAL TYPE: SPECIALIST
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-[#B8CDDC]/10 border border-[#B8CDDC]/20 text-[9px] font-mono text-[#B8CDDC] tracking-wide">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#B8CDDC]" />
                    VERIFIED
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Cert 3 */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="group/cert bg-[#1E2225]/40 backdrop-blur-[12px] border border-white/[0.05] hover:border-[#B8CDDC]/30 rounded-[16px] overflow-hidden flex flex-col h-full shadow-lg hover:shadow-2xl hover:shadow-[#B8CDDC]/5 -translate-y-0 hover:-translate-y-1 transition-all duration-300"
            >
              {/* Image Container with Consistent Margins/Aspect */}
              <div className="p-4 pb-0">
                <div className="aspect-[4/3] w-full rounded-[12px] overflow-hidden border border-white/[0.03] bg-neutral-950/40 relative">
                  <img 
                    src={alephCert} 
                    alt="Digital Ads Expert Certificate" 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover/cert:scale-[1.03] transition-transform duration-500 opacity-95 group-hover/cert:opacity-100"
                  />
                  {/* Subtle inner dark vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>

              {/* Text Content */}
              <div className="p-6 flex flex-col flex-grow justify-between">
                <div>
                  <span className="font-mono text-[9px] tracking-widest text-[#B8CDDC] uppercase block">
                    Issued by: Aleph
                  </span>
                  <h3 className="font-syne font-bold text-[18px] sm:text-[20px] text-white tracking-tight leading-tight mt-2 mb-3">
                    Digital Ads Expert Certificate
                  </h3>
                  <p className="font-sans text-[#A3A3A3] text-[13px] leading-relaxed font-light">
                    Learning how to run ads in multiple social media platforms, including Meta, X(formerly Twitter), LinkedIn and Snapchat, with a deep understanding of using the SMART framework for better budget allocation, CPA and ROAS expectation, and generally making informed media buying decisions, when to use each platform, for what purposes, what product or service and which buyer persona it best fits.
                  </p>
                </div>

                {/* Bottom Verification Label */}
                <div className="mt-6 pt-4 border-t border-white/[0.03] flex items-center justify-between">
                  <span className="text-[9px] font-mono tracking-wider text-white/40 uppercase">
                    CREDENTIAL TYPE: ADVANCED
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-[#B8CDDC]/10 border border-[#B8CDDC]/20 text-[9px] font-mono text-[#B8CDDC] tracking-wide">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#B8CDDC]" />
                    VERIFIED
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4.5. PREMIUM EDITORIAL GLASSMORPHISM TESTIMONIALS */}
      <section className="relative z-10 w-full bg-[#0D0D0D] py-20 sm:py-28 border-t border-neutral-900/60 overflow-hidden" id="testimonials-section">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          {/* Header */}
          <div className="max-w-3xl mb-12 sm:mb-16">
            <span className="text-[10px] font-syne font-extrabold tracking-[0.25em] text-[#B8CDDC] uppercase">
              Proven Impact
            </span>
            <h2 className="font-syne font-bold text-[32px] sm:text-[48px] text-white tracking-tight leading-none mt-3">
              Client Testimonials
            </h2>
            <p className="font-sans text-[#A3A3A3] text-xs sm:text-sm leading-relaxed font-light mt-4 max-w-xl">
              Real results, genuine growth. Here is how some of my long-term partners describe the strategic performance funnel services they received.
            </p>
          </div>

          {/* Testimonials Multi-Column Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {/* Card 1: PGR */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="relative p-6 pt-24 bg-[rgba(30,34,37,0.4)] backdrop-blur-[16px] border border-[rgba(184,205,220,0.08)] rounded-[8px] flex flex-col justify-between min-h-[340px] hover:border-[rgba(184,205,220,0.15)] transition-all duration-300 shadow-xl group"
              id="testimonial-card-pgr"
            >
              {/* Top-Left Branding Badge Box */}
              <div className="absolute top-6 left-6 w-[40px] h-[40px] bg-neutral-950/60 border border-white/[0.08] rounded-[6px] flex items-center justify-center overflow-hidden p-1">
                <img 
                  src={pgrLogo} 
                  alt="PGR Logo" 
                  className="max-w-full max-h-full object-contain relative z-10"
                />
              </div>

              {/* Editorial Quote Indicator */}
              <div className="absolute top-6 right-6 text-white/5 font-serif text-5xl leading-none select-none pointer-events-none group-hover:text-white/10 transition-colors duration-300">
                “
              </div>

              {/* Quote Text */}
              <p className="font-sans text-[14px] text-[#B8CDDC] leading-relaxed font-light mb-8 relative z-10">
                "I’ve worked with Marvelous for over 3 months now and I can say ads my business ads has been converting. From drafting of detailed scripts to structuring and setting of the ads. He his also professional with his job. I will highly recommend Marvelous and will continually work with him for my business online presence."
              </p>

              {/* Author Attribution */}
              <div className="border-t border-white/[0.04] pt-4 mt-auto">
                <h4 className="font-syne font-bold uppercase text-[16px] text-[#FFFFFF] tracking-tight">
                  PGR
                </h4>
              </div>
            </motion.div>

            {/* Card 2: Apex Trading */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="relative p-6 pt-24 bg-[rgba(30,34,37,0.4)] backdrop-blur-[16px] border border-[rgba(184,205,220,0.08)] rounded-[8px] flex flex-col justify-between min-h-[340px] hover:border-[rgba(184,205,220,0.15)] transition-all duration-300 shadow-xl group"
              id="testimonial-card-apex"
            >
              {/* Top-Left Branding Badge Box */}
              <div className="absolute top-6 left-6 w-[40px] h-[40px] bg-neutral-950/60 border border-white/[0.08] rounded-[6px] flex items-center justify-center overflow-hidden p-1">
                <img 
                  src={apexLogo} 
                  alt="Apex Trading Logo" 
                  className="max-w-full max-h-full object-contain relative z-10"
                />
              </div>

              {/* Editorial Quote Indicator */}
              <div className="absolute top-6 right-6 text-white/5 font-serif text-5xl leading-none select-none pointer-events-none group-hover:text-white/10 transition-colors duration-300">
                “
              </div>

              {/* Quote Text */}
              <p className="font-sans text-[14px] text-[#B8CDDC] leading-relaxed font-light mb-8 relative z-10">
                "A Grand Slam Job. I remembered whilst struggling to sell my service online a friend referred me to Marvelous, I wasn’t sure if he could deliver because I had tried multiple vendors. With an Ad spend of less than N200k my clients list was tripled. I buying clients has increased by 39.8%"
              </p>

              {/* Author Attribution */}
              <div className="border-t border-white/[0.04] pt-4 mt-auto">
                <h4 className="font-syne font-bold uppercase text-[16px] text-[#FFFFFF] tracking-tight">
                  Apex Trading
                </h4>
              </div>
            </motion.div>

            {/* Card 3: Hustlithim */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative p-6 pt-24 bg-[rgba(30,34,37,0.4)] backdrop-blur-[16px] border border-[rgba(184,205,220,0.08)] rounded-[8px] flex flex-col justify-between min-h-[340px] hover:border-[rgba(184,205,220,0.15)] transition-all duration-300 shadow-xl group"
              id="testimonial-card-hustlithim"
            >
              {/* Top-Left Branding Badge Box */}
              <div className="absolute top-6 left-6 w-[40px] h-[40px] bg-neutral-950/60 border border-white/[0.08] rounded-[6px] flex items-center justify-center overflow-hidden p-1">
                <img 
                  src={hustlithimLogo} 
                  alt="Hustlithim Logo" 
                  className="max-w-full max-h-full object-contain relative z-10"
                />
              </div>

              {/* Editorial Quote Indicator */}
              <div className="absolute top-6 right-6 text-white/5 font-serif text-5xl leading-none select-none pointer-events-none group-hover:text-white/10 transition-colors duration-300">
                “
              </div>

              {/* Quote Text */}
              <p className="font-sans text-[14px] text-[#B8CDDC] leading-relaxed font-light mb-8 relative z-10">
                "All I can say is Good Job Marvelous, I didn't know I could build my community on a N50,000 budget, and at the same time get 5 sales, even when it wasn't what we were going for. Thank you."
              </p>

              {/* Author Attribution */}
              <div className="border-t border-white/[0.04] pt-4 mt-auto">
                <h4 className="font-syne font-bold uppercase text-[16px] text-[#FFFFFF] tracking-tight">
                  Hustlithim
                </h4>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Ad Creative Lookbook Section */}
      <AdCreativeLookbook />

      {/* 5. DUAL-PATH CONTACT ENGINE & TRUST BADGE MATTE */}
      <div id="contact" className="scroll-mt-[100px]" />
      <section className="relative z-10 w-full bg-[#0D0D0D] py-20 sm:py-28 border-t border-neutral-900/60" id="contact-section">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-16 sm:mb-24">
          
          {/* Column 1: WhatsApp Action Engine */}
          <div className="space-y-6 relative" id="whatsapp-action-container">
            {/* Ambient Glow 4: Contact bottom glow slightly below WhatsApp engine to anchor the bottom */}
            <div className="ambient-orange-hue left-0 -bottom-24 opacity-80 pointer-events-none z-0" id="ambient-glow-contact" />
            
            <h2 className="font-syne font-extrabold text-[32px] sm:text-[44px] md:text-[48px] text-white tracking-tight leading-[1.1] relative z-10">
              Let's Scale Your Brand.
            </h2>
            <p className="font-sans text-[#A3A3A3] text-sm sm:text-base leading-relaxed font-light max-w-md relative z-10">
              Skip the back-and-forth emails. Tap below to launch a direct message and discuss your campaign goals with me immediately.
            </p>
            <div className="pt-2 relative z-10">
              <a 
                href="https://wa.me/2347064516902" 
                target="_blank" 
                rel="noopener noreferrer"
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#B8CDDC] text-[#0D0D0D] hover:bg-white transition-all duration-300 font-syne font-extrabold uppercase tracking-widest text-[11px] sm:text-[12px] h-[52px] px-8 rounded-full shadow-lg"
              >
                <span>Contact me on WhatsApp</span>
                <ArrowRight className="hidden lg:block w-4 h-4 transition-transform group-hover:translate-x-1" />
                <ArrowDown className="block lg:hidden w-4 h-4 animate-bounce" />
              </a>
            </div>
          </div>

          {/* Column 2: Formal Inquiry / Direct Mail Link */}
          <div className="bg-[#2a2c2f]/35 backdrop-blur-xl rounded-[16px] p-6 sm:p-8 border border-white/15 space-y-6 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)]" id="formal-inquiry-box">
            <div className="flex items-center justify-between">
              <span className="font-syne font-extrabold uppercase tracking-[0.2em] text-[11px] text-[#B8CDDC]">
                Formal Inquiry
              </span>
              <Mail className="w-4 h-4 text-[#B8CDDC]" />
            </div>

            {formSubmitted ? (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-[#0D0D0D]/40 backdrop-blur-md border border-white/10 rounded-xl p-6 text-center space-y-2"
              >
                <p className="font-syne font-extrabold text-white text-sm">Inquiry received.</p>
                <p className="font-sans text-xs text-neutral-300">I'll get back to you shortly.</p>
                <button 
                  onClick={() => {
                    setFormSubmitted(false);
                    setFormName("");
                    setFormProjectType("");
                    setSelectedProjectType("Lead Gen");
                    setCustomProjectType("");
                  }}
                  className="mt-3 font-sans text-[10px] uppercase tracking-wider text-[#B8CDDC] underline hover:text-white"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <form 
                onSubmit={(e) => {
                  e.preventDefault();
                  const finalProjectType = selectedProjectType === "Other" ? customProjectType : selectedProjectType;
                  if (formName.trim() && finalProjectType.trim()) {
                    setFormProjectType(finalProjectType);
                    setFormSubmitted(true);
                    const firstLetter = finalProjectType.trim().charAt(0).toLowerCase();
                    const article = ["a", "e", "i", "o", "u"].includes(firstLetter) ? "an" : "a";
                    const prefilledMessage = `Hi Marvelous I am interested in your meta ads strategy and management service. It is ${article} ${finalProjectType} Project. What's your pricing like?`;
                    const encodedMessage = encodeURIComponent(prefilledMessage);
                    window.open(`https://wa.me/2347064516902?text=${encodedMessage}`, "_blank");
                  }
                }}
                className="space-y-4"
              >
                <div className="flex flex-col space-y-1.5">
                  <input 
                    type="text"
                    required
                    placeholder="Your Name"
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    className="w-full bg-[#0D0D0D]/50 border border-white/10 rounded-lg p-3 text-sm text-white placeholder-neutral-400 focus:outline-none focus:border-[#B8CDDC] transition-colors"
                  />
                </div>
                <div className="flex flex-col space-y-1.5">
                  <select 
                    value={selectedProjectType}
                    onChange={(e) => setSelectedProjectType(e.target.value)}
                    className="w-full bg-[#0D0D0D]/50 border border-white/10 rounded-lg p-3 text-sm text-white focus:outline-none focus:border-[#B8CDDC] transition-colors appearance-none cursor-pointer"
                    style={{
                      backgroundImage: `url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23B8CDDC' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e")`,
                      backgroundRepeat: "no-repeat",
                      backgroundPosition: "right 12px center",
                      backgroundSize: "16px"
                    }}
                  >
                    <option value="Lead Gen" className="bg-[#1E2225] text-white">Lead Gen</option>
                    <option value="E-commerce" className="bg-[#1E2225] text-white">E-commerce</option>
                    <option value="Scaling" className="bg-[#1E2225] text-white">Scaling</option>
                    <option value="Automation" className="bg-[#1E2225] text-white">Automation</option>
                    <option value="Other" className="bg-[#1E2225] text-white">Other</option>
                  </select>
                </div>

                {selectedProjectType === "Other" && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="flex flex-col space-y-1.5"
                  >
                    <input 
                      type="text"
                      required
                      placeholder="Specify your project type"
                      value={customProjectType}
                      onChange={(e) => setCustomProjectType(e.target.value)}
                      className="w-full bg-[#0D0D0D]/50 border border-white/10 rounded-lg p-3 text-sm text-white placeholder-neutral-400 focus:outline-none focus:border-[#B8CDDC] transition-colors"
                    />
                  </motion.div>
                )}

                <button 
                  type="submit"
                  className="w-full bg-[#B8CDDC] hover:bg-white text-[#0D0D0D] py-3 rounded-lg text-xs font-syne uppercase tracking-widest font-extrabold transition-colors duration-300 shadow-md"
                >
                  Submit Inquiry
                </button>
              </form>
            )}

            <div className="border-t border-white/[0.04] pt-5 text-center flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2">
              <span className="font-sans text-xs text-neutral-400">For Recruiters:</span>
              <a 
                href="mailto:ogomamarvelous@gmail.com" 
                className="font-syne text-[14px] sm:text-[15px] text-white font-bold tracking-tight hover:text-[#B8CDDC] transition-colors underline decoration-white/20 hover:decoration-[#B8CDDC]"
              >
                ogomamarvelous@gmail.com
              </a>
            </div>
          </div>

        </div>


      </section>

      {/* 6. APP FOOTER */}
      <footer className="relative z-10 w-full bg-[#070707] border-t border-neutral-900/60 pt-16 pb-12 overflow-hidden" id="app-footer">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          {/* Two-Column Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center pb-16">
            
            {/* Left Column: Let's Connect & Contacts */}
            <div className="space-y-6">
              <div>
                <h3 className="font-syne font-bold text-xs sm:text-sm tracking-[0.2em] text-[#B8CDDC] uppercase">
                  Let's Connect
                </h3>
                <p className="font-sans text-[#A3A3A3] text-xs sm:text-sm font-light mt-2 max-w-sm">
                  Open to remote opportunities and meaningful collaborations.
                </p>
              </div>

              {/* Monochrome Contact Stack */}
              <div className="flex flex-col gap-3">
                <a 
                  href="https://www.linkedin.com/in/ogoma-marvelous" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 text-neutral-400 hover:text-white transition-colors duration-300 w-fit"
                >
                  <Linkedin className="w-4 h-4 text-neutral-500 group-hover:text-white transition-colors duration-300" />
                  <span className="font-sans text-xs sm:text-sm font-light">LinkedIn</span>
                </a>

                <a 
                  href="https://www.instagram.com/marvelthefunnelbuilder?igsh=a2RtM2RjeXB0Y2kx" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 text-neutral-400 hover:text-white transition-colors duration-300 w-fit"
                >
                  <Instagram className="w-4 h-4 text-neutral-500 group-hover:text-white transition-colors duration-300" />
                  <span className="font-sans text-xs sm:text-sm font-light">Instagram</span>
                </a>

                <a 
                  href="https://www.tiktok.com/@marvelthefunnelbuilder?_r=1&_t=ZS-981vDpbkb0j" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 text-neutral-400 hover:text-white transition-colors duration-300 w-fit"
                >
                  <svg 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    className="w-4 h-4 text-neutral-500 group-hover:text-white transition-colors duration-300"
                  >
                    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
                  </svg>
                  <span className="font-sans text-xs sm:text-sm font-light">TikTok</span>
                </a>

                <a 
                  href="https://www.facebook.com/share/1bMo5EY9aW/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 text-neutral-400 hover:text-white transition-colors duration-300 w-fit"
                >
                  <Facebook className="w-4 h-4 text-neutral-500 group-hover:text-white transition-colors duration-300" />
                  <span className="font-sans text-xs sm:text-sm font-light">Facebook</span>
                </a>

                <a 
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=ogomamarvelous@gmail.com" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 text-neutral-400 hover:text-white transition-colors duration-300 w-fit"
                >
                  <Mail className="w-4 h-4 text-neutral-500 group-hover:text-white transition-colors duration-300" />
                  <span className="font-sans text-xs sm:text-sm font-light">Gmail</span>
                </a>
              </div>
            </div>

            {/* Right Column: Signature Block */}
            <div className="relative h-[200px] overflow-hidden flex items-center justify-center md:justify-end select-none pointer-events-none">
              {/* Oversized cropped name */}
              <div className="absolute right-0 bottom-[-40px] text-[80px] sm:text-[110px] md:text-[140px] font-syne font-extrabold text-[#B8CDDC] opacity-[0.08] tracking-tighter uppercase whitespace-nowrap leading-none select-none">
                OME
              </div>
            </div>

          </div>

          {/* Footer Bottom with Thin Divider */}
          <div className="border-t border-white/[0.04] pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-[10px] sm:text-xs font-light tracking-[0.2em] text-neutral-500 uppercase">
              © 2026 Ogoma Marvelous E.
            </span>
          </div>
        </div>
      </footer>

    </div>
  );
}
