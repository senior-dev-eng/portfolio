"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";
import { ArrowRight, Github, Linkedin, Twitter, Mail } from "lucide-react";
import { cn } from "@/lib/utils";
import dynamic from "next/dynamic";

// Dynamically import 3D scene to avoid SSR issues
const FuturisticScene = dynamic(
  () => import("@/components/3d/FuturisticScene").then((mod) => mod.FuturisticScene),
  { ssr: false }
);

// ============================================================================
// LIGHTWEIGHT CSS GRID BACKGROUND - GPU Accelerated
// ============================================================================
const GridBackground = () => {
  return (
    <>
      {/* Static grid pattern - pure CSS, no JS */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `
            linear-gradient(rgba(59, 130, 246, 0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(59, 130, 246, 0.3) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Gradient overlays for depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-transparent to-background" />
      <div className="absolute inset-0 bg-gradient-to-r from-background/60 via-transparent to-background/60" />

      {/* Noise texture overlay for depth */}
      <div className="absolute inset-0 opacity-[0.015] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />
    </>
  );
};

// ============================================================================
// SCRAMBLE TEXT EFFECT
// ============================================================================
const ScrambleText = ({
  text,
  delay = 0,
  className = "",
}: {
  text: string;
  delay?: number;
  className?: string;
}) => {
  const [displayText, setDisplayText] = useState("");
  const [isComplete, setIsComplete] = useState(false);
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*";

  useEffect(() => {
    let iteration = 0;
    const timeout = setTimeout(() => {
      const interval = setInterval(() => {
        setDisplayText(
          text
            .split("")
            .map((char, index) => {
              if (char === " ") return " ";
              if (index < iteration) return text[index];
              return chars[Math.floor(Math.random() * chars.length)];
            })
            .join("")
        );

        if (iteration >= text.length) {
          clearInterval(interval);
          setIsComplete(true);
        }

        iteration += 1 / 3;
      }, 30);

      return () => clearInterval(interval);
    }, delay);

    return () => clearTimeout(timeout);
  }, [text, delay]);

  return (
    <span className={className}>
      {displayText}
      {!isComplete && <span className="animate-pulse">_</span>}
    </span>
  );
};

// ============================================================================
// TYPEWRITER TEXT
// ============================================================================
const TypewriterText = ({ text, delay = 0 }: { text: string; delay?: number }) => {
  const [displayText, setDisplayText] = useState("");
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => {
      let i = 0;
      const interval = setInterval(() => {
        if (i < text.length) {
          setDisplayText(text.slice(0, i + 1));
          i++;
        } else {
          clearInterval(interval);
          setIsComplete(true);
        }
      }, 30);
      return () => clearInterval(interval);
    }, delay);
    return () => clearTimeout(timeout);
  }, [text, delay]);

  const highlightedText = displayText
    .replace("digital experiences", '<span class="text-white font-semibold">digital experiences</span>')
    .replace("beautiful design", '<span class="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent font-semibold">beautiful design</span>')
    .replace("powerful code", '<span class="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent font-semibold">powerful code</span>');

  return (
    <span>
      <span dangerouslySetInnerHTML={{ __html: highlightedText }} />
      {!isComplete && <span className="animate-blink text-primary">|</span>}
    </span>
  );
};

// ============================================================================
// ROTATING ROLES
// ============================================================================
const RotatingRoles = () => {
  const roles = [
    "Full-Stack Developer",
    "UI/UX Designer",
    "Creative Problem Solver",
    "Digital Craftsman",
  ];
  const [currentRole, setCurrentRole] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRole((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative h-10 md:h-12 overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentRole}
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -30, opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <span className="text-xl md:text-2xl lg:text-3xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            {roles[currentRole]}
          </span>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

// ============================================================================
// MAGNETIC BUTTON
// ============================================================================
const MagneticButton = ({
  children,
  className = "",
  onClick,
  variant = "primary",
}: {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary";
}) => {
  const ref = useRef<HTMLButtonElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { damping: 20, stiffness: 300 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set((e.clientX - centerX) * 0.2);
    y.set((e.clientY - centerY) * 0.2);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      ref={ref}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className={cn(
        "relative overflow-hidden px-6 py-3 rounded-lg font-semibold text-base transition-all group",
        variant === "primary"
          ? "bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/30"
          : "border-2 border-white/30 text-white hover:border-purple-400/60 hover:bg-white/5 hover:shadow-lg hover:shadow-purple-500/20",
        className
      )}
      whileHover={{ scale: 1.05, y: -2 }}
      whileTap={{ scale: 0.95 }}
    >
      {variant === "primary" && (
        <motion.div
          className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-12"
          animate={{ translateX: ["-100%", "200%"] }}
          transition={{ duration: 2, repeat: Infinity, repeatDelay: 1, ease: "easeInOut" }}
        />
      )}

      <motion.div
        className={cn(
          "absolute inset-0 rounded-lg blur-xl -z-10",
          variant === "primary"
            ? "bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"
            : "bg-purple-500/50"
        )}
        initial={{ opacity: 0 }}
        whileHover={{ opacity: variant === "primary" ? 0.8 : 0.4 }}
        transition={{ duration: 0.3 }}
      />

      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </motion.button>
  );
};

// ============================================================================
// SOCIAL LINKS
// ============================================================================
const SocialLinks = () => {
  const socials = [
    { icon: Github, href: "https://github.com/yourusername", label: "GitHub" },
    { icon: Linkedin, href: "https://linkedin.com/in/yourusername", label: "LinkedIn" },
    { icon: Twitter, href: "https://twitter.com/yourusername", label: "Twitter" },
    { icon: Mail, href: "mailto:your.email@example.com", label: "Email" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 2.3, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="absolute left-8 top-1/2 -translate-y-1/2 z-30 hidden lg:flex flex-col gap-4"
    >
      <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/20 to-transparent" />

      {socials.map((social, i) => (
        <motion.a
          key={social.label}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 2.4 + i * 0.1, duration: 0.4 }}
          whileHover={{ scale: 1.1, x: 4 }}
          className="relative p-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 hover:border-purple-400/50 transition-all group"
          aria-label={social.label}
        >
          <social.icon size={18} className="text-gray-400 group-hover:text-white transition-colors" />
        </motion.a>
      ))}
    </motion.div>
  );
};

// ============================================================================
// SCROLL INDICATOR
// ============================================================================
const ScrollIndicator = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 2.5, duration: 0.8 }}
      className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 cursor-pointer group"
      onClick={() => {
        const nextSection = document.querySelector("#about");
        nextSection?.scrollIntoView({ behavior: "smooth" });
      }}
    >
      <span className="text-xs uppercase tracking-wider text-gray-500 group-hover:text-gray-300 transition-colors">
        Scroll
      </span>

      <div className="relative h-16 w-px bg-gradient-to-b from-gray-600 to-transparent">
        <motion.div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-primary"
          animate={{ y: [0, 48, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
    </motion.div>
  );
};

// ============================================================================
// MOUSE SPOTLIGHT EFFECT
// ============================================================================
const MouseSpotlight = () => {
  const spotlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId: number;
    const handleMouseMove = (e: MouseEvent) => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        if (spotlightRef.current) {
          spotlightRef.current.style.setProperty('--mouse-x', `${e.clientX}px`);
          spotlightRef.current.style.setProperty('--mouse-y', `${e.clientY}px`);
        }
      });
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={spotlightRef}
      className="pointer-events-none fixed inset-0 z-20 opacity-60 hidden lg:block"
      style={{
        background: `radial-gradient(500px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(59, 130, 246, 0.08), transparent 40%)`,
      }}
    />
  );
};

// ============================================================================
// FLOATING BADGE
// ============================================================================
const FloatingBadge = () => {
  const text = "Available for hire";

  return (
    <motion.div
      initial={{ opacity: 0, x: 50, rotate: 5 }}
      animate={{ opacity: 1, x: 0, rotate: 0 }}
      transition={{ delay: 2.5, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="absolute top-32 right-8 lg:right-32 hidden md:block z-20"
    >
      {/* Animated glow behind */}
      <motion.div
        className="absolute inset-0 rounded-full bg-green-500/30 blur-xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="relative px-5 py-2.5 rounded-full bg-green-500/10 border border-green-500/40 backdrop-blur-md cursor-pointer group overflow-hidden"
        animate={{
          y: [0, -6, 0],
        }}
        transition={{
          duration: 2.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        {/* Shimmer effect */}
        <motion.div
          className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-green-400/20 to-transparent skew-x-12"
          animate={{ translateX: ["-100%", "200%"] }}
          transition={{
            duration: 3,
            repeat: Infinity,
            repeatDelay: 2,
            ease: "easeInOut",
          }}
        />

        <span className="relative text-sm font-semibold text-green-400 flex items-center gap-2">
          {/* Animated dot */}
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-400" />
          </span>

          {/* Wave text animation */}
          <span className="flex">
            {text.split("").map((char, i) => (
              <motion.span
                key={i}
                animate={{
                  y: [0, -3, 0],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  delay: i * 0.05,
                  ease: "easeInOut",
                }}
                className={char === " " ? "w-1" : ""}
              >
                {char}
              </motion.span>
            ))}
          </span>
        </span>
      </motion.div>
    </motion.div>
  );
};

// ============================================================================
// MAIN HERO COMPONENT
// ============================================================================
export const Hero = ({ data }: { data?: any }) => {
  const [hasLoaded, setHasLoaded] = useState(false);

  // Use database data with fallback to hardcoded values
  const headline = data?.headline || "Mathias HENRY";
  const subtext = data?.subtext || "I craft digital experiences that blend beautiful design with powerful code.";
  const ctaText = data?.cta_text || data?.ctaText || "View My Work";
  const ctaLink = data?.cta_link || data?.ctaLink || "#projects";

  useEffect(() => {
    setHasLoaded(true);
  }, []);

  const scrollToProjects = () => {
    const projectsSection = document.querySelector(ctaLink.startsWith('#') ? ctaLink : "#projects");
    projectsSection?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToContact = () => {
    const contactSection = document.querySelector("#contact");
    contactSection?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen w-full overflow-hidden bg-background flex items-center justify-center pt-24"
    >
      {/* 3D Futuristic Scene Background */}
      <div className="absolute inset-0 -z-10">
        <FuturisticScene />
      </div>

      {/* CSS Background overlay */}
      <div className="absolute inset-0 pointer-events-none">
        <GridBackground />
      </div>

      {/* Mouse Spotlight */}
      <MouseSpotlight />

      {/* Social Links */}
      <SocialLinks />

      {/* Floating Badge */}
      <FloatingBadge />

      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          className="flex flex-col items-center justify-center text-center space-y-6 relative"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Subtle container glow */}
          <div className="absolute -inset-4 md:-inset-8 rounded-3xl bg-gradient-to-r from-blue-500/5 via-purple-500/5 to-pink-500/5 blur-2xl -z-10" />

          {/* Greeting */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: hasLoaded ? 1 : 0, y: hasLoaded ? 0 : 20 }}
            transition={{ delay: 0.3, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="text-sm md:text-base uppercase tracking-[0.3em] text-gray-light font-medium"
          >
            Hi, I'm
          </motion.div>

          {/* Name with Scramble Effect */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: hasLoaded ? 1 : 0, scale: hasLoaded ? 1 : 0.95 }}
            transition={{ delay: 0.5, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight leading-none">
              {hasLoaded ? (
                <ScrambleText
                  text={headline}
                  delay={500}
                  className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient"
                />
              ) : (
                <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient">
                  {headline}
                </span>
              )}
            </h1>

            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/30 via-purple-500/30 to-pink-500/30 blur-3xl opacity-50 -z-10" />
          </motion.div>

          {/* Rotating Roles */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: hasLoaded ? 1 : 0 }}
            transition={{ delay: 1.4, duration: 0.8 }}
            className="mt-4"
          >
            <RotatingRoles />
          </motion.div>

          {/* Tagline with typewriter effect */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: hasLoaded ? 1 : 0, y: hasLoaded ? 0 : 20 }}
            transition={{ delay: 1.8, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="text-base md:text-lg lg:text-xl text-gray-300 max-w-2xl leading-relaxed"
          >
            <TypewriterText
              text={subtext}
              delay={2000}
            />
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: hasLoaded ? 1 : 0, y: hasLoaded ? 0 : 30 }}
            transition={{ delay: 2.0, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col sm:flex-row items-center gap-4 pt-4"
          >
            <MagneticButton variant="primary" onClick={scrollToProjects}>
              {ctaText}
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </MagneticButton>

            <MagneticButton variant="secondary" onClick={scrollToContact}>
              <Mail size={18} />
              Get In Touch
            </MagneticButton>
          </motion.div>

          {/* Tech Stack Pills */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: hasLoaded ? 1 : 0, y: hasLoaded ? 0 : 20 }}
            transition={{ delay: 2.2, duration: 0.8 }}
            className="flex flex-wrap items-center justify-center gap-2 pt-6"
          >
            {["React", "TypeScript", "Next.js", "Node.js", "Tailwind"].map((tech, i) => (
              <motion.div
                key={tech}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 2.3 + i * 0.08, duration: 0.4, ease: [0.34, 1.56, 0.64, 1] }}
                whileHover={{ scale: 1.05, y: -2 }}
                className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-gray-400 hover:text-white hover:border-purple-400/40 hover:bg-white/10 transition-all cursor-default"
              >
                {tech}
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <ScrollIndicator />

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent pointer-events-none" />
    </section>
  );
};
