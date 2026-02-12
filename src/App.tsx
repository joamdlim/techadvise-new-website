"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import svgPaths from "./imports/svg-qvw5yiuaio";
import { ImageWithFallback } from "./components/figma/ImageWithFallback";
import logoImg from "figma:asset/de6b212eaea182b592e95b939ec95010e5c28d65.png";
import singaporeMap from "figma:asset/24413961682d5cb6c58fbd1743d3c54e81f8ad3f.png";
import philippinesMap from "figma:asset/baff66802f204c9627a9b5044e00b2fbaa86dfb1.png";

// Carousel images
const carouselImages = [
  "https://images.unsplash.com/photo-1748346918817-0b1b6b2f9bab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjB0ZWFtd29ya3xlbnwxfHx8fDE3NzAyNTY0NjF8MA&ixlib=rb-4.1.0&q=80&w=1080",
  "https://images.unsplash.com/photo-1623715537851-8bc15aa8c145?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobm9sb2d5JTIwd29ya3NwYWNlfGVufDF8fHx8MTc3MDIzNzM2MHww&ixlib=rb-4.1.0&q=80&w=1080",
  "https://images.unsplash.com/photo-1606836591695-4d58a73eba1e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMG1lZXRpbmd8ZW58MXx8fHwxNzcwMjIxNTM2fDA&ixlib=rb-4.1.0&q=80&w=1080",
  "https://images.unsplash.com/photo-1610913721979-b20ede600e63?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwYW5hbHlzaXMlMjBkYXNoYm9hcmR8ZW58MXx8fHwxNzcwMjcwNTU1fDA&ixlib=rb-4.1.0&q=80&w=1080",
  "https://images.unsplash.com/photo-1531498860502-7c67cf02f657?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2Z0d2FyZSUyMGRldmVsb3BtZW50JTIwY29kaW5nfGVufDF8fHx8MTc3MDE5OTg4MHww&ixlib=rb-4.1.0&q=80&w=1080",
  "https://images.unsplash.com/photo-1748346918817-0b1b6b2f9bab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjB0ZWFtd29ya3xlbnwxfHx8fDE3NzAyNTY0NjF8MA&ixlib=rb-4.1.0&q=80&w=1080",
  "https://images.unsplash.com/photo-1623715537851-8bc15aa8c145?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobm9sb2d5JTIwd29ya3NwYWNlfGVufDF8fHx8MTc3MDIzNzM2MHww&ixlib=rb-4.1.0&q=80&w=1080",
];

// Logo Component
function Logo() {
  return (
    <div className="flex items-center">
      <img src={logoImg} alt="TECH ADVISE SOLUTIONS" className="h-8 md:h-10 w-auto" />
    </div>
  );
}

// Animated Section Component with blur effect
function AnimatedSection({ children, direction = "left", className = "", delay = 0 }: {
  children: React.ReactNode;
  direction?: "left" | "right" | "up" | "down";
  className?: string;
  delay?: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const directionVariants = {
    left: { x: -100, opacity: 0 },
    right: { x: 100, opacity: 0 },
    up: { y: 100, opacity: 0 },
    down: { y: -100, opacity: 0 },
  };

  return (
    <motion.div
      ref={ref}
      initial={{ ...directionVariants[direction], filter: "blur(10px)" }}
      animate={isInView ? { x: 0, y: 0, opacity: 1, filter: "blur(0px)" } : {}}
      transition={{ duration: 0.8, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Carousel Component
function ImageCarousel() {
  const [offset, setOffset] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setOffset((prev) => prev - 1);
    }, 30);

    return () => clearInterval(interval);
  }, []);

  const duplicatedImages = [...carouselImages, ...carouselImages, ...carouselImages];

  return (
    <div className="w-full overflow-hidden py-8 md:py-12">
      <div
        ref={containerRef}
        className="flex gap-3 md:gap-4"
        style={{
          transform: `translateX(${offset}px)`,
          width: "fit-content",
        }}
      >
        {duplicatedImages.map((image, index) => (
          <div
            key={index}
            className="flex-shrink-0 w-[150px] sm:w-[180px] md:w-[200px] lg:w-[220px]"
          >
            <div className="bg-gradient-to-br from-cyan-300 to-blue-400 rounded-[20px] md:rounded-[33px] h-[100px] md:h-[127px] overflow-hidden relative">
              <ImageWithFallback
                src={image}
                alt={`Carousel ${(index % carouselImages.length) + 1}`}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Value Box Component
function ValueBox({ icon, title, description, delay = 0 }: {
  icon: React.ReactNode;
  title: string;
  description: string;
  delay?: number;
}) {
  return (
    <AnimatedSection direction="up" delay={delay} className="h-full">
      <div className="bg-white border border-gray-200 rounded-[20px] md:rounded-[30px] p-6 md:p-8 h-full flex flex-col items-center text-center hover:shadow-lg transition-shadow">
        <div className="mb-4 md:mb-6 text-cyan-400">{icon}</div>
        <h3 className="text-lg md:text-xl font-semibold mb-3 md:mb-4">{title}</h3>
        <p className="text-sm md:text-base text-gray-600">{description}</p>
      </div>
    </AnimatedSection>
  );
}

// Service Card Component (smaller for 2x3 grid)
function ServiceCard({ icon, title, description, delay = 0 }: {
  icon: React.ReactNode;
  title: string;
  description: string;
  delay?: number;
}) {
  return (
    <AnimatedSection direction="right" delay={delay} className="h-full">
      <div className="bg-white border border-gray-200 rounded-[15px] md:rounded-[20px] p-5 md:p-6 h-full hover:shadow-lg transition-shadow">
        <div className="mb-3 md:mb-4 text-cyan-400">{icon}</div>
        <h3 className="text-base md:text-lg font-semibold mb-2 md:mb-3">{title}</h3>
        <p className="text-sm text-gray-600">{description}</p>
      </div>
    </AnimatedSection>
  );
}

// Testimonial Card Component
function TestimonialCard({ name, role, text, delay = 0 }: {
  name: string;
  role: string;
  text: string;
  delay?: number;
}) {
  return (
    <AnimatedSection direction="up" delay={delay}>
      <div className="bg-white rounded-[20px] md:rounded-[30px] p-6 md:p-8 shadow-md">
        <div className="flex items-center gap-2 mb-4">
          {[...Array(5)].map((_, i) => (
            <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
        </div>
        <p className="text-sm md:text-base text-gray-700 mb-4 italic">"{text}"</p>
        <div>
          <p className="font-semibold text-base md:text-lg">{name}</p>
          <p className="text-sm text-gray-500">{role}</p>
        </div>
      </div>
    </AnimatedSection>
  );
}

export default function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Top Section with #f2fdff background */}
      <div className="bg-[#f2fdff]">
        {/* Navbar */}
        <motion.nav
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
            scrolled ? "bg-white shadow-md py-3 md:py-4" : "bg-transparent py-6 md:py-8"
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
            <div className="flex items-center justify-between">
              <Logo />
              <div className="hidden md:flex items-center gap-6 lg:gap-10">
                <a href="#home" className="text-base lg:text-[17px] hover:text-cyan-500 transition-colors">
                  Home
                </a>
                <a href="#about" className="text-base lg:text-[17px] hover:text-cyan-500 transition-colors">
                  About Us
                </a>
                <a href="#services" className="text-base lg:text-[17px] hover:text-cyan-500 transition-colors">
                  Services
                </a>
                <a href="#contact" className="text-base lg:text-[17px] hover:text-cyan-500 transition-colors">
                  Contact Us
                </a>
              </div>
              <button className="md:hidden p-2">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </motion.nav>

        {/* Hero Section */}
        <section id="home" className="pt-24 md:pt-32 pb-12 md:pb-20 px-4 md:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <AnimatedSection direction="left" className="order-2 md:order-1">
              <div className="text-center md:text-left">
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[100px] font-bold leading-tight tracking-[0.05em] md:tracking-[10px] mb-4 md:mb-6">
                  WE ADD <span className="text-[#d80027]">VALUE</span>
                </h1>
                <p className="text-xl sm:text-2xl md:text-[30px] leading-relaxed mb-6 md:mb-8">
                  Delivering valuable services since 2018
                </p>
                <button className="bg-[#2f2f2f] text-white px-8 md:px-12 py-3 md:py-4 rounded-[11px] text-base md:text-[16px] font-medium hover:bg-[#1f1f1f] transition-colors">
                  Book an Appointment
                </button>
              </div>
            </AnimatedSection>

            <AnimatedSection direction="right" className="order-1 md:order-2">
              <div className="space-y-4 md:space-y-6">
                <div className="bg-white border border-gray-200 rounded-[20px] md:rounded-[33px] p-6 md:p-8 shadow-sm min-h-[280px] md:min-h-[320px] relative overflow-hidden flex flex-col">
                  <h3 className="text-xl md:text-2xl font-semibold mb-2 md:mb-3">Singapore Presence</h3>
                  <p className="text-sm md:text-base text-[#a80606] mb-auto">
                    Learn more about our work in Singapore
                  </p>
                  <button className="bg-[#00B9FC] hover:bg-[#0099D6] text-white rounded-full w-12 h-12 md:w-16 md:h-16 flex items-center justify-center transition-colors shadow-md self-start mt-4">
                    <svg className="w-6 h-6 md:w-8 md:h-8" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z" />
                    </svg>
                  </button>
                  <img 
                    src={singaporeMap} 
                    alt="Singapore Map" 
                    className="absolute right-0 bottom-0 w-56 md:w-72 h-auto object-contain"
                  />
                </div>
                <div className="bg-white border border-gray-200 rounded-[20px] md:rounded-[33px] p-6 md:p-8 shadow-sm min-h-[280px] md:min-h-[320px] relative overflow-hidden flex flex-col">
                  <h3 className="text-xl md:text-2xl font-semibold mb-2 md:mb-3">Philippine Presence</h3>
                  <p className="text-sm md:text-base text-[#a80606] mb-auto">
                    Learn more about our work in the Philippines
                  </p>
                  <button className="bg-[#00B9FC] hover:bg-[#0099D6] text-white rounded-full w-12 h-12 md:w-16 md:h-16 flex items-center justify-center transition-colors shadow-md self-start mt-4">
                    <svg className="w-6 h-6 md:w-8 md:h-8" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z" />
                    </svg>
                  </button>
                  <img 
                    src={philippinesMap} 
                    alt="Philippines Map" 
                    className="absolute right-0 bottom-0 w-56 md:w-72 h-auto object-contain"
                  />
                </div>
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* Carousel Section */}
        <ImageCarousel />
      </div>

      {/* About Us Section - White Background */}
      <section id="about" className="bg-white py-12 md:py-20 px-4 md:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <AnimatedSection direction="left">
              <div className="bg-gray-200 rounded-[20px] md:rounded-[30px] h-64 md:h-96 overflow-hidden">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1748346918817-0b1b6b2f9bab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjB0ZWFtd29ya3xlbnwxfHx8fDE3NzAyNTY0NjF8MA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Team collaboration"
                  className="w-full h-full object-cover"
                />
              </div>
            </AnimatedSection>
            <AnimatedSection direction="right" delay={0.2}>
              <div>
                <div className="bg-red-500 text-white px-3 md:px-4 py-1 rounded-full inline-block text-xs md:text-sm font-semibold mb-4 md:mb-6">
                  ABOUT US
                </div>
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-4 md:mb-6">Who we are</h2>
                <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4 md:mb-6">
                  TECH ADVISE SOLUTIONS is a team of dedicated professionals passionate about delivering
                  cutting-edge technology solutions. Since 2018, we've been helping businesses transform
                  their operations through innovative software and consulting services.
                </p>
                <p className="text-sm md:text-base text-gray-700 leading-relaxed">
                  Our expertise spans across multiple domains including cybersecurity, data insights,
                  managed IT services, system development, testing, and training.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Mission and Vision Section - #f2fdff Background */}
      <section className="bg-[#f2fdff] py-12 md:py-20 px-4 md:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Title and Description - Centered */}
          <AnimatedSection direction="down">
            <div className="text-center mb-12 md:mb-16">
              <div className="bg-red-500 text-white px-4 md:px-6 py-2 rounded-full inline-block text-sm md:text-base font-semibold mb-6 md:mb-8">
                Mission and Vision
              </div>
              <p className="text-base md:text-lg text-gray-700 max-w-3xl mx-auto">
                Deliver value-centric, standards-driven technology solutions backed by certified professionals and full support.
              </p>
            </div>
          </AnimatedSection>

          {/* Grid Layout: 2 boxes left, center image, 2 boxes right */}
          <div className="grid lg:grid-cols-3 gap-6 md:gap-8 items-center">
            {/* Left Column - 2 Boxes (Stacked) */}
            <div className="flex flex-col gap-6 md:gap-8">
              <AnimatedSection direction="left" delay={0}>
                <div className="bg-[#CAF7FF] rounded-[20px] md:rounded-[25px] p-6 md:p-8">
                  <div className="mb-4 text-cyan-400">
                    <svg className="w-10 h-10 md:w-12 md:h-12" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  </div>
                  <h3 className="text-lg md:text-xl font-semibold mb-3 text-red-500">Value Centric</h3>
                  <p className="text-sm md:text-base text-gray-700">
                    We focus on delivering solutions that create measurable impact, align with business goals, and maximize long-term value.
                  </p>
                </div>
              </AnimatedSection>

              <AnimatedSection direction="left" delay={0.2}>
                <div className="bg-[#CAF7FF] rounded-[20px] md:rounded-[25px] p-6 md:p-8">
                  <div className="mb-4 text-cyan-400">
                    <svg className="w-10 h-10 md:w-12 md:h-12" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                    </svg>
                  </div>
                  <h3 className="text-lg md:text-xl font-semibold mb-3 text-red-500">Industry Standard</h3>
                  <p className="text-sm md:text-base text-gray-700">
                    We follow globally recognized standards and best practices to ensure secure, reliable, and scalable solutions.
                  </p>
                </div>
              </AnimatedSection>
            </div>

            {/* Center Column - Image */}
            <div className="flex items-center justify-center">
              <AnimatedSection direction="up" delay={0.1}>
                <div className="bg-gray-200 rounded-[20px] md:rounded-[30px] w-full max-w-sm h-[400px] md:h-[500px] overflow-hidden shadow-lg">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1517982904537-aa60aa9789b0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHRlYW0lMjB2aXNpb24lMjBtaXNzaW9ufGVufDF8fHx8MTc3MDI3MTM3NXww&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Mission and Vision"
                    className="w-full h-full object-cover"
                  />
                </div>
              </AnimatedSection>
            </div>

            {/* Right Column - 2 Boxes (Stacked) */}
            <div className="flex flex-col gap-6 md:gap-8">
              <AnimatedSection direction="right" delay={0}>
                <div className="bg-[#CAF7FF] rounded-[20px] md:rounded-[25px] p-6 md:p-8">
                  <div className="mb-4 text-cyan-400">
                    <svg className="w-10 h-10 md:w-12 md:h-12" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                    </svg>
                  </div>
                  <h3 className="text-lg md:text-xl font-semibold mb-3 text-red-500">Certified Professionals</h3>
                  <p className="text-sm md:text-base text-gray-700">
                    Our team is composed of certified and experienced professionals committed to excellence and continuous improvement.
                  </p>
                </div>
              </AnimatedSection>

              <AnimatedSection direction="right" delay={0.2}>
                <div className="bg-[#CAF7FF] rounded-[20px] md:rounded-[25px] p-6 md:p-8">
                  <div className="mb-4 text-cyan-400">
                    <svg className="w-10 h-10 md:w-12 md:h-12" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z" />
                    </svg>
                  </div>
                  <h3 className="text-lg md:text-xl font-semibold mb-3 text-red-500">Comprehensive Support</h3>
                  <p className="text-sm md:text-base text-gray-700">
                    We provide end-to-end support—from planning to deployment and beyond—ensuring sustained success for our clients.
                  </p>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section - White Background */}
      <section id="services" className="bg-white py-12 md:py-20 px-4 md:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-8 md:gap-12">
            {/* Left Column - Title and Description (Centered) */}
            <div className="lg:col-span-4">
              <AnimatedSection direction="left">
                <div className="lg:sticky lg:top-32 flex flex-col items-center lg:items-start text-center lg:text-left">
                  <div className="bg-red-500 text-white px-3 md:px-4 py-1 rounded-full inline-block text-xs md:text-sm font-semibold mb-4 md:mb-6">
                    SERVICES
                  </div>
                  <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6">Services</h2>
                  <p className="text-base md:text-lg text-gray-700 leading-relaxed">
                    Smart, scalable technology solutions designed to support your business goals.
                  </p>
                </div>
              </AnimatedSection>
            </div>

            {/* Right Column - Service Cards (3 rows x 2 columns) */}
            <div className="lg:col-span-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                <ServiceCard
                  icon={
                    <svg className="w-10 h-10 md:w-12 md:h-12" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5z" />
                    </svg>
                  }
                  title="Cybersecurity"
                  description="Protecting your digital assets with advanced security solutions."
                  delay={0}
                />
                <ServiceCard
                  icon={
                    <svg className="w-10 h-10 md:w-12 md:h-12" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z" />
                    </svg>
                  }
                  title="Data Insights"
                  description="Transform data into actionable insights with analytics."
                  delay={0.1}
                />
                <ServiceCard
                  icon={
                    <svg className="w-10 h-10 md:w-12 md:h-12" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20 18c1.1 0 1.99-.9 1.99-2L22 6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2H0v2h24v-2h-4zM4 6h16v10H4V6z" />
                    </svg>
                  }
                  title="Managed IT"
                  description="Comprehensive IT management for smooth operations."
                  delay={0.2}
                />
                <ServiceCard
                  icon={
                    <svg className="w-10 h-10 md:w-12 md:h-12" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0l4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z" />
                    </svg>
                  }
                  title="Development"
                  description="Custom software solutions for your business needs."
                  delay={0.3}
                />
                <ServiceCard
                  icon={
                    <svg className="w-10 h-10 md:w-12 md:h-12" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                    </svg>
                  }
                  title="Testing"
                  description="Quality assurance for flawless product delivery."
                  delay={0.4}
                />
                <ServiceCard
                  icon={
                    <svg className="w-10 h-10 md:w-12 md:h-12" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82zM12 3L1 9l11 6 9-4.91V17h2V9L12 3z" />
                    </svg>
                  }
                  title="Training"
                  description="Empower your team with comprehensive programs."
                  delay={0.5}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Testimonials Section - #f2fdff Background */}
      <section className="bg-[#f2fdff] py-12 md:py-20 px-4 md:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection direction="down">
            <div className="text-center mb-12 md:mb-16">
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-normal">
                Here's What Our <span className="text-red-500">Customer</span> Says
              </h2>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            <TestimonialCard
              name="Nome Appellyido"
              role="Position"
              text="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse magna libero, blandit sed odio finigilla, elementum rhoncus quam. Donec mattis odio augue"
              delay={0}
            />
            <TestimonialCard
              name="Nome Appellyido"
              role="Position"
              text="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse magna libero, blandit sed odio finigilla, elementum rhoncus quam. Donec mattis odio augue"
              delay={0.1}
            />
            <TestimonialCard
              name="Nome Appellyido"
              role="Position"
              text="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse magna libero, blandit sed odio finigilla, elementum rhoncus quam. Donec mattis odio augue"
              delay={0.2}
            />
            <TestimonialCard
              name="Nome Appellyido"
              role="Position"
              text="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse magna libero, blandit sed odio finigilla, elementum rhoncus quam. Donec mattis odio augue"
              delay={0.3}
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-100 py-8 md:py-12 px-4 md:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <Logo />
            <div className="flex gap-6">
              <a href="#" className="hover:opacity-70 transition-opacity">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              <a href="#" className="hover:opacity-70 transition-opacity">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                </svg>
              </a>
              <a href="#" className="hover:opacity-70 transition-opacity">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
            </div>
          </div>
          <div className="mt-6 md:mt-8 text-center text-sm text-gray-600">
            © 2018-2026 TECH ADVISE SOLUTIONS. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}