"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  // Frontend
  Code2,
  Palette,
  Layers,
  Zap,
  Globe,
  Layout,
  // Backend
  Server,
  Database,
  Cloud,
  HardDrive,
  Cpu,
  // DevOps
  Container,
  GitBranch,
  Terminal,
  Settings,
  // Security
  Shield,
  Lock,
  Bug,
  Search,
  Wifi,
  Key,
  type LucideIcon,
} from "lucide-react";

// ============================================================================
// ICON MAPPING
// ============================================================================
const iconMap: Record<string, LucideIcon> = {
  // Frontend
  React: Code2,
  "Next.js": Zap,
  TypeScript: Layers,
  Tailwind: Palette,
  JavaScript: Code2,
  "HTML/CSS": Globe,
  "Vue.js": Layout,
  // Backend
  "Node.js": Server,
  Python: Terminal,
  MongoDB: Database,
  PostgreSQL: HardDrive,
  Express: Server,
  GraphQL: Cloud,
  Redis: Cpu,
  Firebase: Cloud,
  // DevOps
  Docker: Container,
  AWS: Cloud,
  Git: GitBranch,
  Linux: Terminal,
  "CI/CD": Settings,
  Nginx: Server,
  Vercel: Zap,
  Kubernetes: Container,
  // Security
  "Pen Testing": Shield,
  OWASP: Lock,
  "Burp Suite": Bug,
  Metasploit: Terminal,
  Wireshark: Wifi,
  "Kali Linux": Terminal,
  Encryption: Key,
  "Network Security": Wifi,
  Nmap: Search,
};

// ============================================================================
// SKILL ITEM WITH ICON
// ============================================================================
const SkillItem = ({
  name,
  delay,
}: {
  name: string;
  delay: number;
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-30px" });
  const Icon = iconMap[name] || Code2;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
      transition={{ delay, duration: 0.4 }}
      whileHover={{ scale: 1.1, y: -4 }}
      className="flex flex-col items-center gap-2 p-3 rounded-xl bg-white/[0.03] border border-white/[0.05] hover:bg-white/[0.08] hover:border-white/[0.15] transition-all cursor-default group"
    >
      <Icon className="w-7 h-7 text-gray-400 group-hover:text-white transition-colors" />
      <span className="text-xs font-medium text-gray-500 group-hover:text-gray-300 transition-colors text-center">
        {name}
      </span>
    </motion.div>
  );
};

// ============================================================================
// FEATURED SKILL CARD
// ============================================================================
const FeaturedCard = ({
  title,
  description,
  skills,
  gradient,
  delay,
}: {
  title: string;
  description: string;
  skills: string[];
  gradient: string;
  delay: number;
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ delay, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8 }}
      className="relative group md:col-span-2 md:row-span-2"
    >
      {/* Glow */}
      <div
        className={`absolute -inset-1 bg-gradient-to-r ${gradient} rounded-3xl blur-xl opacity-0 group-hover:opacity-25 transition-opacity duration-500`}
      />

      {/* Card */}
      <div className="relative h-full p-8 rounded-3xl bg-[#0a0a0a] border border-white/[0.08] overflow-hidden">
        {/* Background gradient */}
        <div
          className={`absolute -top-20 -right-20 w-72 h-72 bg-gradient-to-br ${gradient} opacity-[0.07] blur-3xl`}
        />

        <div className="relative z-10 h-full flex flex-col">
          {/* Badge */}
          <div
            className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r ${gradient} w-fit mb-5`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
            <span className="text-xs font-bold text-white uppercase tracking-wider">
              Core Expertise
            </span>
          </div>

          {/* Title */}
          <h3 className="text-2xl md:text-3xl font-black text-white mb-3">
            {title}
          </h3>

          {/* Description */}
          <p className="text-gray-400 text-sm mb-6 max-w-sm">{description}</p>

          {/* Skills Grid */}
          <div className="grid grid-cols-3 gap-3 mt-auto">
            {skills.map((skill, i) => (
              <SkillItem key={skill} name={skill} delay={delay + 0.1 + i * 0.05} />
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// ============================================================================
// SMALL SKILL CARD
// ============================================================================
const SkillCard = ({
  title,
  skills,
  gradient,
  delay,
}: {
  title: string;
  skills: string[];
  gradient: string;
  delay: number;
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ delay, duration: 0.5 }}
      whileHover={{ y: -6 }}
      className="relative group"
    >
      {/* Glow */}
      <div
        className={`absolute -inset-0.5 bg-gradient-to-r ${gradient} rounded-2xl blur-lg opacity-0 group-hover:opacity-30 transition-opacity duration-500`}
      />

      {/* Card */}
      <div className="relative h-full p-5 rounded-2xl bg-[#0a0a0a] border border-white/[0.08] overflow-hidden">
        <div
          className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${gradient} opacity-[0.05] blur-2xl`}
        />

        <div className="relative z-10">
          <h4
            className={`text-lg font-bold mb-4 bg-gradient-to-r ${gradient} bg-clip-text text-transparent`}
          >
            {title}
          </h4>

          <div className="grid grid-cols-2 gap-2">
            {skills.map((skill, i) => (
              <SkillItem key={skill} name={skill} delay={delay + 0.05 + i * 0.03} />
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// ============================================================================
// STAT CARD
// ============================================================================
const StatCard = ({
  number,
  label,
  delay,
}: {
  number: string;
  label: string;
  delay: number;
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
      transition={{ delay, duration: 0.4 }}
      whileHover={{ scale: 1.05 }}
      className="p-5 rounded-2xl bg-[#0a0a0a] border border-white/[0.08] text-center"
    >
      <div className="text-3xl font-black bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-1">
        {number}
      </div>
      <div className="text-xs text-gray-500 font-medium uppercase tracking-wider">
        {label}
      </div>
    </motion.div>
  );
};

// ============================================================================
// MAIN SKILLS COMPONENT
// ============================================================================
export const Skills = ({ data }: { data?: any[] }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  // Group tech stack by category
  const groupedSkills = data?.reduce((acc: any, tech: any) => {
    const category = tech.category || 'Other';
    if (!acc[category]) acc[category] = [];
    acc[category].push(tech.name);
    return acc;
  }, {}) || {};

  // Fallback data if database is empty
  const hasDatabaseData = data && data.length > 0;

  return (
    <section
      id="skills"
      className="relative w-full bg-background py-24 md:py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-0 w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-0 w-[400px] h-[400px] bg-purple-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          className="text-center mb-14"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm text-gray-400 mb-6">
            Technologies
          </span>
          <h2 className="text-4xl md:text-5xl font-black">
            <span className="text-white">My </span>
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Tech Stack
            </span>
          </h2>
        </motion.div>

        {/* Bento Grid */}
        {hasDatabaseData ? (
          // Dynamic layout from database
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 max-w-6xl mx-auto">
            {/* Frontend - Featured if exists */}
            {groupedSkills.Frontend && groupedSkills.Frontend.length > 0 && (
              <FeaturedCard
                title="Frontend Development"
                description="Building beautiful and responsive user interfaces with modern frameworks."
                skills={groupedSkills.Frontend.slice(0, 6)}
                gradient="from-purple-500 to-pink-500"
                delay={0.1}
              />
            )}

            {/* Backend */}
            {groupedSkills.Backend && groupedSkills.Backend.length > 0 && (
              <SkillCard
                title="Backend"
                skills={groupedSkills.Backend.slice(0, 4)}
                gradient="from-amber-500 to-orange-500"
                delay={0.2}
              />
            )}

            {/* Stats */}
            <div className="flex flex-col gap-4">
              <StatCard number={`${data.length}+`} label="Technologies" delay={0.25} />
              <StatCard number="5+" label="Years" delay={0.3} />
            </div>

            {/* Tools/DevOps */}
            {(groupedSkills.Tools || groupedSkills.DevOps) && (
              <SkillCard
                title={groupedSkills.DevOps ? "DevOps" : "Tools"}
                skills={(groupedSkills.DevOps || groupedSkills.Tools || []).slice(0, 4)}
                gradient="from-green-500 to-emerald-400"
                delay={0.35}
              />
            )}

            {/* Database */}
            {groupedSkills.Database && groupedSkills.Database.length > 0 && (
              <SkillCard
                title="Database"
                skills={groupedSkills.Database.slice(0, 4)}
                gradient="from-blue-500 to-cyan-400"
                delay={0.4}
              />
            )}
          </div>
        ) : (
          // Fallback static layout
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 max-w-6xl mx-auto">
            {/* Full Stack - Featured */}
            <FeaturedCard
              title="Full Stack Development"
              description="Building complete web applications from frontend to backend with modern technologies."
              skills={["React", "Next.js", "Node.js", "TypeScript", "MongoDB", "PostgreSQL"]}
              gradient="from-blue-500 to-cyan-400"
              delay={0.1}
            />

            {/* Frontend */}
            <SkillCard
              title="Frontend"
              skills={["Tailwind", "React", "Next.js", "TypeScript"]}
              gradient="from-purple-500 to-pink-500"
              delay={0.2}
            />

            {/* Stats */}
            <div className="flex flex-col gap-4">
              <StatCard number="50+" label="Projects" delay={0.25} />
              <StatCard number="5+" label="Years" delay={0.3} />
            </div>

            {/* Cybersecurity - Featured */}
            <FeaturedCard
              title="Cybersecurity"
              description="Protecting systems through penetration testing, vulnerability assessment, and security auditing."
              skills={["Pen Testing", "OWASP", "Burp Suite", "Metasploit", "Wireshark", "Kali Linux"]}
              gradient="from-red-500 to-orange-400"
              delay={0.35}
            />

            {/* Backend */}
            <SkillCard
              title="Backend"
              skills={["Node.js", "Python", "MongoDB", "PostgreSQL"]}
              gradient="from-amber-500 to-orange-500"
              delay={0.4}
            />

            {/* DevOps */}
            <SkillCard
              title="DevOps"
              skills={["Docker", "AWS", "Git", "Linux"]}
              gradient="from-green-500 to-emerald-400"
              delay={0.45}
            />
          </div>
        )}
      </div>
    </section>
  );
};
