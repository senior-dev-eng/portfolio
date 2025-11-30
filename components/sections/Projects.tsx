"use client";

import React, { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ExternalLink, Github, X, ArrowUpRight, Users, Zap, Shield } from "lucide-react";

// ============================================================================
// TYPES
// ============================================================================
interface Project {
  id: number | string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  role: string;
  impact: string[];
  tags: string[];
  liveUrl?: string;
  live_url?: string;
  githubUrl?: string;
  github_url?: string;
  featured?: boolean;
  gradient: string;
}

// ============================================================================
// PROJECT DATA (Fallback - used if database is empty)
// ============================================================================
const fallbackProjects: Project[] = [
  {
    id: 1,
    title: "E-Commerce Platform",
    subtitle: "Full-stack e-commerce solution",
    description: "A comprehensive e-commerce platform with real-time inventory management, secure payment processing, and an intuitive admin dashboard. Built for scale with 10k+ daily active users.",
    image: "/projects/ecommerce.png",
    role: "Lead Full-Stack Developer",
    impact: ["10k+ users", "99.9% uptime", "50% faster checkout"],
    tags: ["Next.js", "Node.js", "MongoDB", "Stripe"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
    featured: true,
    gradient: "from-blue-500 to-cyan-400",
  },
  {
    id: 2,
    title: "Security Scanner",
    subtitle: "Automated vulnerability assessment",
    description: "Enterprise-grade security scanning tool that identifies vulnerabilities in web applications and generates detailed compliance reports.",
    image: "/projects/security.png",
    role: "Security Engineer",
    impact: ["500+ scans/day", "OWASP compliant", "Zero false positives"],
    tags: ["Python", "Django", "Nmap", "Docker"],
    githubUrl: "https://github.com",
    featured: true,
    gradient: "from-red-500 to-orange-400",
  },
  {
    id: 3,
    title: "AI Task Manager",
    subtitle: "Smart productivity app",
    description: "Intelligent task management with ML-powered priority suggestions and natural language processing for seamless task creation.",
    image: "/projects/taskmanager.png",
    role: "Full-Stack Developer",
    impact: ["5k+ downloads", "4.8★ rating", "30% productivity boost"],
    tags: ["React", "Python", "TensorFlow", "PostgreSQL"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    id: 4,
    title: "Real Estate Dashboard",
    subtitle: "Property analytics platform",
    description: "Powerful dashboard for real estate professionals with market analytics, client management, and automated reporting.",
    image: "/projects/realestate.png",
    role: "Frontend Developer",
    impact: ["200+ agents", "$2M+ transactions", "Real-time data"],
    tags: ["Vue.js", "Express", "MongoDB", "Chart.js"],
    liveUrl: "https://example.com",
    gradient: "from-emerald-500 to-teal-400",
  },
  {
    id: 5,
    title: "Fitness Tracking App",
    subtitle: "Health & wellness mobile app",
    description: "Comprehensive fitness application with workout tracking, nutrition logging, and wearable device integration.",
    image: "/projects/fitness.png",
    role: "Mobile Developer",
    impact: ["15k+ users", "HealthKit sync", "Custom workouts"],
    tags: ["React Native", "Firebase", "Redux"],
    liveUrl: "https://example.com",
    gradient: "from-amber-500 to-orange-500",
  },
  {
    id: 6,
    title: "Social Analytics",
    subtitle: "Multi-platform insights",
    description: "Analytics tool aggregating data from multiple social platforms with sentiment analysis and competitor tracking.",
    image: "/projects/analytics.png",
    role: "Backend Developer",
    impact: ["1M+ data points", "Real-time sync", "Custom reports"],
    tags: ["React", "Node.js", "Redis", "D3.js"],
    liveUrl: "https://example.com",
    gradient: "from-indigo-500 to-purple-500",
  },
];

// Normalize database project to match component interface
function normalizeProject(dbProject: any): Project {
  return {
    id: dbProject.id,
    title: dbProject.title,
    subtitle: dbProject.subtitle,
    description: dbProject.description,
    image: dbProject.image || "/projects/placeholder.png",
    role: dbProject.role,
    impact: dbProject.impact || [],
    tags: dbProject.tags || [],
    liveUrl: dbProject.live_url || dbProject.liveUrl,
    githubUrl: dbProject.github_url || dbProject.githubUrl,
    featured: dbProject.featured || false,
    gradient: dbProject.gradient || "from-blue-500 to-cyan-400",
  };
}


// ============================================================================
// FEATURED PROJECT CARD (Large)
// ============================================================================
const FeaturedProject = ({
  project,
  onClick,
  reversed = false,
}: {
  project: Project;
  onClick: () => void;
  reversed?: boolean;
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      onClick={onClick}
      className="relative group cursor-pointer md:col-span-2"
    >
      {/* Glow */}
      <div className={`absolute -inset-1 bg-gradient-to-r ${project.gradient} rounded-3xl blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-500`} />

      {/* Card */}
      <div className="relative h-full rounded-3xl bg-[#0a0a0a] border border-white/[0.08] overflow-hidden">
        <div className={`grid md:grid-cols-2 h-full ${reversed ? "md:grid-flow-dense" : ""}`}>
          {/* Image Side */}
          <div className={`relative aspect-[4/3] md:aspect-auto bg-gradient-to-br ${project.gradient} overflow-hidden ${reversed ? "md:col-start-2" : ""}`}>
            <div className="absolute inset-0 bg-black/20" />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-[150px] font-black text-white/10">
                {project.title.charAt(0)}
              </span>
            </div>
            {/* Role Badge */}
            <div className={`absolute top-6 ${reversed ? "right-6" : "left-6"}`}>
              <span className="px-4 py-2 rounded-full bg-black/30 backdrop-blur-sm text-sm font-semibold text-white border border-white/20">
                {project.role}
              </span>
            </div>
          </div>

          {/* Content Side */}
          <div className={`p-8 md:p-10 flex flex-col justify-center ${reversed ? "md:col-start-1 md:row-start-1" : ""}`}>
            <div className="mb-4">
              <p className="text-sm text-gray-400 mb-2">{project.subtitle}</p>
              <h3 className="text-2xl md:text-3xl font-black text-white mb-4 group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 group-hover:bg-clip-text group-hover:text-transparent transition-all">
                {project.title}
              </h3>
              <p className="text-gray-400 leading-relaxed mb-6">
                {project.description}
              </p>
            </div>

            {/* Impact Stats */}
            <div className="flex flex-wrap gap-3 mb-6">
              {project.impact.map((stat) => (
                <span
                  key={stat}
                  className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-sm font-medium text-white"
                >
                  {stat}
                </span>
              ))}
            </div>

            {/* Tech Stack */}
            <div className="flex flex-wrap gap-2 mb-6">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full bg-white/[0.03] border border-white/[0.05] text-xs font-medium text-gray-400"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Links */}
            <div className="flex items-center gap-3">
              {project.liveUrl && (
                <motion.a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r ${project.gradient} text-white text-sm font-semibold`}
                >
                  <ExternalLink size={16} />
                  Live Demo
                </motion.a>
              )}
              {project.githubUrl && (
                <motion.a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm font-semibold hover:bg-white/10 transition-colors"
                >
                  <Github size={16} />
                  Code
                </motion.a>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// ============================================================================
// PROJECT CARD (Small)
// ============================================================================
const ProjectCard = ({
  project,
  delay,
  onClick,
}: {
  project: Project;
  delay: number;
  onClick: () => void;
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ delay, duration: 0.5 }}
      whileHover={{ y: -8 }}
      onClick={onClick}
      className="relative group cursor-pointer"
    >
      {/* Glow */}
      <div className={`absolute -inset-0.5 bg-gradient-to-r ${project.gradient} rounded-2xl blur-lg opacity-0 group-hover:opacity-25 transition-opacity duration-500`} />

      {/* Card */}
      <div className="relative h-full rounded-2xl bg-[#0a0a0a] border border-white/[0.08] overflow-hidden">
        {/* Image */}
        <div className={`relative aspect-[16/10] bg-gradient-to-br ${project.gradient}`}>
          <div className="absolute inset-0 bg-black/30" />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-6xl font-black text-white/20">
              {project.title.charAt(0)}
            </span>
          </div>

          {/* Hover overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            className="absolute inset-0 bg-black/60 flex items-center justify-center gap-3"
          >
            {project.liveUrl && (
              <motion.a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                whileHover={{ scale: 1.1 }}
                className="p-3 rounded-full bg-white/10 backdrop-blur-sm border border-white/20"
              >
                <ExternalLink size={20} className="text-white" />
              </motion.a>
            )}
            {project.githubUrl && (
              <motion.a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                whileHover={{ scale: 1.1 }}
                className="p-3 rounded-full bg-white/10 backdrop-blur-sm border border-white/20"
              >
                <Github size={20} className="text-white" />
              </motion.a>
            )}
          </motion.div>
        </div>

        {/* Content */}
        <div className="p-5">
          <p className="text-xs text-gray-500 mb-1">{project.role}</p>
          <h4 className="text-lg font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 group-hover:bg-clip-text transition-all">
            {project.title}
          </h4>
          <p className="text-sm text-gray-400 mb-4 line-clamp-2">
            {project.subtitle}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5">
            {project.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 rounded-md bg-white/[0.03] text-xs text-gray-500"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// ============================================================================
// PROJECT MODAL
// ============================================================================
const ProjectModal = ({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.95, y: 20 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#0a0a0a] border border-white/10"
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
        >
          <X size={20} className="text-white" />
        </button>

        {/* Image */}
        <div className={`relative aspect-video bg-gradient-to-br ${project.gradient}`}>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-[120px] font-black text-white/10">
              {project.title.charAt(0)}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-8">
          <span className={`inline-block px-3 py-1 rounded-full bg-gradient-to-r ${project.gradient} text-xs font-bold text-white mb-4`}>
            {project.role}
          </span>

          <h2 className="text-3xl font-black text-white mb-2">{project.title}</h2>
          <p className="text-gray-400 mb-6">{project.description}</p>

          {/* Impact */}
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-3">Impact</h3>
            <div className="flex flex-wrap gap-2">
              {project.impact.map((stat) => (
                <span key={stat} className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-sm font-medium text-white">
                  {stat}
                </span>
              ))}
            </div>
          </div>

          {/* Tech */}
          <div className="mb-8">
            <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-3">Technologies</h3>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span key={tag} className="px-3 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.05] text-sm text-gray-400">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className="flex gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r ${project.gradient} text-white font-semibold`}
              >
                <ExternalLink size={18} />
                View Live
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-white font-semibold hover:bg-white/10 transition-colors"
              >
                <Github size={18} />
                Source Code
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

// ============================================================================
// MAIN PROJECTS COMPONENT
// ============================================================================
export const Projects = ({ data }: { data?: any[] }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Use database data if available, otherwise use fallback
  const projects = data && data.length > 0
    ? data.map(normalizeProject)
    : fallbackProjects;

  const featuredProjects = projects.filter((p) => p.featured);
  const otherProjects = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="relative w-full bg-background py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 -left-32 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-32 w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm text-gray-400 mb-6">
            Portfolio
          </span>
          <h2 className="text-4xl md:text-5xl font-black mb-4">
            <span className="text-white">Featured </span>
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A selection of projects I've worked on, showcasing my skills in full-stack development and cybersecurity.
          </p>
        </motion.div>

        {/* Featured Projects */}
        <div className="grid md:grid-cols-2 gap-6 mb-8 max-w-6xl mx-auto">
          {featuredProjects.map((project, index) => (
            <FeaturedProject
              key={project.id}
              project={project}
              onClick={() => setSelectedProject(project)}
              reversed={index === 1}
            />
          ))}
        </div>

        {/* Other Projects */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto">
          {otherProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              delay={0.1 + index * 0.05}
              onClick={() => setSelectedProject(project)}
            />
          ))}
        </div>

        {/* View More */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.5 }}
          className="text-center mt-12"
        >
          <motion.a
            href="https://github.com/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-white font-medium hover:bg-white/10 transition-colors"
          >
            View All Projects
            <ArrowUpRight size={18} />
          </motion.a>
        </motion.div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
};
