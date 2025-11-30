"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Quote, Star } from "lucide-react";

// ============================================================================
// TYPES
// ============================================================================
interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  text: string;
  rating: number;
}

// ============================================================================
// TESTIMONIALS DATA
// ============================================================================
const fallbackTestimonials: Testimonial[] = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "CEO",
    company: "TechStart Inc.",
    rating: 5,
    text: "Mathias transformed our vision into a stunning, high-performance web application. His attention to detail and technical expertise are exceptional.",
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "Product Manager",
    company: "Digital Solutions",
    rating: 5,
    text: "Exceptional work! Delivered ahead of schedule with outstanding quality. His problem-solving skills made the entire process seamless.",
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    role: "Marketing Director",
    company: "Creative Agency",
    rating: 5,
    text: "The website exceeded all expectations. Visually stunning with top-notch performance and user experience. A true professional!",
  },
  {
    id: 4,
    name: "David Thompson",
    role: "Founder",
    company: "StartupHub",
    rating: 5,
    text: "Brought our complex requirements to life with elegant solutions. His expertise in both frontend and backend is impressive.",
  },
  {
    id: 5,
    name: "Lisa Anderson",
    role: "CTO",
    company: "InnovateTech",
    rating: 5,
    text: "Outstanding developer with a keen eye for design. Writes clean, maintainable code and understands the business perspective.",
  },
  {
    id: 6,
    name: "James Wilson",
    role: "Project Lead",
    company: "Enterprise Co.",
    rating: 5,
    text: "Professional, responsive, and incredibly skilled. The security audit he performed was thorough and invaluable to our team.",
  },
];

// ============================================================================
// TESTIMONIAL CARD
// ============================================================================
const TestimonialCard = ({
  testimonial,
  delay,
  featured = false,
}: {
  testimonial: Testimonial;
  delay: number;
  featured?: boolean;
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ delay, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      className={`relative group ${featured ? "md:col-span-2" : ""}`}
    >
      {/* Glow on hover */}
      <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl blur-lg opacity-0 group-hover:opacity-20 transition-opacity duration-500" />

      {/* Card */}
      <div className="relative h-full p-6 md:p-8 rounded-2xl bg-[#0a0a0a] border border-white/[0.08] overflow-hidden">
        {/* Quote icon */}
        <div className="absolute top-6 right-6 opacity-10">
          <Quote size={40} className="text-purple-400" />
        </div>

        {/* Stars */}
        <div className="flex gap-1 mb-4">
          {[...Array(testimonial.rating)].map((_, i) => (
            <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
          ))}
        </div>

        {/* Quote */}
        <p className={`text-gray-300 leading-relaxed mb-6 ${featured ? "text-lg" : "text-sm"}`}>
          "{testimonial.text}"
        </p>

        {/* Author */}
        <div className="flex items-center gap-4">
          {/* Avatar */}
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center flex-shrink-0">
            <span className="text-lg font-bold text-white">
              {testimonial.name.charAt(0)}
            </span>
          </div>

          {/* Info */}
          <div>
            <h4 className="font-semibold text-white">{testimonial.name}</h4>
            <p className="text-sm text-gray-500">
              {testimonial.role} at {testimonial.company}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// ============================================================================
// MAIN TESTIMONIALS COMPONENT
// ============================================================================
export const Testimonials = ({ data }: { data?: any[] }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  // Normalize database testimonials or use fallback
  const testimonials = data && data.length > 0
    ? data.map((t: any) => ({
      id: t.id,
      name: t.name,
      role: t.role,
      company: t.company,
      text: t.text,
      rating: t.rating || 5,
    }))
    : fallbackTestimonials;

  return (
    <section
      id="testimonials"
      className="relative w-full bg-background py-24 md:py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 -left-32 w-[400px] h-[400px] bg-purple-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 -right-32 w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-3xl" />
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
            Testimonials
          </span>
          <h2 className="text-4xl md:text-5xl font-black mb-4">
            <span className="text-white">What </span>
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Clients Say
            </span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Feedback from people I've had the pleasure of working with.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-4 md:gap-6 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard
              key={testimonial.id}
              testimonial={testimonial}
              delay={0.1 + index * 0.05}
            />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.5 }}
          className="text-center mt-16"
        >
          <p className="text-gray-500 mb-4">Want to work together?</p>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold"
          >
            Get in Touch
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};
