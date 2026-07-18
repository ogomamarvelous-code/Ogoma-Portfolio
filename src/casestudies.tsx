import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { motion, AnimatePresence } from "motion/react";
import { 
  TrendingUp, 
  Target, 
  ArrowLeft, 
  X, 
  Maximize2, 
  CheckCircle2, 
  Briefcase, 
  Activity, 
  ChevronRight, 
  ChevronLeft,
  Sparkles,
  Layers,
  LineChart,
  Eye,
  FileCheck,
  Linkedin,
  Instagram,
  Facebook,
  Mail,
  ArrowRight,
  ArrowDown
} from "lucide-react";
import "./index.css";
import pgrMetaAdScreenshot from "./assets/images/pgr_meta_ad_screenshot.png";
import leadwayMetaAdScreenshot from "./assets/images/leadway_property_meta_ad_screenshot.jpg";
import hustlithimMetaAdScreenshot from "./assets/images/hustlithim_meta_ad_screenshot.png";
import apexMetaAdScreenshot from "./assets/images/apex_trading_meta_ad_screenshot.png";
import pgr2Image from "./assets/images/pgr_2.jpg";
import pgrTestimonialImage from "./assets/images/pgr_testimonial.jpg";
import leadwayCaseImage from "./assets/images/leadway_case.jpg";
import leadwayCreativeProofImage from "./assets/images/leadway_creative_proof.jpg";
import leadwayTestimonialImage from "./assets/images/leadway_testimonial.jpg";
import hustlithimCaseImage from "./assets/images/hustlithim_case.jpg";
import hustlithimCreativeProofImage from "./assets/images/hustlithim_creative_proof.jpg";
import hustlithimTestimonialImage from "./assets/images/hustlithim_testimonial.jpg";
import apexCreativeProofImage from "./assets/images/apex_creative_proof.png";
import apexTestimonialImage from "./assets/images/apex_trading_testimonial.jpg";
import apexCaseImage from "./assets/images/apex_case.jpg";

// Interface definitions
interface Metric {
  value: string;
  label: string;
}

interface CaseStudy {
  id: string;
  client: string;
  industry: string;
  goal: string;
  strategy: string;
  metrics: Metric[];
  evidence: {
    analytics: {
      title: string;
      description: string;
      svgMarkup: string;
      srcPath: string;
      image?: string;
    };
    creative: {
      title: string;
      description: string;
      svgMarkup: string;
      srcPath: string;
      image?: string;
    };
    proof: {
      title: string;
      description: string;
      svgMarkup: string;
      srcPath: string;
      image?: string;
    };
  };
}

// Custom Technical SVG Mockups representing high-end analytics and dashboards
const pgrAnalyticsSvg = `
<svg viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full bg-[#14171A]">
  <!-- Grid background -->
  <defs>
    <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
      <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(184, 205, 220, 0.03)" stroke-width="1"/>
    </pattern>
    <linearGradient id="blueGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#B8CDDC" stop-opacity="0.3"/>
      <stop offset="100%" stop-color="#B8CDDC" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#grid)"/>
  
  <!-- Content -->
  <text x="20" y="40" fill="#B8CDDC" font-family="monospace" font-size="10" letter-spacing="1">PGR FULL-FUNNEL PERFORMANCE (30D)</text>
  <line x1="20" y1="50" x2="380" y2="50" stroke="rgba(184, 205, 220, 0.1)" stroke-width="1"/>
  
  <!-- Y-axis values -->
  <text x="20" y="90" fill="rgba(184, 205, 220, 0.4)" font-family="sans-serif" font-size="8">250k IMP</text>
  <text x="20" y="160" fill="rgba(184, 205, 220, 0.4)" font-family="sans-serif" font-size="8">125k IMP</text>
  <text x="20" y="230" fill="rgba(184, 205, 220, 0.4)" font-family="sans-serif" font-size="8">0 IMP</text>
  
  <line x1="60" y1="90" x2="380" y2="90" stroke="rgba(184, 205, 220, 0.05)" stroke-dasharray="3,3"/>
  <line x1="60" y1="160" x2="380" y2="160" stroke="rgba(184, 205, 220, 0.05)" stroke-dasharray="3,3"/>
  <line x1="60" y1="230" x2="380" y2="230" stroke="rgba(184, 205, 220, 0.1)"/>
  
  <!-- Graph line & gradient fill -->
  <path d="M 60 210 Q 120 180 180 130 T 300 80 T 380 75" fill="none" stroke="#B8CDDC" stroke-width="3" stroke-linecap="round"/>
  <path d="M 60 210 Q 120 180 180 130 T 300 80 T 380 75 L 380 230 L 60 230 Z" fill="url(#blueGrad)"/>

  <!-- Secondary bar values for conversions -->
  <rect x="90" y="180" width="10" height="50" fill="#F97316" fill-opacity="0.2" rx="2"/>
  <rect x="150" y="150" width="10" height="80" fill="#F97316" fill-opacity="0.2" rx="2"/>
  <rect x="210" y="110" width="10" height="120" fill="#F97316" fill-opacity="0.4" rx="2"/>
  <rect x="270" y="90" width="10" height="140" fill="#F97316" fill-opacity="0.6" rx="2"/>
  <rect x="330" y="80" width="10" height="150" fill="#F97316" rx="2"/>
  
  <circle cx="300" cy="80" r="5" fill="#B8CDDC"/>
  <circle cx="300" cy="80" r="10" stroke="#B8CDDC" stroke-opacity="0.3" stroke-width="2"/>
  
  <!-- Summary Box -->
  <rect x="20" y="270" width="360" height="110" fill="rgba(30, 34, 37, 0.6)" stroke="rgba(184, 205, 220, 0.1)" rx="6"/>
  <text x="40" y="295" fill="#B8CDDC" font-family="sans-serif" font-weight="bold" font-size="11">RETARGETING MULTIPLIER: 5.2x ROAS</text>
  <text x="40" y="315" fill="#A3A3A3" font-family="sans-serif" font-size="10">Prospecting CTR sustained at 2.41% over standard benchmark.</text>
  <text x="40" y="330" fill="#A3A3A3" font-family="sans-serif" font-size="10">Targeting diaspora networks generated consistent low-friction sales.</text>
  <text x="40" y="355" fill="rgba(184, 205, 220, 0.5)" font-family="monospace" font-size="9">METADATA_ENGINE: STABLE // SCALE_LIMIT: UNRESTRICTED</text>
</svg>
`;

const pgrCreativeSvg = `
<svg viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full bg-[#14171A]">
  <!-- Phone/Ad Canvas frame -->
  <rect x="50" y="30" width="300" height="340" rx="20" fill="#1E2225" stroke="rgba(184, 205, 220, 0.15)" stroke-width="2"/>
  <circle cx="200" cy="45" r="4" fill="#0D0D0D"/>
  
  <!-- Sponsor profile -->
  <circle cx="80" cy="75" r="14" fill="rgba(184, 205, 220, 0.2)"/>
  <rect x="105" y="68" width="100" height="6" rx="3" fill="#B8CDDC"/>
  <rect x="105" y="78" width="50" height="4" rx="2" fill="rgba(184, 205, 220, 0.5)"/>
  
  <!-- Creative Graphic Panel -->
  <rect x="70" y="105" width="260" height="170" rx="8" fill="#14171A" stroke="rgba(184, 205, 220, 0.05)"/>
  
  <!-- Graphic Elements inside -->
  <circle cx="260" cy="155" r="40" fill="rgba(249, 115, 22, 0.1)"/>
  <path d="M 230 180 L 260 140 L 290 170" stroke="#F97316" stroke-width="2" stroke-linecap="round"/>
  
  <text x="90" y="145" fill="#B8CDDC" font-family="sans-serif" font-weight="extrabold" font-size="13">GROUP TRAVEL</text>
  <text x="90" y="165" fill="white" font-family="sans-serif" font-weight="extrabold" font-size="11">&amp; VISA PROOF</text>
  <rect x="90" y="180" width="80" height="16" rx="2" fill="#F97316"/>
  <text x="100" y="191" fill="white" font-family="monospace" font-size="8" font-weight="bold">CONFIRMED (50)</text>
  
  <!-- Ad description copy lines -->
  <rect x="70" y="290" width="260" height="6" rx="3" fill="rgba(255, 255, 255, 0.2)"/>
  <rect x="70" y="302" width="200" height="6" rx="3" fill="rgba(255, 255, 255, 0.1)"/>
  
  <!-- Call To Action -->
  <rect x="70" y="325" width="260" height="28" rx="4" fill="#B8CDDC"/>
  <text x="160" y="342" fill="#0D0D0D" font-family="sans-serif" font-weight="bold" font-size="10" letter-spacing="1">BOOK VISA PREP</text>
</svg>
`;

const pgrProofSvg = `
<svg viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full bg-[#14171A]">
  <!-- Verified stamp -->
  <circle cx="200" cy="110" r="45" fill="rgba(184, 205, 220, 0.05)" stroke="#B8CDDC" stroke-width="2" stroke-dasharray="4,4"/>
  <path d="M 180 110 L 195 125 L 225 95" stroke="#B8CDDC" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="140" y="180" fill="white" font-family="sans-serif" font-weight="bold" font-size="14">VERIFIED TRANSFERS</text>
  <text x="120" y="200" fill="#B8CDDC" font-family="monospace" font-size="11">CONFIRMED: 50 PASSPORTS STAMPED</text>
  
  <!-- Transaction Grid / Visual Proof details -->
  <rect x="40" y="230" width="320" height="130" fill="#1E2225" stroke="rgba(184, 205, 220, 0.1)" rx="8"/>
  <line x1="40" y1="270" x2="360" y2="270" stroke="rgba(184, 205, 220, 0.08)"/>
  <line x1="40" y1="310" x2="360" y2="310" stroke="rgba(184, 205, 220, 0.08)"/>
  
  <text x="60" y="255" fill="rgba(255, 255, 255, 0.6)" font-family="monospace" font-size="9">CLIENT ID</text>
  <text x="160" y="255" fill="rgba(255, 255, 255, 0.6)" font-family="monospace" font-size="9">SERVICE VALUE</text>
  <text x="280" y="255" fill="rgba(255, 255, 255, 0.6)" font-family="monospace" font-size="9">STATUS</text>
  
  <text x="60" y="292" fill="white" font-family="monospace" font-size="10">PGR-8902</text>
  <text x="160" y="292" fill="#B8CDDC" font-family="monospace" font-weight="bold" font-size="10">₦450,000</text>
  <text x="280" y="292" fill="#10B981" font-family="monospace" font-size="10">DELIVERED</text>
  
  <text x="60" y="332" fill="white" font-family="monospace" font-size="10">PGR-4411</text>
  <text x="160" y="332" fill="#B8CDDC" font-family="monospace" font-weight="bold" font-size="10">₦1,250,000</text>
  <text x="280" y="332" fill="#10B981" font-family="monospace" font-size="10">DELIVERED</text>
</svg>
`;

const leadwayAnalyticsSvg = `
<svg viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full bg-[#14171A]">
  <defs>
    <pattern id="grid_lw" width="20" height="20" patternUnits="userSpaceOnUse">
      <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(184, 205, 220, 0.03)" stroke-width="1"/>
    </pattern>
  </defs>
  <rect width="100%" height="100%" fill="url(#grid_lw)"/>
  
  <text x="20" y="40" fill="#B8CDDC" font-family="monospace" font-size="10" letter-spacing="1">LEADWAY CBO DIASPORA FUNNEL</text>
  <line x1="20" y1="50" x2="380" y2="50" stroke="rgba(184, 205, 220, 0.1)"/>
  
  <!-- Diaspora Targets -->
  <rect x="30" y="70" width="100" height="40" fill="rgba(184, 205, 220, 0.05)" stroke="rgba(184, 205, 220, 0.2)" rx="4"/>
  <text x="40" y="88" fill="white" font-family="sans-serif" font-weight="bold" font-size="9">UK DIASPORA</text>
  <text x="40" y="100" fill="#B8CDDC" font-family="monospace" font-size="8">Reach: 6,430</text>
  
  <rect x="150" y="70" width="100" height="40" fill="rgba(184, 205, 220, 0.05)" stroke="rgba(184, 205, 220, 0.2)" rx="4"/>
  <text x="160" y="88" fill="white" font-family="sans-serif" font-weight="bold" font-size="9">CANADA NETWORK</text>
  <text x="160" y="100" fill="#B8CDDC" font-family="monospace" font-size="8">Reach: 5,928</text>
  
  <rect x="270" y="70" width="100" height="40" fill="rgba(184, 205, 220, 0.05)" stroke="rgba(184, 205, 220, 0.2)" rx="4"/>
  <text x="280" y="88" fill="white" font-family="sans-serif" font-weight="bold" font-size="9">LOCAL RETARGETING</text>
  <text x="280" y="100" fill="#B8CDDC" font-family="monospace" font-size="8">High-intent Web visitors</text>
  
  <!-- Connector arrows -->
  <path d="M 80 110 L 80 140 L 180 140 L 180 160" stroke="#B8CDDC" stroke-opacity="0.3" stroke-width="1.5" fill="none"/>
  <path d="M 200 110 L 200 160" stroke="#B8CDDC" stroke-opacity="0.3" stroke-width="1.5" fill="none"/>
  <path d="M 320 110 L 320 140 L 220 140 L 220 160" stroke="#B8CDDC" stroke-opacity="0.3" stroke-width="1.5" fill="none"/>
  
  <!-- Sheets Pipeline Indicator -->
  <rect x="100" y="170" width="200" height="50" rx="6" fill="#1E2225" stroke="#F97316" stroke-width="1.5"/>
  <text x="120" y="190" fill="white" font-family="sans-serif" font-weight="bold" font-size="10">SHEETS FILTRATION ENGINE</text>
  <text x="120" y="205" fill="#F97316" font-family="monospace" font-size="8">Filters duplicate spam // 50 Qualified Leads</text>
  
  <!-- Core Conversion Stat -->
  <circle cx="200" cy="300" r="45" fill="rgba(249, 115, 22, 0.1)" stroke="#F97316" stroke-width="2"/>
  <text x="175" y="300" fill="white" font-family="sans-serif" font-weight="extrabold" font-size="16">₦2,379</text>
  <text x="172" y="315" fill="#B8CDDC" font-family="monospace" font-size="8">AVG COST PER LEAD</text>
</svg>
`;

const leadwayCreativeSvg = `
<svg viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full bg-[#14171A]">
  <!-- Real estate render/interior layout representation -->
  <rect x="20" y="20" width="360" height="260" rx="10" fill="#1E2225" stroke="rgba(184, 205, 220, 0.08)" stroke-width="2"/>
  
  <!-- Architectural grid overlay -->
  <line x1="200" y1="20" x2="200" y2="280" stroke="rgba(184, 205, 220, 0.1)"/>
  <line x1="20" y1="150" x2="380" y2="150" stroke="rgba(184, 205, 220, 0.1)"/>
  
  <!-- Visual floor plan style curves -->
  <path d="M 40 240 Q 120 180 200 240" stroke="#B8CDDC" stroke-opacity="0.4" stroke-width="1.5" stroke-dasharray="5,5" fill="none"/>
  <circle cx="200" cy="150" r="30" stroke="#F97316" stroke-opacity="0.3" stroke-width="1.5" fill="none"/>
  
  <text x="40" y="50" fill="white" font-family="sans-serif" font-weight="bold" font-size="14" letter-spacing="1">LUXURY DIASPORA PROPERTY</text>
  <text x="40" y="70" fill="#B8CDDC" font-family="sans-serif" font-size="10">Direct-to-Developer Acquisition Layout</text>
  
  <!-- Text Card overlay -->
  <rect x="40" y="180" width="140" height="80" rx="4" fill="rgba(13, 13, 13, 0.9)" stroke="rgba(184, 205, 220, 0.15)"/>
  <text x="50" y="202" fill="#B8CDDC" font-family="monospace" font-size="8">INVESTMENT SPEC:</text>
  <text x="50" y="220" fill="white" font-family="sans-serif" font-weight="bold" font-size="11">HIGH-NET ROI</text>
  <text x="50" y="235" fill="rgba(255, 255, 255, 0.5)" font-family="sans-serif" font-size="8">Nigeria &amp; UK Pipeline</text>
  
  <rect x="220" y="180" width="140" height="80" rx="4" fill="rgba(13, 13, 13, 0.9)" stroke="rgba(184, 205, 220, 0.15)"/>
  <text x="230" y="202" fill="#B8CDDC" font-family="monospace" font-size="8">CREATIVE STRATEGY:</text>
  <text x="230" y="220" fill="#F97316" font-family="sans-serif" font-weight="bold" font-size="11">CBO TARGETING</text>
  <text x="230" y="235" fill="rgba(255, 255, 255, 0.5)" font-family="sans-serif" font-size="8">12.3k Targeted reach</text>
  
  <rect x="20" y="300" width="360" height="70" fill="rgba(30, 34, 37, 0.6)" stroke="rgba(184, 205, 220, 0.1)" rx="6"/>
  <text x="40" y="325" fill="white" font-family="sans-serif" font-weight="bold" font-size="11">PERFORMANCE ENGAGEMENT CAMPAIGN</text>
  <text x="40" y="342" fill="#A3A3A3" font-family="sans-serif" font-size="9">Dynamic carousel ads presenting interior renders coupled with virtual layout tour links.</text>
</svg>
`;

const leadwayProofSvg = `
<svg viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full bg-[#14171A]">
  <!-- verified tag -->
  <rect x="40" y="40" width="320" height="120" rx="8" fill="#1E2225" stroke="rgba(184, 205, 220, 0.1)"/>
  <circle cx="80" cy="85" r="18" fill="rgba(249, 115, 22, 0.1)"/>
  <path d="M 75 85 L 80 90 L 90 80" stroke="#F97316" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  
  <text x="110" y="80" fill="white" font-family="sans-serif" font-weight="bold" font-size="11">6 CLIENT CONVERSIONS ACTIVE</text>
  <text x="110" y="95" fill="#B8CDDC" font-family="monospace" font-size="9">HIGH-INTENT PIPELINE MATCH</text>
  <text x="110" y="110" fill="rgba(255, 255, 255, 0.5)" font-family="sans-serif" font-size="9">Contracts signed for developer units.</text>
  
  <!-- Verified Google Sheets Lead Capture list -->
  <rect x="40" y="180" width="320" height="180" rx="8" fill="#14171A" stroke="rgba(184, 205, 220, 0.08)"/>
  <text x="60" y="210" fill="#B8CDDC" font-family="monospace" font-size="9">VERIFIED GOOGLE SHEETS PIPELINE</text>
  <line x1="60" y1="220" x2="340" y2="220" stroke="rgba(184, 205, 220, 0.1)"/>
  
  <!-- Row 1 -->
  <text x="60" y="245" fill="white" font-family="sans-serif" font-weight="bold" font-size="9">O. Marvelous (UK)</text>
  <text x="180" y="245" fill="rgba(255, 255, 255, 0.5)" font-family="sans-serif" font-size="9">Interior design lead</text>
  <text x="270" y="245" fill="#10B981" font-family="monospace" font-size="8">VERIFIED (CBO)</text>
  
  <!-- Row 2 -->
  <text x="60" y="275" fill="white" font-family="sans-serif" font-weight="bold" font-size="9">K. Williams (CA)</text>
  <text x="180" y="275" fill="rgba(255, 255, 255, 0.5)" font-family="sans-serif" font-size="9">Property developer lead</text>
  <text x="270" y="275" fill="#10B981" font-family="monospace" font-size="8">VERIFIED (CBO)</text>

  <!-- Row 3 -->
  <text x="60" y="305" fill="white" font-family="sans-serif" font-weight="bold" font-size="9">D. Thompson (UK)</text>
  <text x="180" y="305" fill="rgba(255, 255, 255, 0.5)" font-family="sans-serif" font-size="9">Investment target unit</text>
  <text x="270" y="305" fill="#10B981" font-family="monospace" font-size="8">VERIFIED (CBO)</text>
</svg>
`;

const hustlithimAnalyticsSvg = `
<svg viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full bg-[#14171A]">
  <defs>
    <pattern id="grid_ht" width="20" height="20" patternUnits="userSpaceOnUse">
      <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(184, 205, 220, 0.03)" stroke-width="1"/>
    </pattern>
    <linearGradient id="htGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#F97316" stop-opacity="0.3"/>
      <stop offset="100%" stop-color="#F97316" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#grid_ht)"/>
  
  <text x="20" y="40" fill="#B8CDDC" font-family="monospace" font-size="10" letter-spacing="1">HUSTLITHIM FUNNEL DEPLOYMENT</text>
  <line x1="20" y1="50" x2="380" y2="50" stroke="rgba(184, 205, 220, 0.1)"/>
  
  <!-- TOFU MOFU BOFU Stages -->
  <path d="M 60 80 L 340 80 L 280 220 L 120 220 Z" fill="url(#htGrad)" stroke="#F97316" stroke-width="1.5"/>
  <line x1="90" y1="130" x2="310" y2="130" stroke="rgba(249, 115, 22, 0.4)"/>
  <line x1="105" y1="170" x2="295" y2="170" stroke="rgba(249, 115, 22, 0.4)"/>
  
  <text x="140" y="110" fill="white" font-family="sans-serif" font-weight="bold" font-size="10">TOFU: Profile Views (36.4k)</text>
  <text x="135" y="150" fill="white" font-family="sans-serif" font-weight="bold" font-size="10">MOFU: Community (150+)</text>
  <text x="150" y="195" fill="white" font-family="sans-serif" font-weight="bold" font-size="10">BOFU: Conversions (15)</text>
  
  <!-- Analytics Grid Footer -->
  <rect x="20" y="250" width="360" height="130" fill="rgba(30, 34, 37, 0.6)" stroke="rgba(184, 205, 220, 0.1)" rx="8"/>
  <text x="40" y="275" fill="#B8CDDC" font-family="monospace" font-size="10">FINANCIAL LOGS:</text>
  <text x="40" y="295" fill="white" font-family="sans-serif" font-weight="bold" font-size="12">Ad Spend: ₦139,505 // Conversions: 15 Core Units</text>
  <text x="40" y="315" fill="#A3A3A3" font-family="sans-serif" font-size="10">Low-ticket entry points proved stable for down-funnel scaling.</text>
  <text x="40" y="330" fill="#A3A3A3" font-family="sans-serif" font-size="10">Average cost per acquisition kept strictly within margins.</text>
</svg>
`;

const hustlithimCreativeSvg = `
<svg viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full bg-[#14171A]">
  <!-- Instagram feed mockup -->
  <rect x="40" y="40" width="320" height="320" rx="10" fill="#1E2225" stroke="rgba(184, 205, 220, 0.1)" stroke-width="2"/>
  
  <!-- Content inside creative -->
  <rect x="60" y="60" width="280" height="150" rx="6" fill="#14171A" stroke="rgba(184, 205, 220, 0.05)"/>
  
  <text x="80" y="100" fill="#F97316" font-family="sans-serif" font-weight="black" font-size="14">YOUTUBE AUTOMATION</text>
  <text x="80" y="125" fill="white" font-family="sans-serif" font-weight="black" font-size="20">STARTER PACK</text>
  <text x="80" y="150" fill="#B8CDDC" font-family="sans-serif" font-weight="bold" font-size="11">Masterclass &amp; Templates Ready</text>
  
  <!-- Callout sticker -->
  <circle cx="280" cy="140" r="30" fill="#F97316"/>
  <text x="262" y="140" fill="white" font-family="sans-serif" font-weight="extrabold" font-size="10">₦50K</text>
  <text x="265" y="152" fill="white" font-family="monospace" font-size="7">ONLY</text>
  
  <text x="60" y="240" fill="white" font-family="sans-serif" font-weight="bold" font-size="11">HUSTLITHIM BRAND EXPANSION</text>
  <text x="60" y="260" fill="#A3A3A3" font-family="sans-serif" font-size="9">Dynamic carousel ads engineered specifically to drive page traffic</text>
  <text x="60" y="275" fill="#A3A3A3" font-family="sans-serif" font-size="9">and low-ticket course sales with immediate retargeting hooks.</text>
  
  <!-- Interaction indicator -->
  <rect x="60" y="305" width="280" height="30" rx="4" fill="#B8CDDC"/>
  <text x="145" y="324" fill="#0D0D0D" font-family="sans-serif" font-weight="extrabold" font-size="10" letter-spacing="1">ACCESS STARTER PACK</text>
</svg>
`;

const hustlithimProofSvg = `
<svg viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full bg-[#14171A]">
  <!-- Community growth and transaction proof -->
  <text x="40" y="45" fill="#B8CDDC" font-family="monospace" font-size="10" letter-spacing="1">COMMUNITY GROWTH PORTRAIT</text>
  <line x1="40" y1="55" x2="360" y2="55" stroke="rgba(184, 205, 220, 0.1)"/>
  
  <!-- Progress stats -->
  <rect x="40" y="70" width="150" height="70" rx="6" fill="#1E2225" stroke="rgba(184, 205, 220, 0.08)"/>
  <text x="55" y="95" fill="white" font-family="sans-serif" font-weight="bold" font-size="11">STUDENT REACH</text>
  <text x="55" y="122" fill="#F97316" font-family="sans-serif" font-weight="black" font-size="20">150+ buyers</text>
  
  <rect x="210" y="70" width="150" height="70" rx="6" fill="#1E2225" stroke="rgba(184, 205, 220, 0.08)"/>
  <text x="225" y="95" fill="white" font-family="sans-serif" font-weight="bold" font-size="11">TOTAL CORE SALES</text>
  <text x="225" y="122" fill="#B8CDDC" font-family="sans-serif" font-weight="black" font-size="20">15 units</text>
  
  <!-- Transaction verification ledger -->
  <rect x="40" y="160" width="320" height="200" rx="8" fill="#14171A" stroke="rgba(184, 205, 220, 0.08)"/>
  <text x="60" y="190" fill="#B8CDDC" font-family="monospace" font-size="9">VERIFIED TRANSACTION RECEIPTS</text>
  <line x1="60" y1="200" x2="340" y2="200" stroke="rgba(184, 205, 220, 0.08)"/>
  
  <!-- Tx Row 1 -->
  <text x="60" y="225" fill="white" font-family="monospace" font-size="10">TX-77902A</text>
  <text x="180" y="225" fill="#B8CDDC" font-family="monospace" font-weight="bold" font-size="10">₦50,000</text>
  <text x="270" y="225" fill="#10B981" font-family="monospace" font-size="9">SUCCESS</text>
  
  <!-- Tx Row 2 -->
  <text x="60" y="260" fill="monospace" font-family="monospace" font-size="10">TX-77908B</text>
  <text x="180" y="260" fill="#B8CDDC" font-family="monospace" font-weight="bold" font-size="10">₦50,000</text>
  <text x="270" y="260" fill="#10B981" font-family="monospace" font-size="9">SUCCESS</text>
  
  <!-- Tx Row 3 -->
  <text x="60" y="295" fill="monospace" font-family="monospace" font-size="10">TX-78112C</text>
  <text x="180" y="295" fill="#B8CDDC" font-family="monospace" font-weight="bold" font-size="10">₦50,000</text>
  <text x="270" y="295" fill="#10B981" font-family="monospace" font-size="9">SUCCESS</text>

  <!-- Tx Row 4 -->
  <text x="60" y="330" fill="monospace" font-family="monospace" font-size="10">TX-78241D</text>
  <text x="180" y="330" fill="#B8CDDC" font-family="monospace" font-weight="bold" font-size="10">₦50,000</text>
  <text x="270" y="330" fill="#10B981" font-family="monospace" font-size="9">SUCCESS</text>
</svg>
`;

const apexAnalyticsSvg = `
<svg viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full bg-[#14171A]">
  <defs>
    <pattern id="grid_ap" width="20" height="20" patternUnits="userSpaceOnUse">
      <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(184, 205, 220, 0.03)" stroke-width="1"/>
    </pattern>
    <linearGradient id="apGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#B8CDDC" stop-opacity="0.3"/>
      <stop offset="100%" stop-color="#B8CDDC" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#grid_ap)"/>
  
  <text x="20" y="40" fill="#B8CDDC" font-family="monospace" font-size="10" letter-spacing="1">APEX TRADING PERFORMANCE</text>
  <line x1="20" y1="50" x2="380" y2="50" stroke="rgba(184, 205, 220, 0.1)"/>
  
  <!-- Stats row inside chart -->
  <g transform="translate(30, 70)">
    <rect x="0" y="0" width="100" height="50" rx="4" fill="rgba(184, 205, 220, 0.05)" stroke="rgba(184, 205, 220, 0.1)"/>
    <text x="10" y="20" fill="rgba(255, 255, 255, 0.5)" font-family="sans-serif" font-size="8">CTR BENCHMARK</text>
    <text x="10" y="42" fill="#B8CDDC" font-family="sans-serif" font-weight="black" font-size="14">2.63%</text>
    
    <rect x="120" y="0" width="100" height="50" rx="4" fill="rgba(184, 205, 220, 0.05)" stroke="rgba(184, 205, 220, 0.1)"/>
    <text x="10" y="20" fill="rgba(255, 255, 255, 0.5)" font-family="sans-serif" font-size="8">LINK CLICKS</text>
    <text x="10" y="42" fill="white" font-family="sans-serif" font-weight="black" font-size="14">235</text>
    
    <rect x="240" y="0" width="100" height="50" rx="4" fill="rgba(184, 205, 220, 0.05)" stroke="rgba(184, 205, 220, 0.1)"/>
    <text x="10" y="20" fill="rgba(255, 255, 255, 0.5)" font-family="sans-serif" font-size="8">COST PER CLK</text>
    <text x="10" y="42" fill="#F97316" font-family="sans-serif" font-weight="black" font-size="14">~₦15</text>
  </g>
  
  <!-- Dynamic line chart showing click velocity -->
  <path d="M 40 280 Q 120 220 200 240 T 320 180 T 360 140" fill="none" stroke="#B8CDDC" stroke-width="3" stroke-linecap="round"/>
  <path d="M 40 280 Q 120 220 200 240 T 320 180 T 360 140 L 360 300 L 40 300 Z" fill="url(#apGrad)"/>
  <line x1="40" y1="300" x2="360" y2="300" stroke="rgba(184, 205, 220, 0.2)"/>
  
  <circle cx="320" cy="180" r="5" fill="#F97316"/>
  <circle cx="320" cy="180" r="10" stroke="#F97316" stroke-opacity="0.3" stroke-width="2"/>
  
  <text x="40" y="330" fill="white" font-family="sans-serif" font-weight="bold" font-size="11">FIRST-WEEK ACQUISITION SPRINT</text>
  <text x="40" y="348" fill="#A3A3A3" font-family="sans-serif" font-size="9">Immediate 2.63% CTR stabilized algorithm allowing fast budget scaling.</text>
</svg>
`;

const apexCreativeSvg = `
<svg viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full bg-[#14171A]">
  <!-- Technical trading terminal ad asset mockup -->
  <rect x="20" y="20" width="360" height="260" rx="8" fill="#1E2225" stroke="rgba(184, 205, 220, 0.15)" stroke-width="2"/>
  
  <!-- Candlesticks drawing -->
  <rect x="80" y="60" width="12" height="100" fill="#10B981" rx="1"/>
  <line x1="86" y1="40" x2="86" y2="180" stroke="#10B981" stroke-width="2"/>
  
  <rect x="140" y="100" width="12" height="80" fill="#EF4444" rx="1"/>
  <line x1="146" y1="70" x2="146" y2="210" stroke="#EF4444" stroke-width="2"/>
  
  <rect x="200" y="50" width="12" height="120" fill="#10B981" rx="1"/>
  <line x1="206" y1="30" x2="206" y2="200" stroke="#10B981" stroke-width="2"/>
  
  <rect x="260" y="130" width="12" height="60" fill="#EF4444" rx="1"/>
  <line x1="266" y1="100" x2="266" y2="220" stroke="#EF4444" stroke-width="2"/>
  
  <!-- Glowing Overlay header -->
  <rect x="40" y="210" width="320" height="50" rx="4" fill="rgba(13, 13, 13, 0.85)" stroke="rgba(184, 205, 220, 0.2)"/>
  <text x="60" y="232" fill="white" font-family="sans-serif" font-weight="black" font-size="11">APEX TRADING METRICS DEPLOYMENT</text>
  <text x="60" y="247" fill="#B8CDDC" font-family="monospace" font-size="8">ACTIVE DIRECT-RESPONSE FUNNEL WORKFLOW</text>
  
  <rect x="20" y="300" width="360" height="70" fill="rgba(30, 34, 37, 0.6)" stroke="rgba(184, 205, 220, 0.1)" rx="6"/>
  <text x="40" y="325" fill="white" font-family="sans-serif" font-weight="bold" font-size="11">TRADING PROSPECTS CAPTURE BANNER</text>
  <text x="40" y="342" fill="#A3A3A3" font-family="sans-serif" font-size="9">Vibrant chart layouts attracting premium investors into educational cycles.</text>
</svg>
`;

const apexProofSvg = `
<svg viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full bg-[#14171A]">
  <!-- Verified income ledger or client portal mockup -->
  <text x="40" y="45" fill="#B8CDDC" font-family="monospace" font-size="10" letter-spacing="1">WEEK-1 INFLOW VERIFICATION</text>
  <line x1="40" y1="55" x2="360" y2="55" stroke="rgba(184, 205, 220, 0.1)"/>
  
  <rect x="40" y="70" width="320" height="80" rx="6" fill="#1E2225" stroke="#10B981" stroke-width="1.5"/>
  <text x="60" y="95" fill="white" font-family="sans-serif" font-weight="bold" font-size="11">AUDITED CASH INFLOW</text>
  <text x="60" y="132" fill="#10B981" font-family="sans-serif" font-weight="black" font-size="28">₦3,500,000</text>
  <text x="240" y="130" fill="white" font-family="monospace" font-size="9">STATUS: SETTILED</text>
  
  <rect x="40" y="170" width="320" height="190" rx="8" fill="#14171A" stroke="rgba(184, 205, 220, 0.08)"/>
  <text x="60" y="200" fill="#B8CDDC" font-family="monospace" font-size="9">CLIENT RETENTION AUDIT</text>
  <line x1="60" y1="210" x2="340" y2="210" stroke="rgba(184, 205, 220, 0.08)"/>
  
  <text x="60" y="235" fill="white" font-family="sans-serif" font-weight="bold" font-size="10">Active Trading Cohorts</text>
  <text x="240" y="235" fill="#B8CDDC" font-family="monospace" font-size="10">235 members</text>
  
  <text x="60" y="265" fill="white" font-family="sans-serif" font-weight="bold" font-size="10">Premium Onboardings</text>
  <text x="240" y="265" fill="#B8CDDC" font-family="monospace" font-size="10">18 active</text>
  
  <text x="60" y="295" fill="white" font-family="sans-serif" font-weight="bold" font-size="10">Ad CTR Conversion Velocity</text>
  <text x="240" y="295" fill="#10B981" font-family="monospace" font-size="10">STABLE (2.63%)</text>
  
  <text x="60" y="330" fill="rgba(255, 255, 255, 0.4)" font-family="monospace" font-size="8">SECURE CRYPTO AND BANK RECORDING ENGINE</text>
</svg>
`;

const caseStudiesData: CaseStudy[] = [
  {
    id: "pgr",
    client: "PREDE GLOBAL RESOURCES (PGR)",
    industry: "Travel & Visa Acquisition",
    goal: "Simultaneously promote group travel and visa document preparation while scaling sales.",
    strategy: "Designed a full-funnel Meta Ads system with separate prospecting, engagement, and retargeting workflows. Nurtured warm audiences through a structured 30-day retargeting sequence.",
    metrics: [
      { value: "100,000+", label: "Reach" },
      { value: "276,953", label: "Impressions" },
      { value: "₦1M+", label: "Spend Managed" },
      { value: "50", label: "Confirmed Sales" },
      { value: "₦5M–₦15M", label: "Revenue Generated" }
    ],
    evidence: {
      analytics: {
        title: "PGR Acquisition Analytics",
        description: "Full-funnel custom-designed dashboard mapping 30-day retargeting curves and CPA metrics.",
        svgMarkup: pgrAnalyticsSvg,
        srcPath: "pgr-analytics.png",
        image: pgrMetaAdScreenshot
      },
      creative: {
        title: "PGR Creative Preview",
        description: "High-impact social graphics tailored to diaspora groups representing visa verification loops.",
        svgMarkup: pgrCreativeSvg,
        srcPath: "pgr-creative.png",
        image: pgr2Image
      },
      proof: {
        title: "PGR Client Proof",
        description: "Transaction verification ledger mapping out completed ₦450k and ₦1.2M visa preparation payouts.",
        svgMarkup: pgrProofSvg,
        srcPath: "pgr-proof.png",
        image: pgrTestimonialImage
      }
    }
  },
  {
    id: "leadway",
    client: "LEADWAY PROPERTY DEV. & INTERIORS",
    industry: "Real Estate & Interior Design",
    goal: "Attract high-intent local and diaspora property buyers while optimizing lead generation loops.",
    strategy: "Built a Meta Ads system using Campaign Budget Optimization (CBO) targeting UK and Canada diaspora networks, paired with a Google Sheets validation pipeline to filter quality leads.",
    metrics: [
      { value: "12,358", label: "Reach" },
      { value: "50", label: "Qualified Leads" },
      { value: "₦2,379", label: "Average CPL" },
      { value: "6 Active", label: "Converted Clients" }
    ],
    evidence: {
      analytics: {
        title: "Leadway Conversion Funnel",
        description: "Geotargeted user logs verifying CBO reach over UK and Canada networks with a zero-leak pipeline.",
        svgMarkup: leadwayAnalyticsSvg,
        srcPath: "leadway-analytics.png",
        image: leadwayCaseImage
      },
      creative: {
        title: "Leadway Creative Preview",
        description: "Premium property rendering layout structured dynamically for high-net property investors.",
        svgMarkup: leadwayCreativeSvg,
        srcPath: "leadway-creative.png",
        image: leadwayCreativeProofImage
      },
      proof: {
        title: "Leadway Client Proof",
        description: "Automated Google Sheets ledger logging real-time client confirmations and contracts.",
        svgMarkup: leadwayProofSvg,
        srcPath: "leadway-proof.png",
        image: leadwayTestimonialImage
      }
    }
  },
  {
    id: "hustlithim",
    client: "HUSTLITHIM",
    industry: "Digital Education & Community Building",
    goal: "Establish a brand from scratch, launch the YouTube Automator Starter Pack, and scale to high-ticket programs.",
    strategy: "Deployed a full-funnel TOFU/MOFU/BOFU ecosystem utilizing Instagram profile views and lead ads, using a low-ticket entry point to seamlessly upsell the flagship ₦50,000 course.",
    metrics: [
      { value: "36,469", label: "Reach" },
      { value: "150+", label: "Audience Built" },
      { value: "₦139,505", label: "Ad Spend Managed" },
      { value: "10", label: "Entry Sales" },
      { value: "5", label: "Mid-Funnel Community Sales" }
    ],
    evidence: {
      analytics: {
        title: "Hustlithim Funnel Analytics",
        description: "Profile views conversion velocity modeling combined with targeted lead ad engagement grids.",
        svgMarkup: hustlithimAnalyticsSvg,
        srcPath: "hustlithim-analytics.png",
        image: hustlithimCaseImage
      },
      creative: {
        title: "Hustlithim Creative Preview",
        description: "Direct-response template engineered to drive immediate starter pack purchases and views.",
        svgMarkup: hustlithimCreativeSvg,
        srcPath: "hustlithim-creative.png",
        image: hustlithimCreativeProofImage
      },
      proof: {
        title: "Hustlithim Client Proof",
        description: "Live community dashboards mapping out multiple verified ₦50,000 transaction receipts.",
        svgMarkup: hustlithimProofSvg,
        srcPath: "hustlithim-proof.png",
        image: hustlithimTestimonialImage
      }
    }
  },
  {
    id: "apex",
    client: "APEX TRADING",
    industry: "Financial Markets & Trader Education",
    goal: "Funnel high-quality, verified trading prospects efficiently into a premium community.",
    strategy: "Constructed a full-funnel acquisition strategy utilizing educational creatives for cold awareness, trust consideration assets, and high-converting retargeting workflows.",
    metrics: [
      { value: "2.63%", label: "Click-Through Rate" },
      { value: "235", label: "Link Clicks" },
      { value: "~₦15", label: "Cost Per Result" },
      { value: "₦3.5M", label: "First-Week Revenue" }
    ],
    evidence: {
      analytics: {
        title: "Apex Trading Metrics",
        description: "Click velocity charts showing stable 2.63% CTR and sub-₦15 Cost-Per-Click tracking.",
        svgMarkup: apexAnalyticsSvg,
        srcPath: "apex-analytics.png",
        image: apexCaseImage
      },
      creative: {
        title: "Apex Creative Preview",
        description: "High-contrast technical chart visual built to capture professional financial trader mindshare.",
        svgMarkup: apexCreativeSvg,
        srcPath: "apex-creative.png",
        image: apexCreativeProofImage
      },
      proof: {
        title: "Apex Client Proof",
        description: "Audited bank statements documenting ₦3.5M in direct client community sales in week 1.",
        svgMarkup: apexProofSvg,
        srcPath: "apex-proof.png",
        image: apexTestimonialImage
      }
    }
  }
];

const pipelineStages = [
  {
    num: "01",
    title: "Deep Market Auditing",
    desc: "Exhaustive competitor research, message-mining, and brand audience breakdowns to identify market performance gaps."
  },
  {
    num: "02",
    title: "Creative Angle Mapping",
    desc: "Dissecting psychological angles, hook combinations, and visual layouts tailored to specific buyer personas."
  },
  {
    num: "03",
    title: "Strategic Funnel Validation",
    desc: "Reviewing the technical continuity between the ad creative message and the backend conversion steps."
  },
  {
    num: "04",
    title: "Architectural Structure & Budgeting",
    desc: "Designing the Meta Ads campaign layout (CBO vs ABO) and establishing calculated budget allocations."
  },
  {
    num: "05",
    title: "Asset Production & Curation",
    desc: "Scripting, visual design assembly, and editing optimized performance creatives."
  },
  {
    num: "06",
    title: "System Deployment & Scaling",
    desc: "Launching campaigns live, stabilizing the ad delivery algorithm, and initiating real-time optimization."
  }
];

interface EvidenceCarouselProps {
  study: typeof caseStudiesData[0];
  setSelectedEvidence: (evidence: { svg: string; image?: string; title: string; desc: string; } | null) => void;
}

function EvidenceCarousel({ study, setSelectedEvidence }: EvidenceCarouselProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const slides = [
    {
      key: "analytics",
      label: "Analytics Panel",
      inspectLabel: "INSPECT ENGINE",
      data: study.evidence.analytics
    },
    {
      key: "creative",
      label: "Creative Preview",
      inspectLabel: "INSPECT CREATIVE",
      data: study.evidence.creative
    },
    {
      key: "proof",
      label: "Client Proof",
      inspectLabel: "INSPECT PROOF",
      data: study.evidence.proof
    }
  ];

  // Auto moving animation (every 4 seconds)
  React.useEffect(() => {
    if (isHovered) return;
    const timer = setInterval(() => {
      setDirection(1);
      setCurrentIdx((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [isHovered, slides.length]);

  const handleNext = () => {
    setDirection(1);
    setCurrentIdx((prev) => (prev + 1) % slides.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIdx((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const activeSlide = slides[currentIdx];

  return (
    <div 
      className="w-full max-w-md mx-auto flex flex-col items-center"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Title above the sliding card */}
      <div className="w-full flex items-center justify-between mb-4 px-2">
        <span className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider">
          {activeSlide.label}
        </span>
        <span className="text-[10px] font-mono text-neutral-500">
          {currentIdx + 1} / {slides.length}
        </span>
      </div>

      <div className="w-full relative flex items-center justify-center">
        {/* Carousel controls - Left arrow */}
        <button 
          onClick={handlePrev}
          className="absolute -left-12 sm:-left-16 z-20 p-2 bg-neutral-900/80 hover:bg-[#B8CDDC] hover:text-[#0D0D0D] text-[#B8CDDC] border border-white/[0.08] rounded-full transition-all duration-300 backdrop-blur-sm cursor-pointer"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        {/* The active card frame with overflow-hidden and fixed aspect ratio */}
        <div className="w-full aspect-square relative overflow-hidden bg-neutral-950 border border-white/[0.05] rounded-lg shadow-2xl group/img cursor-pointer hover:border-[#B8CDDC]/30 transition-all duration-500">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={currentIdx}
              custom={direction}
              variants={{
                enter: (dir: number) => ({
                  x: dir > 0 ? "100%" : "-100%",
                  opacity: 0
                }),
                center: {
                  x: 0,
                  opacity: 1
                },
                exit: (dir: number) => ({
                  x: dir < 0 ? "100%" : "-100%",
                  opacity: 0
                })
              }}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.2 }
              }}
              onClick={() => setSelectedEvidence({
                svg: activeSlide.data.svgMarkup,
                image: activeSlide.data.image,
                title: activeSlide.data.title,
                desc: activeSlide.data.description
              })}
              className="absolute inset-0 w-full h-full"
            >
              {/* Embed the technical SVG directly for crisp rendering or render real image if available */}
              {activeSlide.data.image ? (
                <img 
                  src={activeSlide.data.image} 
                  alt={activeSlide.data.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover/img:scale-105" 
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div 
                  className="w-full h-full pointer-events-none transition-transform duration-700 group-hover/img:scale-105"
                  dangerouslySetInnerHTML={{ __html: activeSlide.data.svgMarkup }}
                />
              )}
              
              {/* Image tag for standard asset representation requirement */}
              <img 
                src={activeSlide.data.image || activeSlide.data.srcPath} 
                alt={activeSlide.data.title} 
                className="absolute inset-0 w-full h-full opacity-0 pointer-events-none" 
                referrerPolicy="no-referrer"
              />
              
              {/* Overlay Hover Effect */}
              <div className="absolute inset-0 bg-neutral-950/40 opacity-0 group-hover/img:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="bg-[#0D0D0D]/90 border border-[#B8CDDC]/20 px-3 py-1.5 rounded flex items-center gap-1.5 backdrop-blur-sm">
                  <Maximize2 className="w-3.5 h-3.5 text-[#B8CDDC]" />
                  <span className="font-mono text-[10px] tracking-wide text-[#B8CDDC] uppercase">
                    {activeSlide.inspectLabel}
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Carousel controls - Right arrow */}
        <button 
          onClick={handleNext}
          className="absolute -right-12 sm:-right-16 z-20 p-2 bg-neutral-900/80 hover:bg-[#B8CDDC] hover:text-[#0D0D0D] text-[#B8CDDC] border border-white/[0.08] rounded-full transition-all duration-300 backdrop-blur-sm cursor-pointer"
          aria-label="Next slide"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Slide Indicators/Dots at bottom */}
      <div className="flex items-center gap-2 mt-5">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              setDirection(index > currentIdx ? 1 : -1);
              setCurrentIdx(index);
            }}
            className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
              index === currentIdx ? 'w-6 bg-[#B8CDDC]' : 'w-1.5 bg-white/20 hover:bg-white/40'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

export default function CaseStudiesApp() {
  const [selectedEvidence, setSelectedEvidence] = useState<{
    svg: string;
    image?: string;
    title: string;
    desc: string;
  } | null>(null);

  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formName, setFormName] = useState("");
  const [formProjectType, setFormProjectType] = useState("");
  const [selectedProjectType, setSelectedProjectType] = useState("Lead Gen");
  const [customProjectType, setCustomProjectType] = useState("");

  React.useEffect(() => {
    if (window.location.hash) {
      const hash = window.location.hash;
      const targetId = hash.replace("#", "");
      const timer = setTimeout(() => {
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 400);
      return () => clearTimeout(timer);
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#0D0D0D] font-sans text-neutral-200 relative overflow-x-hidden selection:bg-[#B8CDDC] selection:text-[#0D0D0D]">
      {/* Decorative subtle ambient lights */}
      <div className="absolute top-0 left-0 w-full h-[600px] bg-gradient-to-b from-neutral-900/40 via-transparent to-transparent pointer-events-none" />
      <div className="absolute top-[10%] left-[-10%] w-[50vw] h-[50vw] bg-[#B8CDDC]/[0.02] rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-[50%] right-[-10%] w-[50vw] h-[50vw] bg-orange-500/[0.015] rounded-full blur-[140px] pointer-events-none" />

      {/* HEADER SECTION */}
      <header className="sticky top-0 z-50 bg-[#0D0D0D]/80 backdrop-blur-md border-b border-neutral-900/80">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <a 
            href="/" 
            className="group inline-flex items-center gap-2 text-neutral-400 hover:text-white font-syne font-extrabold text-[11px] tracking-[0.2em] uppercase transition-all duration-300"
          >
            <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-300 group-hover:-translate-x-1" />
            <span>Back to main</span>
          </a>
        </div>
      </header>

      {/* HERO HERO TITLE */}
      <main className="max-w-7xl mx-auto px-6 py-12 md:py-20 relative">
        <div className="max-w-4xl mb-16 sm:mb-24">
          <h1 className="font-syne font-extrabold text-4xl sm:text-6xl md:text-7xl text-white tracking-tight leading-none mb-6">
            Successful <span className="text-[#B8CDDC]">Campaigns</span>
          </h1>
          <p className="font-sans text-neutral-400 text-sm sm:text-base md:text-lg font-light leading-relaxed max-w-2xl">
            A highly technical, transparent disclosure of direct-response analytics, ad-campaign architectures, and verified client evidence sheets.
          </p>
        </div>

        {/* PART 1: THE INTEGRATED CASE STUDY DASHBOARDS */}
        <section className="space-y-16 sm:space-y-24 mb-32" id="dashboards">
          {caseStudiesData.map((study) => (
            <motion.div 
              key={study.id}
              id={study.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7 }}
              className="bg-[#1E2225] border border-white/[0.06] rounded-xl p-6 sm:p-10 shadow-2xl relative group"
            >
              {/* Card top gradient indicator */}
              <div className="absolute top-0 inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-[#B8CDDC]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              
              {/* HEADER BLOCK */}
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-8 pb-8 border-b border-neutral-800/60">
                <div className="max-w-xl">
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <span className="font-syne font-black text-xs tracking-wider text-[#B8CDDC] uppercase">
                      {study.client}
                    </span>
                    <span className="text-[10px] font-mono text-neutral-500 bg-neutral-900/60 px-2 py-0.5 rounded border border-neutral-800/40">
                      {study.industry}
                    </span>
                  </div>
                  
                  <div className="flex items-start gap-2 mb-4">
                    <Target className="w-4 h-4 text-[#F97316] shrink-0 mt-1" />
                    <h2 className="font-syne font-bold text-lg sm:text-xl text-white tracking-tight">
                      Goal: {study.goal}
                    </h2>
                  </div>

                  <p className="font-sans text-neutral-400 text-xs sm:text-sm font-light leading-relaxed">
                    {study.strategy}
                  </p>
                </div>

                <div className="shrink-0 flex items-center gap-2 px-3 py-1.5 bg-neutral-900/40 border border-neutral-800/60 rounded">
                  <Activity className="w-3.5 h-3.5 text-[#B8CDDC]" />
                  <span className="font-mono text-[9px] tracking-widest text-[#B8CDDC] uppercase">AUDITED REPORT</span>
                </div>
              </div>

              {/* PERFORMANCE METRICS ROW */}
              <div className="py-8">
                <span className="block font-mono text-[9px] text-neutral-500 tracking-widest uppercase mb-4">
                  CORE KPI DASHBOARD
                </span>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {study.metrics.map((metric, mIdx) => (
                    <div 
                      key={mIdx}
                      className="bg-neutral-900/30 border border-white/[0.03] rounded-lg p-4 flex flex-col justify-between hover:bg-neutral-900/50 hover:border-white/[0.06] transition-all duration-300"
                    >
                      <span className="font-mono text-[18px] sm:text-[22px] font-bold text-white tracking-tight">
                        {metric.value}
                      </span>
                      <span className="font-sans text-[10px] text-neutral-400 font-light mt-1 uppercase tracking-wide">
                        {metric.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* THE THREE-CARD EVIDENCE CAROUSEL */}
              <div className="pt-6 border-t border-neutral-800/40">
                <div className="flex items-center justify-end mb-6">
                  <span className="font-mono text-[9px] text-[#B8CDDC]/70 uppercase">
                    Click card to inspect
                  </span>
                </div>
                
                <EvidenceCarousel study={study} setSelectedEvidence={setSelectedEvidence} />
              </div>
            </motion.div>
          ))}
        </section>

        {/* PART 2: THE AD STRATEGY PIPELINE SECTION */}
        <section className="border-t border-neutral-900/80 pt-20 sm:pt-28 pb-16 relative" id="strategy">
          <div className="max-w-3xl mx-auto text-center mb-16 sm:mb-24">
            <span className="text-[10px] font-syne font-extrabold tracking-[0.25em] text-[#B8CDDC] uppercase">
              Operational Method
            </span>
            <h2 className="font-syne font-extrabold text-2xl sm:text-4xl text-white tracking-tight uppercase mt-2">
              HOW I STRATEGIZE A HIGH-CONVERTING AD IN 1 WEEK
            </h2>
            <div className="w-12 h-1 bg-[#B8CDDC] mx-auto mt-6" />
          </div>

          {/* VISUAL SYSTEM: HORIZONTAL PIPELINE DIAGRAM */}
          <div className="hidden md:block relative mb-20 max-w-5xl mx-auto px-4">
            {/* Horizontal connection line for desktop */}
            <div className="absolute top-6 left-10 right-10 h-0.5 bg-gradient-to-r from-[#B8CDDC]/10 via-[#B8CDDC]/50 to-[#B8CDDC]/10 hidden md:block z-0" />
            
            <div className="grid grid-cols-1 md:grid-cols-6 gap-8 relative z-10">
              {pipelineStages.map((stage, idx) => (
                <div key={idx} className="flex flex-col items-center text-center group">
                  {/* Vertical connector line for mobile view */}
                  {idx < pipelineStages.length - 1 && idx !== 4 && (
                    <div className="absolute h-12 w-0.5 bg-[#B8CDDC]/20 md:hidden bottom-[-32px] left-1/2 transform -translate-x-1/2 z-0" />
                  )}
                  
                  {/* Node marker with active transitions */}
                  <motion.div 
                    whileHover={{ scale: 1.1, borderColor: "#F97316" }}
                    className="w-12 h-12 rounded-full bg-[#1E2225] border-2 border-[#B8CDDC] flex items-center justify-center font-mono text-xs font-black text-[#B8CDDC] shadow-lg relative z-10 transition-colors duration-300 group-hover:text-[#F97316]"
                  >
                    {stage.num}
                  </motion.div>
                  
                  <span className="font-syne font-bold text-xs text-white uppercase tracking-tight mt-4 max-w-[120px]">
                    {stage.title}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* CONTENT EXPLANATION BLOCKS: 7 SIMPLE PARAGRAPHS */}
          <div className="max-w-3xl mx-auto bg-[#1E2225]/40 border border-white/[0.04] rounded-xl p-8 sm:p-12 space-y-8">
            {pipelineStages.map((stage, idx) => (
              <div 
                key={idx} 
                className="flex gap-6 items-start pb-6 border-b border-neutral-900/50 last:border-0 last:pb-0"
              >
                <span className="font-mono text-xs font-black text-[#B8CDDC] px-2 py-1 bg-neutral-900/60 rounded border border-neutral-800/40 shrink-0">
                  PHASE {stage.num}
                </span>
                <div>
                  <h3 className="font-syne font-bold text-sm text-white uppercase tracking-tight mb-2">
                    {stage.title}
                  </h3>
                  <p className="font-sans text-neutral-400 text-xs sm:text-sm font-light leading-relaxed">
                    {stage.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

      </main>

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

      {/* FOOTER */}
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

      {/* FULL SCREEN INTERACTIVE LIGHTBOX MODAL */}
      <AnimatePresence>
        {selectedEvidence && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#0D0D0D]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
            onClick={() => setSelectedEvidence(null)}
          >
            <motion.div 
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="w-full max-w-2xl bg-[#1E2225] border border-white/[0.1] rounded-xl overflow-hidden shadow-2xl relative"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal close */}
              <button 
                onClick={() => setSelectedEvidence(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-neutral-900/80 border border-white/[0.1] text-neutral-400 hover:text-white flex items-center justify-center transition-all duration-300 z-30"
              >
                <X className="w-5 h-5" />
              </button>

              {/* SVG Image Canvas or Real Screenshot */}
              {selectedEvidence.image ? (
                <div className="w-full aspect-square bg-[#14171A] border-b border-white/[0.05] overflow-hidden flex items-center justify-center">
                  <img 
                    src={selectedEvidence.image} 
                    alt={selectedEvidence.title} 
                    className="w-full h-full object-contain"
                    referrerPolicy="no-referrer"
                  />
                </div>
              ) : (
                <div 
                  className="w-full aspect-square bg-[#14171A] border-b border-white/[0.05]"
                  dangerouslySetInnerHTML={{ __html: selectedEvidence.svg }}
                />
              )}

              {/* Details text */}
              <div className="p-6 sm:p-8 bg-[#1E2225]">
                <h3 className="font-syne font-bold text-lg sm:text-xl text-white tracking-tight mb-2">
                  {selectedEvidence.title}
                </h3>
                <p className="font-sans text-neutral-400 text-xs sm:text-sm font-light leading-relaxed">
                  {selectedEvidence.desc}
                </p>
                
                <div className="mt-6 flex items-center justify-between">
                  <span className="font-mono text-[9px] text-[#B8CDDC] uppercase">PERFORMANCE ENGINE STABLE</span>
                  <button 
                    onClick={() => setSelectedEvidence(null)}
                    className="px-4 py-2 bg-neutral-900 hover:bg-neutral-800 text-white font-mono text-[10px] tracking-wide uppercase border border-white/[0.06] rounded transition-all duration-300"
                  >
                    Close Inspection
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Bootstrap React Case Studies App
const rootElement = document.getElementById("root");
if (rootElement) {
  createRoot(rootElement).render(
    <React.StrictMode>
      <CaseStudiesApp />
    </React.StrictMode>
  );
}
