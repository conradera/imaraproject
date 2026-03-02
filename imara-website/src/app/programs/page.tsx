"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import {
  Wallet,
  Globe,
  Laptop,
  GraduationCap,
  ShoppingBag,
  Coffee,
  ChevronRight,
  ArrowRight,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

interface Program {
  title: string;
  icon: React.ReactNode;
  accent: string;          // Tailwind bg-* token for accents
  accentLight: string;     // lighter tint for badges / bg
  accentText: string;      // text-* token
  accentBorder: string;    // border-* token
  gradientFrom: string;
  gradientTo: string;
  description: string;
  stats: { value: string; label: string }[];
  cta: string;
  ctaHref: string;
}

const programs: Program[] = [
  {
    title: "Imara Finance",
    icon: <Wallet className="h-7 w-7" />,
    accent: "bg-teal-600",
    accentLight: "bg-teal-50",
    accentText: "text-teal-600",
    accentBorder: "border-teal-600",
    gradientFrom: "from-teal-600",
    gradientTo: "to-teal-800",
    description:
      "Financial literacy, microfinance access, and business funding for women entrepreneurs. We provide seed grants, financial training workshops, and connections to impact investors.",
    stats: [
      { value: "2,500+", label: "Women Funded" },
      { value: "$1.2M+", label: "Disbursed" },
      { value: "85%", label: "Business Survival Rate" },
    ],
    cta: "Apply for Funding",
    ctaHref: "/get-involved",
  },
  {
    title: "Imara Women Refugee",
    icon: <Globe className="h-7 w-7" />,
    accent: "bg-royal-600",
    accentLight: "bg-royal-50",
    accentText: "text-royal-600",
    accentBorder: "border-royal-600",
    gradientFrom: "from-royal-600",
    gradientTo: "to-royal-800",
    description:
      "Dedicated support programs for refugee women including skills training, psychosocial support, and economic integration pathways. Rebuilding lives with dignity.",
    stats: [
      { value: "800+", label: "Refugees Supported" },
      { value: "6", label: "Refugee Camps" },
      { value: "70%", label: "Employment Rate" },
    ],
    cta: "Learn More",
    ctaHref: "/get-involved",
  },
  {
    title: "Imara Women in Tech",
    icon: <Laptop className="h-7 w-7" />,
    accent: "bg-teal-700",
    accentLight: "bg-teal-50",
    accentText: "text-teal-700",
    accentBorder: "border-teal-700",
    gradientFrom: "from-teal-600",
    gradientTo: "to-teal-900",
    description:
      "Bridging the digital gender gap through coding bootcamps, tech mentorship, and startup incubation. Preparing women for the future of work.",
    stats: [
      { value: "1,200+", label: "Women Trained" },
      { value: "300+", label: "Tech Jobs Placed" },
      { value: "45", label: "Startups Launched" },
    ],
    cta: "Join the Bootcamp",
    ctaHref: "/get-involved",
  },
  {
    title: "Imara Mentorship & Masterclasses",
    icon: <GraduationCap className="h-7 w-7" />,
    accent: "bg-gold-500",
    accentLight: "bg-gold-50",
    accentText: "text-gold-500",
    accentBorder: "border-gold-500",
    gradientFrom: "from-gold-400",
    gradientTo: "to-gold-600",
    description:
      "One-on-one mentorship with industry leaders and curated masterclass series covering leadership, business strategy, and personal development.",
    stats: [
      { value: "150+", label: "Mentors" },
      { value: "3,000+", label: "Hours of Mentorship" },
      { value: "92%", label: "Satisfaction Rate" },
    ],
    cta: "Find a Mentor",
    ctaHref: "/get-involved",
  },
  {
    title: "Imara Market Day",
    icon: <ShoppingBag className="h-7 w-7" />,
    accent: "bg-royal-700",
    accentLight: "bg-royal-50",
    accentText: "text-royal-700",
    accentBorder: "border-royal-700",
    gradientFrom: "from-royal-600",
    gradientTo: "to-royal-900",
    description:
      "Monthly marketplace events connecting women entrepreneurs with customers, investors, and collaborators. Showcasing products and building business networks.",
    stats: [
      { value: "24", label: "Market Days Held" },
      { value: "500+", label: "Vendors Featured" },
      { value: "$500K+", label: "in Sales" },
    ],
    cta: "Register as Vendor",
    ctaHref: "/get-involved",
  },
  {
    title: "Imara Women Brunch",
    icon: <Coffee className="h-7 w-7" />,
    accent: "bg-teal-600",
    accentLight: "bg-teal-50",
    accentText: "text-teal-600",
    accentBorder: "border-teal-600",
    gradientFrom: "from-teal-500",
    gradientTo: "to-teal-800",
    description:
      "Quarterly networking brunches bringing together women leaders, entrepreneurs, and changemakers for meaningful connections, inspiring talks, and collaborative opportunities.",
    stats: [
      { value: "12", label: "Brunches Hosted" },
      { value: "1,500+", label: "Attendees" },
      { value: "200+", label: "Connections Made" },
    ],
    cta: "RSVP Next Brunch",
    ctaHref: "/events",
  },
];

/* ------------------------------------------------------------------ */
/*  Reusable animated wrapper                                          */
/* ------------------------------------------------------------------ */

function FadeInSection({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 48 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 48 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Stat Badge                                                         */
/* ------------------------------------------------------------------ */

function StatBadge({
  value,
  label,
  accentText,
  accentLight,
  delay,
}: {
  value: string;
  label: string;
  accentText: string;
  accentLight: string;
  delay: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.85 }}
      animate={
        isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.85 }
      }
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      className={`flex flex-col items-center rounded-2xl ${accentLight} px-5 py-4`}
    >
      <span className={`text-2xl font-bold ${accentText}`}>{value}</span>
      <span className="mt-1 text-xs font-medium text-gray-600">{label}</span>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Image Placeholder                                                  */
/* ------------------------------------------------------------------ */

function ImagePlaceholder({
  gradientFrom,
  gradientTo,
  icon,
  title,
}: {
  gradientFrom: string;
  gradientTo: string;
  icon: React.ReactNode;
  title: string;
}) {
  return (
    <div
      className={`relative aspect-video w-full overflow-hidden rounded-2xl bg-gradient-to-br ${gradientFrom} ${gradientTo} shadow-xl`}
    >
      {/* Pattern overlay */}
      <div className="african-pattern absolute inset-0 opacity-30" />

      {/* Floating shapes */}
      <div className="absolute -top-6 -right-6 h-32 w-32 rounded-full bg-white/10 animate-float-slow" />
      <div className="absolute -bottom-8 -left-8 h-40 w-40 rounded-full bg-white/5 animate-float" />
      <div className="absolute top-1/2 left-1/2 h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-white/10 rotate-12 animate-float" />

      {/* Center icon + label */}
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-white">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm">
          {icon}
        </div>
        <span className="text-sm font-semibold tracking-wide uppercase opacity-80">
          {title}
        </span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Program Section                                                    */
/* ------------------------------------------------------------------ */

function ProgramSection({
  program,
  index,
}: {
  program: Program;
  index: number;
}) {
  const isEven = index % 2 === 1;
  const bgClass = index % 2 === 0 ? "bg-white" : "bg-gray-50/60";

  return (
    <section className={`${bgClass} relative overflow-hidden`}>
      {/* Subtle top accent */}
      <div
        className={`absolute top-0 left-0 h-1 w-full bg-gradient-to-r ${program.gradientFrom} ${program.gradientTo} opacity-20`}
      />

      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
        <div
          className={`flex flex-col items-center gap-12 lg:gap-16 ${
            isEven ? "lg:flex-row-reverse" : "lg:flex-row"
          }`}
        >
          {/* Image Side */}
          <FadeInSection className="w-full lg:w-1/2" delay={0.1}>
            <ImagePlaceholder
              gradientFrom={program.gradientFrom}
              gradientTo={program.gradientTo}
              icon={program.icon}
              title={program.title}
            />
          </FadeInSection>

          {/* Text Side */}
          <div className="w-full lg:w-1/2">
            <FadeInSection delay={0.2}>
              {/* Icon badge */}
              <div
                className={`mb-4 inline-flex items-center gap-2 rounded-full ${program.accentLight} px-4 py-2 ${program.accentText}`}
              >
                {program.icon}
                <span className="text-sm font-semibold tracking-wide">
                  Program {String(index + 1).padStart(2, "0")}
                </span>
              </div>
            </FadeInSection>

            <FadeInSection delay={0.3}>
              <h2 className="font-serif text-3xl font-bold text-gray-900 md:text-4xl">
                {program.title}
              </h2>
              <div
                className={`mt-3 h-1 w-16 rounded-full ${program.accent}`}
              />
            </FadeInSection>

            <FadeInSection delay={0.4}>
              <p className="mt-6 text-lg leading-relaxed text-gray-600">
                {program.description}
              </p>
            </FadeInSection>

            {/* Stats */}
            <div className="mt-8 grid grid-cols-3 gap-3">
              {program.stats.map((stat, i) => (
                <StatBadge
                  key={stat.label}
                  value={stat.value}
                  label={stat.label}
                  accentText={program.accentText}
                  accentLight={program.accentLight}
                  delay={0.5 + i * 0.1}
                />
              ))}
            </div>

            {/* CTA */}
            <FadeInSection delay={0.8}>
              <Link href={program.ctaHref}>
                <motion.span
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className={`mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r ${program.gradientFrom} ${program.gradientTo} px-7 py-3.5 text-sm font-semibold text-white shadow-lg transition-shadow duration-300 hover:shadow-xl`}
                >
                  {program.cta}
                  <ArrowRight className="h-4 w-4" />
                </motion.span>
              </Link>
            </FadeInSection>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Page Component                                                     */
/* ------------------------------------------------------------------ */

export default function ProgramsPage() {
  return (
    <>
      {/* ============================================================ */}
      {/*  HERO                                                        */}
      {/* ============================================================ */}
      <section className="relative flex h-[60vh] min-h-[420px] items-center justify-center overflow-hidden bg-gradient-to-br from-royal-800 to-teal-800">
        {/* Pattern overlay */}
        <div className="african-pattern absolute inset-0" />

        {/* Floating abstract shapes */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute top-[10%] left-[8%] h-56 w-56 rounded-full bg-teal-400/10 blur-2xl animate-float-slow" />
          <div className="absolute bottom-[12%] right-[6%] h-64 w-64 rounded-full bg-royal-400/10 blur-3xl animate-float" />
          <div className="absolute top-[35%] right-[20%] h-28 w-28 rounded-2xl border border-white/10 rotate-12 animate-float" />
          <div className="absolute bottom-[25%] left-[15%] h-20 w-20 rounded-full border border-white/10 animate-float-slow" />
          <div className="absolute top-[18%] right-[40%] h-3 w-3 rounded-full bg-gold-400/60 animate-float" />
          <div className="absolute bottom-[35%] left-[35%] h-2 w-2 rounded-full bg-gold-300/50 animate-float-slow" />
        </div>

        {/* Dark overlay for readability */}
        <div className="absolute inset-0 bg-black/20" />

        {/* Content */}
        <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
          {/* Breadcrumb */}
          <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mb-8 flex items-center justify-center gap-2 text-sm text-white/70"
          >
            <Link
              href="/"
              className="transition-colors duration-200 hover:text-white"
            >
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-medium text-white">Programs</span>
          </motion.nav>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-5xl font-bold text-white md:text-6xl"
          >
            Our Programs
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/80 md:text-xl"
          >
            Six pillars of transformation designed to unlock potential and create
            lasting change
          </motion.p>

          {/* Decorative line */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="mx-auto mt-8 h-0.5 w-24 rounded-full bg-gradient-to-r from-gold-300 to-gold-500"
          />
        </div>

        {/* Bottom gradient fade */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent" />
      </section>

      {/* ============================================================ */}
      {/*  PROGRAM SECTIONS                                            */}
      {/* ============================================================ */}
      {programs.map((program, index) => (
        <ProgramSection key={program.title} program={program} index={index} />
      ))}

      {/* ============================================================ */}
      {/*  SECTION DIVIDER                                             */}
      {/* ============================================================ */}
      <div className="section-divider" />

      {/* ============================================================ */}
      {/*  APPLY CTA SECTION                                           */}
      {/* ============================================================ */}
      <section className="relative overflow-hidden bg-gradient-to-br from-teal-700 to-royal-800">
        {/* Pattern + shapes */}
        <div className="african-pattern absolute inset-0" />
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-20 -left-20 h-72 w-72 rounded-full bg-teal-400/10 blur-3xl animate-float-slow" />
          <div className="absolute -bottom-16 -right-16 h-64 w-64 rounded-full bg-royal-400/10 blur-3xl animate-float" />
          <div className="absolute top-1/2 left-[10%] h-3 w-3 rounded-full bg-gold-400/60 animate-float" />
          <div className="absolute top-[30%] right-[15%] h-2 w-2 rounded-full bg-gold-300/40 animate-float-slow" />
        </div>

        <div className="relative z-10 mx-auto max-w-4xl px-6 py-24 text-center lg:py-32">
          <FadeInSection>
            <h2 className="font-serif text-4xl font-bold text-white md:text-5xl">
              Ready to Transform Your Future?
            </h2>
          </FadeInSection>

          <FadeInSection delay={0.15}>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-white/80">
              Apply to any of our programs and take the first step toward your
              breakthrough
            </p>
          </FadeInSection>

          <FadeInSection delay={0.3}>
            <Link href="/get-involved">
              <motion.span
                whileHover={{ scale: 1.06, y: -2 }}
                whileTap={{ scale: 0.96 }}
                className="mt-10 inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-base font-bold shadow-xl transition-shadow duration-300 hover:shadow-2xl"
              >
                <span className="gradient-text">Apply Now</span>
                <ArrowRight className="h-5 w-5 text-teal-700" />
              </motion.span>
            </Link>
          </FadeInSection>
        </div>
      </section>
    </>
  );
}
