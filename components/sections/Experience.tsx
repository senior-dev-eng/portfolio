"use client";

import React, { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { Briefcase, GraduationCap, Code, Award, Rocket, Zap } from "lucide-react";

// ============================================================================
// TYPES
// ============================================================================
interface ExperienceItem {
  id: number;
  year: string;
  title: string;
  company: string;
  type: "work" | "education" | "achievement";
  description: string;
  skills: string[];
  icon: any;
}

// ============================================================================
// EXPERIENCE DATA
// ============================================================================
const experiences: ExperienceItem[] = [
  {
    id: 1,
    year: "2023 - Present",
    title: "Computer Science Student",
    company: "University",
    type: "education",
    description: "Currently pursuing a degree in Computer Science while building real-world projects and gaining hands-on experience in software development, cybersecurity, and web technologies.",
    skills: ["Data Structures", "Algorithms", "Software Engineering", "Database Systems"],
    icon: GraduationCap,
  },
  {
    id: 2,
    year: "2024 - Present",
    title: "Freelance Full-Stack Developer",
    company: "Self-Employed",
    type: "work",
    description: "Building custom web applications for clients, specializing in modern JavaScript frameworks and responsive design. Delivered multiple successful projects with focus on performance and user experience.",
    skills: ["React", "Next.js", "Node.js", "TypeScript", "MongoDB"],
    icon: Code,
  },
  {
    id: 3,
    year: "2024",
    title: "Cybersecurity Enthusiast",
    company: "Self-Learning",
    type: "achievement",
    description: "Developed expertise in ethical hacking and penetration testing. Completed various security challenges and CTF competitions, focusing on web application security and vulnerability assessment.",
    skills: ["Penetration Testing", "OWASP", "Burp Suite", "Metasploit"],
    icon: Award,
  },
  {
    id: 4,
    year: "2023",
    title: "Started Tech Journey",
    company: "Self-Taught",
    type: "achievement",
    description: "Began learning programming with HTML, CSS, and JavaScript. Built first portfolio website and discovered passion for web development and problem-solving through code.",
    skills: ["HTML", "CSS", "JavaScript", "Git"],
    icon: Rocket,
  },
];

// ============================================================================
// TIMELINE ITEM COMPONENT
// ============================================================================
const TimelineItem = ({
  experience,
  index,
}: {
  experience: ExperienceItem;
  index: number;
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const isLeft = index % 2 === 0;

  const Icon = experience.icon;

  // Type-based colors
  const getTypeColor = () => {
    switch (experience.type) {
      case "work":
        return "from-blue-500 to-cyan-500";
      case "education":
        return "from-purple-500 to-pink-500";
      case "achievement":
        return "from-orange-500 to-yellow-500";
      default:
        return "from-blue-500 to-purple-500";
    }
  };

  return (
    <div ref={ref} className="relative flex items-center justify-center mb-16 md:mb-24">
      {/* Desktop Layout - Alternating sides */}
      <div className="hidden md:grid md:grid-cols-2 gap-8 w-full max-w-6xl">
        {isLeft ? (
          <>
            {/* Card on LEFT side */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
              transition={{ delay: 0.2, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="text-right"
            >
              <div className="pr-8">
                <TimelineCard experience={experience} isLeft={true} getTypeColor={getTypeColor} Icon={Icon} />
              </div>
            </motion.div>
            {/* Empty RIGHT side */}
            <div></div>
          </>
        ) : (
          <>
            {/* Empty LEFT side */}
            <div></div>
            {/* Card on RIGHT side */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
              transition={{ delay: 0.2, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="text-left"
            >
              <div className="pl-8">
                <TimelineCard experience={experience} isLeft={false} getTypeColor={getTypeColor} Icon={Icon} />
              </div>
            </motion.div>
          </>
        )}
      </div>

      {/* Mobile Layout - All on right */}
      <div className="md:hidden w-full max-w-2xl pl-12">
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
          transition={{ delay: 0.2, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <TimelineCard experience={experience} isLeft={false} getTypeColor={getTypeColor} Icon={Icon} />
        </motion.div>
      </div>

      {/* Center dot */}
      <motion.div
        initial={{ scale: 0 }}
        animate={isInView ? { scale: 1 } : { scale: 0 }}
        transition={{ delay: 0.4, duration: 0.5, type: "spring", stiffness: 200 }}
        className="absolute left-1/2 -translate-x-1/2 hidden md:block"
      >
        <div className={`w-6 h-6 rounded-full bg-gradient-to-br ${getTypeColor()} shadow-lg shadow-purple-500/50 border-4 border-background`} />
      </motion.div>

      {/* Mobile dot */}
      <motion.div
        initial={{ scale: 0 }}
        animate={isInView ? { scale: 1 } : { scale: 0 }}
        transition={{ delay: 0.4, duration: 0.5, type: "spring", stiffness: 200 }}
        className="absolute left-0 md:hidden"
      >
        <div className={`w-6 h-6 rounded-full bg-gradient-to-br ${getTypeColor()} shadow-lg shadow-purple-500/50 border-4 border-background`} />
      </motion.div>
    </div>
  );
};

// ============================================================================
// TIMELINE CARD COMPONENT
// ============================================================================
const TimelineCard = ({
  experience,
  isLeft,
  getTypeColor,
  Icon,
}: {
  experience: ExperienceItem;
  isLeft: boolean;
  getTypeColor: () => string;
  Icon: any;
}) => {
  return (
    <div className="group">
      {/* Year badge */}
      <motion.div
        whileHover={{ scale: 1.05 }}
        className={`inline-block mb-4 px-4 py-2 rounded-full bg-gradient-to-r ${getTypeColor()} text-white text-sm font-bold shadow-lg`}
      >
        {experience.year}
      </motion.div>

      {/* Card */}
      <motion.div
        whileHover={{ y: -8, scale: 1.02 }}
        className="relative p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 hover:border-purple-400/30 transition-all duration-300 shadow-lg hover:shadow-2xl hover:shadow-purple-500/20"
      >
        {/* Glow effect */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-500/0 via-purple-500/0 to-pink-500/0 opacity-0 group-hover:opacity-100 blur-xl -z-10 transition-opacity duration-300" />

        <div className={`${isLeft ? "text-right" : "text-left"}`}>
          {/* Icon */}
          <motion.div
            whileHover={{ rotate: 360, scale: 1.1 }}
            transition={{ duration: 0.6 }}
            className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${getTypeColor()} bg-opacity-20 border border-white/20 mb-4`}
          >
            <Icon size={24} className="text-white" />
          </motion.div>

          {/* Title */}
          <h3 className="text-xl md:text-2xl font-black text-white mb-2 group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 group-hover:bg-clip-text group-hover:text-transparent transition-all">
            {experience.title}
          </h3>

          {/* Company */}
          <p className="text-purple-400 font-semibold mb-3">{experience.company}</p>

          {/* Description */}
          <p className="text-gray-300 text-sm leading-relaxed mb-4">
            {experience.description}
          </p>

          {/* Skills */}
          <div className={`flex flex-wrap gap-2 ${isLeft ? "justify-end" : "justify-start"}`}>
            {experience.skills.map((skill, idx) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.05 }}
                whileHover={{ scale: 1.1, y: -2 }}
                className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-gray-400 hover:text-white hover:border-purple-400/30 transition-all cursor-default"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

// ============================================================================
// MAIN EXPERIENCE COMPONENT
// ============================================================================
export const Experience = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const containerRef = useRef<HTMLDivElement>(null);

  // Scroll progress for timeline line
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      id="experience"
      ref={containerRef}
      className="relative min-h-screen w-full bg-background py-20 md:py-32 overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 -left-64 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 -right-64 w-[600px] h-[600px] bg-purple-500/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16 md:mb-24"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="inline-block mb-4"
          >
            <span className="text-sm uppercase tracking-[0.3em] text-gray-400 font-medium">
              My Journey
            </span>
          </motion.div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6">
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Experience & Education
            </span>
          </h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed"
          >
            From starting my tech journey in 2023 to building real-world projects while pursuing my degree.
          </motion.p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line - Desktop */}
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-white/10 -translate-x-1/2 hidden md:block">
            <motion.div
              style={{ height: lineHeight }}
              className="w-full bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500 origin-top"
            />
          </div>

          {/* Vertical line - Mobile */}
          <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-white/10 md:hidden">
            <motion.div
              style={{ height: lineHeight }}
              className="w-full bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500 origin-top"
            />
          </div>

          {/* Timeline items */}
          <div className="relative">
            {experiences.map((experience, index) => (
              <TimelineItem key={experience.id} experience={experience} index={index} />
            ))}
          </div>

          {/* End marker */}
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 0.5, type: "spring" }}
            className="flex justify-center"
          >
            <div className="relative">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 flex items-center justify-center shadow-lg shadow-purple-500/50">
                <Zap size={24} className="text-white" />
              </div>
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 opacity-30 blur-xl"
              />
            </div>
          </motion.div>

          {/* Continue learning message */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-center mt-8"
          >
            <p className="text-gray-400 text-lg font-medium">
              The journey continues...
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
