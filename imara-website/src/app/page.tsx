"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  ChevronDown,
  Landmark,
  ShieldCheck,
  Laptop,
  GraduationCap,
  ShoppingBag,
  Coffee,
  Quote,
  ArrowRight,
  Sparkles,
  Globe,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Reusable animated wrapper                                         */
/* ------------------------------------------------------------------ */
function AnimatedSection({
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
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.7, ease: "easeOut", delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Data                                                              */
/* ------------------------------------------------------------------ */
const stats = [
  { value: "5 000+", label: "Women Empowered" },
  { value: "12", label: "Countries Reached" },
  { value: "50+", label: "Programs Delivered" },
];

const programs = [
  {
    icon: Landmark,
    title: "Imara Finance",
    description:
      "Equipping women with financial literacy, savings strategies, and access to micro-funding to achieve economic independence.",
    accent: "bg-teal-600",
  },
  {
    icon: ShieldCheck,
    title: "Imara Women Refugee",
    description:
      "Supporting displaced women with skills training, psychosocial care, and pathways to self-reliance in new communities.",
    accent: "bg-royal-700",
  },
  {
    icon: Laptop,
    title: "Imara Women in Tech",
    description:
      "Closing the digital gender gap through coding bootcamps, UX workshops, and mentorship in the technology sector.",
    accent: "bg-teal-600",
  },
  {
    icon: GraduationCap,
    title: "Imara Mentorship & Masterclasses",
    description:
      "Connecting emerging women leaders with seasoned professionals for guidance, accountability, and growth.",
    accent: "bg-royal-700",
  },
  {
    icon: ShoppingBag,
    title: "Imara Market Day",
    description:
      "A vibrant marketplace showcasing women-owned businesses, artisan crafts, and locally produced goods.",
    accent: "bg-teal-600",
  },
  {
    icon: Coffee,
    title: "Imara Women Brunch",
    description:
      "Curated networking brunches that spark collaboration, celebrate milestones, and build lasting sisterhood.",
    accent: "bg-royal-700",
  },
];

const sdgs = [
  {
    number: 1,
    title: "No Poverty",
    description:
      "Creating sustainable income pathways that lift women and their families out of poverty through entrepreneurship and financial inclusion.",
    gradient: "from-red-500 to-red-700",
  },
  {
    number: 5,
    title: "Gender Equality",
    description:
      "Championing equal access to resources, leadership opportunities, and decision-making platforms for women everywhere.",
    gradient: "from-orange-500 to-red-500",
  },
  {
    number: 8,
    title: "Decent Work & Economic Growth",
    description:
      "Fostering women-led enterprises and dignified employment that drives inclusive, sustainable economic development.",
    gradient: "from-rose-500 to-pink-700",
  },
];

const testimonials = [
  {
    quote:
      "The Imara Project gave me the courage and the tools to launch my own business. Today I employ five other women in my community.",
    name: "Amina K.",
    title: "Entrepreneur, Nairobi",
    initials: "AK",
  },
  {
    quote:
      "Through Imara Women in Tech, I transitioned from an unpaid internship to a full-time software role in just eight months. They believed in me before I believed in myself.",
    name: "Fatima N.",
    title: "Software Developer, Lagos",
    initials: "FN",
  },
  {
    quote:
      "As a refugee, I felt invisible. Imara helped me find my voice, learn a trade, and build a new life for my children. I am forever grateful.",
    name: "Grace M.",
    title: "Artisan & Mother, Kampala",
    initials: "GM",
  },
];

/* ------------------------------------------------------------------ */
/*  PAGE COMPONENT                                                    */
/* ------------------------------------------------------------------ */
export default function Home() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  /* ------ HERO ------ */
  const heroRef = useRef<HTMLElement>(null);

  return (
    <div className="overflow-hidden">
      {/* ============================================================ */}
      {/*  1. HERO SECTION                                             */}
      {/* ============================================================ */}
      <section
        ref={heroRef}
        className="relative flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-teal-700 via-royal-800 to-teal-900 px-6 text-center"
      >
        {/* African pattern overlay */}
        <div className="african-pattern pointer-events-none absolute inset-0" />

        {/* Floating shapes */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {/* Circle top-left */}
          <div className="animate-float absolute -top-10 left-[8%] h-64 w-64 rounded-full bg-white/5" />
          {/* Diamond mid-right */}
          <div className="animate-float-slow absolute right-[10%] top-[20%] h-32 w-32 rotate-45 rounded-md bg-gold-400/10" />
          {/* Circle bottom-right */}
          <div className="animate-float absolute bottom-[12%] right-[18%] h-48 w-48 rounded-full bg-teal-300/10" />
          {/* Small circle left */}
          <div className="animate-float-slow absolute bottom-[30%] left-[5%] h-20 w-20 rounded-full bg-gold-300/15" />
          {/* Diamond top-right */}
          <div className="animate-float absolute right-[35%] top-[10%] h-16 w-16 rotate-45 rounded-sm bg-white/10" />
          {/* Large circle centre-bottom */}
          <div className="animate-float-slow absolute -bottom-20 left-[40%] h-72 w-72 rounded-full bg-royal-400/5" />
        </div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="relative z-10 max-w-4xl"
        >
          <h1 className="font-serif text-5xl font-bold leading-tight text-white md:text-7xl">
            Empowering Women.
            <br />
            Building Futures.
          </h1>
          <p className="mt-2 font-serif text-3xl font-semibold text-gold-300 md:text-5xl">
            Bridging Ideas&nbsp;to&nbsp;Impact.
          </p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-teal-100"
          >
            We champion women-led innovation, foster economic independence, and
            build communities that transform lives across Africa and beyond.
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.7 }}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <motion.a
              href="/get-involved"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="rounded-full bg-white px-8 py-4 font-semibold text-teal-700 shadow-lg transition-shadow hover:shadow-xl"
            >
              Join The Community
            </motion.a>
            <motion.a
              href="/get-involved"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="rounded-full border-2 border-white/80 px-8 py-4 font-semibold text-white transition-colors hover:bg-white/10"
            >
              Support a Woman Entrepreneur
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Scroll-down indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.6 }}
          className="absolute bottom-8 z-10 flex flex-col items-center"
        >
          <span className="mb-2 text-xs uppercase tracking-widest text-teal-200/70">
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
          >
            <ChevronDown className="h-6 w-6 text-teal-200/70" />
          </motion.div>
        </motion.div>
      </section>

      {/* ============================================================ */}
      {/*  2. ABOUT / WHO WE ARE                                       */}
      {/* ============================================================ */}
      <section className="bg-teal-50 py-24 px-6">
        <div className="mx-auto max-w-6xl">
          <AnimatedSection className="text-center">
            <h2 className="font-serif text-4xl font-bold text-teal-900 md:text-5xl">
              Who We Are
            </h2>
            <div className="mx-auto mt-3 h-1 w-20 rounded-full bg-gradient-to-r from-gold-400 to-gold-600" />
            <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-teal-800/80">
              The Imara Project is a women empowerment organisation dedicated to
              unlocking the potential of women and girls across Africa and
              beyond. Through innovative programs, strategic partnerships, and a
              deep commitment to sustainable development, we create opportunities
              that turn ambition into achievement.
            </p>
          </AnimatedSection>

          {/* Stats */}
          <div className="mt-16 grid gap-8 sm:grid-cols-3">
            {stats.map((stat, i) => (
              <AnimatedSection key={stat.label} delay={i * 0.15}>
                <div className="rounded-2xl bg-white p-8 text-center shadow-sm card-hover">
                  <p className="font-serif text-4xl font-bold gradient-text md:text-5xl">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-sm font-medium uppercase tracking-wider text-teal-700/70">
                    {stat.label}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  3. PROGRAM HIGHLIGHTS                                       */}
      {/* ============================================================ */}
      <section className="bg-white py-24 px-6">
        <div className="mx-auto max-w-6xl">
          <AnimatedSection className="text-center">
            <h2 className="font-serif text-4xl font-bold text-teal-900 md:text-5xl">
              Our Programs
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-teal-700/70">
              Transforming Lives Through Action
            </p>
            <div className="mx-auto mt-3 h-1 w-20 rounded-full bg-gradient-to-r from-gold-400 to-gold-600" />
          </AnimatedSection>

          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {programs.map((program, i) => {
              const Icon = program.icon;
              return (
                <AnimatedSection key={program.title} delay={i * 0.1}>
                  <div className="group relative overflow-hidden rounded-2xl bg-white p-8 shadow-sm ring-1 ring-teal-100 card-hover h-full">
                    {/* Accent bar */}
                    <div
                      className={`absolute inset-x-0 top-0 h-1 ${program.accent}`}
                    />
                    <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-teal-50 text-teal-700 transition-colors group-hover:bg-teal-600 group-hover:text-white">
                      <Icon className="h-7 w-7" />
                    </div>
                    <h3 className="font-serif text-xl font-bold text-teal-900">
                      {program.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-teal-700/70">
                      {program.description}
                    </p>
                    <a
                      href="/programs"
                      className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-teal-600 transition-colors hover:text-royal-700"
                    >
                      Learn more <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  4. SDG ALIGNMENT                                            */}
      {/* ============================================================ */}
      <section className="bg-gradient-to-br from-teal-50 to-royal-50 py-24 px-6">
        <div className="mx-auto max-w-6xl">
          <AnimatedSection className="text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-teal-100">
              <Globe className="h-6 w-6 text-teal-700" />
            </div>
            <h2 className="font-serif text-3xl font-bold text-teal-900 md:text-4xl">
              Aligned with the United Nations
              <br className="hidden sm:block" /> Sustainable Development Goals
            </h2>
            <div className="mx-auto mt-3 h-1 w-20 rounded-full bg-gradient-to-r from-gold-400 to-gold-600" />
          </AnimatedSection>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {sdgs.map((sdg, i) => (
              <AnimatedSection key={sdg.number} delay={i * 0.15}>
                <div className="flex flex-col items-center rounded-2xl bg-white p-10 text-center shadow-sm card-hover h-full">
                  <div
                    className={`flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br ${sdg.gradient} text-white shadow-lg`}
                  >
                    <span className="font-serif text-2xl font-bold">
                      {sdg.number}
                    </span>
                  </div>
                  <h3 className="mt-6 font-serif text-xl font-bold text-teal-900">
                    {sdg.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-teal-700/70">
                    {sdg.description}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  5. TESTIMONIALS                                             */}
      {/* ============================================================ */}
      <section className="relative bg-white py-24 px-6 overflow-hidden">
        {/* Subtle pattern */}
        <div className="african-pattern pointer-events-none absolute inset-0 opacity-30" />

        <div className="relative mx-auto max-w-4xl">
          <AnimatedSection className="text-center">
            <h2 className="font-serif text-4xl font-bold text-teal-900 md:text-5xl">
              Voices of Impact
            </h2>
            <div className="mx-auto mt-3 h-1 w-20 rounded-full bg-gradient-to-r from-gold-400 to-gold-600" />
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <div className="relative mt-16">
              {/* Decorative quote mark */}
              <Quote className="absolute -top-6 left-4 h-16 w-16 text-teal-100 md:-left-4" />

              {/* Testimonial card */}
              <motion.div
                key={activeTestimonial}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="rounded-2xl bg-gradient-to-br from-teal-50 to-royal-50 p-10 md:p-14"
              >
                <p className="font-serif text-xl italic leading-relaxed text-teal-800 md:text-2xl">
                  &ldquo;{testimonials[activeTestimonial].quote}&rdquo;
                </p>
                <div className="mt-8 flex items-center gap-4">
                  {/* Avatar placeholder */}
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-teal-600 to-royal-700 font-bold text-white">
                    {testimonials[activeTestimonial].initials}
                  </div>
                  <div>
                    <p className="font-semibold text-teal-900">
                      {testimonials[activeTestimonial].name}
                    </p>
                    <p className="text-sm text-teal-600">
                      {testimonials[activeTestimonial].title}
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Dots */}
              <div className="mt-8 flex justify-center gap-3">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    aria-label={`View testimonial ${i + 1}`}
                    onClick={() => setActiveTestimonial(i)}
                    className={`h-3 w-3 rounded-full transition-all duration-300 ${
                      i === activeTestimonial
                        ? "w-8 bg-gradient-to-r from-teal-600 to-royal-700"
                        : "bg-teal-200 hover:bg-teal-400"
                    }`}
                  />
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  6. CTA BANNER                                               */}
      {/* ============================================================ */}
      <section className="relative overflow-hidden bg-gradient-to-br from-teal-700 to-royal-800 py-24 px-6 text-center">
        {/* Floating shapes */}
        <div className="pointer-events-none absolute inset-0">
          <div className="animate-float absolute -top-10 left-[10%] h-40 w-40 rounded-full bg-white/5" />
          <div className="animate-float-slow absolute bottom-[10%] right-[8%] h-56 w-56 rounded-full bg-gold-400/10" />
          <div className="animate-float absolute right-[30%] top-[15%] h-20 w-20 rotate-45 rounded-md bg-white/5" />
        </div>

        <AnimatedSection className="relative z-10 mx-auto max-w-3xl">
          <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-white/10">
            <Sparkles className="h-7 w-7 text-gold-300" />
          </div>
          <h2 className="font-serif text-4xl font-bold text-white md:text-5xl">
            Ready to Make an Impact?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-teal-100">
            Join thousands of women building their futures. Together, we are
            unstoppable.
          </p>

          <motion.a
            href="/get-involved"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="mt-10 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-gold-400 to-gold-600 px-10 py-4 font-bold text-white shadow-lg transition-shadow hover:shadow-2xl"
          >
            Get Started Today <ArrowRight className="h-5 w-5" />
          </motion.a>
        </AnimatedSection>
      </section>
    </div>
  );
}
