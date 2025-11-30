"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Code2, Shield, Rocket, Users, Award, Coffee } from "lucide-react";
import Image from "next/image";
import aboutImage from "@/app/assets/about.png";

// ============================================================================
// STATS COMPONENT
// ============================================================================
const StatCard = ({
  number,
  label,
  delay
}: {
  number: string;
  label: string;
  delay: number;
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ delay, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="relative group"
    >
      <div className="relative p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 hover:border-purple-400/30 transition-all duration-300">
        {/* Glow effect on hover */}
        <motion.div
          className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-500/0 to-purple-500/0 group-hover:from-blue-500/10 group-hover:to-purple-500/10 transition-all duration-300"
        />

        <div className="relative z-10">
          <motion.div
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : { scale: 0 }}
            transition={{ delay: delay + 0.2, duration: 0.5, type: "spring" }}
            className="text-4xl md:text-5xl font-black bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-2"
          >
            {number}
          </motion.div>
          <div className="text-sm md:text-base text-gray-400 font-medium">
            {label}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// ============================================================================
// SKILL CARD COMPONENT
// ============================================================================
const SkillCard = ({
  icon: Icon,
  title,
  description,
  delay,
}: {
  icon: any;
  title: string;
  description: string;
  delay: number;
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ delay, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8 }}
      className="relative group"
    >
      <div className="relative h-full p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 hover:border-purple-400/30 transition-all duration-300">
        {/* Gradient glow on hover */}
        <motion.div
          className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-500/0 via-purple-500/0 to-pink-500/0 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-300"
          initial={{ opacity: 0 }}
        />

        <div className="relative z-10">
          {/* Icon */}
          <motion.div
            whileHover={{ rotate: 360, scale: 1.1 }}
            transition={{ duration: 0.6 }}
            className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-purple-400/30 flex items-center justify-center mb-4 group-hover:shadow-lg group-hover:shadow-purple-500/20 transition-all"
          >
            <Icon size={28} className="text-purple-400" />
          </motion.div>

          {/* Title */}
          <h3 className="text-xl font-bold text-white mb-2 group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 group-hover:bg-clip-text group-hover:text-transparent transition-all">
            {title}
          </h3>

          {/* Description */}
          <p className="text-gray-400 text-sm leading-relaxed">
            {description}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

// ============================================================================
// MAIN ABOUT COMPONENT
// ============================================================================
export const About = ({ data }: { data?: any }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  // Use database data with fallback
  const journeyText = data?.journey_text || data?.journeyText || `
    <p>Hey there! I'm <strong>Mathias Henry</strong>, a passionate Full-Stack Developer and Cybersecurity Enthusiast who transforms complex challenges into elegant digital solutions.</p>
    
    <p>My journey into tech started with a simple curiosity about how things work behind the scenes. That curiosity evolved into a deep passion for building secure, scalable, and user-centric applications that make a real difference. With over 5 years of hands-on experience, I've mastered the art of bridging the gap between stunning frontend experiences and robust backend architectures.</p>
    
    <p>What sets me apart? I don't just write code—I craft experiences. Whether I'm developing a sleek web application with React and Next.js, conducting penetration tests to fortify security, or optimizing performance to shave milliseconds off load times, I approach every project with the same level of dedication and attention to detail.</p>
    
    <p>I thrive in the intersection of creativity and logic, where beautiful design meets bulletproof functionality. My dual expertise in development and cybersecurity gives me a unique perspective: I build applications that are not only powerful and intuitive but also secure by design.</p>
    
    <p>When I'm not coding, you'll find me exploring the latest tech trends, contributing to open-source projects, or sharing knowledge with the developer community. I believe in continuous learning and staying ahead of the curve in this ever-evolving tech landscape.</p>
    
    <p>Let's build something amazing together—something that's not just functional, but exceptional.</p>
  `;

  const stats = [
    { number: data?.years_experience || "5+", label: "Years Experience" },
    { number: data?.projects_completed || "50+", label: "Projects Completed" },
    { number: data?.happy_clients || "30+", label: "Happy Clients" },
    { number: data?.satisfaction_rate || "100%", label: "Satisfaction Rate" },
  ];

  // Use database skills if available, otherwise use fallback
  const skills = data?.skills && Array.isArray(data.skills) && data.skills.length > 0
    ? data.skills.map((skill: any) => ({
      icon: skill.icon === '🎨' ? Code2 : skill.icon === '🛡️' ? Shield : skill.icon === '🚀' ? Rocket : skill.icon === '👥' ? Users : skill.icon === '🏆' ? Award : Coffee,
      title: skill.title,
      description: skill.description,
    }))
    : [
      {
        icon: Code2,
        title: "Full-Stack Development",
        description: "Building scalable web applications with modern technologies like React, Next.js, Node.js, and TypeScript.",
      },
      {
        icon: Shield,
        title: "Penetration Testing",
        description: "Identifying security vulnerabilities through ethical hacking, network analysis, and comprehensive security assessments.",
      },
      {
        icon: Rocket,
        title: "Performance Optimization",
        description: "Ensuring lightning-fast load times and smooth interactions through code optimization and best practices.",
      },
      {
        icon: Users,
        title: "Team Collaboration",
        description: "Working effectively with cross-functional teams using Agile methodologies and modern dev tools.",
      },
      {
        icon: Award,
        title: "Problem Solving",
        description: "Tackling complex challenges with creative solutions and a detail-oriented approach.",
      },
      {
        icon: Coffee,
        title: "Continuous Learning",
        description: "Staying current with the latest technologies and industry trends to deliver cutting-edge solutions.",
      },
    ];

  return (
    <section
      id="about"
      className="relative min-h-screen w-full bg-background py-20 md:py-32 overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-48 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-48 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16 md:mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="inline-block mb-4"
          >
            <span className="text-sm uppercase tracking-[0.3em] text-gray-400 font-medium">
              Get to know me
            </span>
          </motion.div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6">
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              About Me
            </span>
          </h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed"
          >
            I'm a passionate developer who loves turning ideas into reality through clean code and beautiful design.
          </motion.p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-20">
          {stats.map((stat, index) => (
            <StatCard
              key={stat.label}
              number={stat.number}
              label={stat.label}
              delay={0.6 + index * 0.1}
            />
          ))}
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 mb-20">
          {/* Left Column - Story */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ delay: 0.8, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-6">
              My Journey
            </h3>

            <div className="space-y-4 text-gray-300 leading-relaxed">
              <div dangerouslySetInnerHTML={{ __html: journeyText }} />
            </div>

            {/* CTA Button */}
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 mt-8 px-6 py-3 rounded-lg bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white font-semibold shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 transition-all group"
            >
              Let's Work Together
              <motion.span
                animate={{ x: [0, 4, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                →
              </motion.span>
            </motion.a>
          </motion.div>

          {/* Right Column - Image/Visual */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ delay: 1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full flex items-center justify-center min-h-[600px] lg:min-h-[700px]"
          >
            {/* Profile Image */}
            <div className="relative w-full max-w-md min-h-[600px] lg:min-h-[700px]">
              <Image
                src={aboutImage}
                alt="Mathias Henry - Full Stack Developer"
                fill
                className="object-contain object-center"
                priority
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            </div>
          </motion.div>
        </div>

        {/* Skills Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ delay: 1.2, duration: 0.6 }}
        >
          <h3 className="text-3xl md:text-4xl font-bold text-center mb-12">
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              What I Do Best
            </span>
          </h3>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((skill: any, index: number) => (
              <SkillCard
                key={skill.title}
                icon={skill.icon}
                title={skill.title}
                description={skill.description}
                delay={1.4 + index * 0.1}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
