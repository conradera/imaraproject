"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import {
  Eye,
  Target,
  Sparkles,
  Shield,
  Users,
  Lightbulb,
  Heart,
  Leaf,
  Quote,
  ChevronRight,
  Globe,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  ANIMATION HELPERS                                                  */
/* ------------------------------------------------------------------ */
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

function Section({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.section
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={stagger}
      className={className}
    >
      {children}
    </motion.section>
  );
}

/* ------------------------------------------------------------------ */
/*  CORE VALUES DATA                                                   */
/* ------------------------------------------------------------------ */
const coreValues = [
  {
    icon: Sparkles,
    title: "Empowerment",
    description: "We believe in the inherent strength of every woman",
    accent: "teal",
  },
  {
    icon: Shield,
    title: "Integrity",
    description: "Transparency and honesty guide every action we take",
    accent: "royal",
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "Together, we achieve what none can alone",
    accent: "teal",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "We embrace creative solutions for lasting change",
    accent: "royal",
  },
  {
    icon: Heart,
    title: "Inclusivity",
    description: "Every voice matters, every story counts",
    accent: "teal",
  },
  {
    icon: Leaf,
    title: "Sustainability",
    description: "Building systems that endure beyond programs",
    accent: "royal",
  },
];

/* ------------------------------------------------------------------ */
/*  SDG DATA                                                           */
/* ------------------------------------------------------------------ */
const sdgGoals = [
  {
    number: 1,
    title: "No Poverty",
    accent: "#E5243B",
    description:
      "Through microfinance initiatives, skills training, and entrepreneurial support, The Imara Project equips women with the tools to lift themselves and their families out of the cycle of poverty. Our economic empowerment programs have helped women increase household incomes by an average of 60% within their first year of participation.",
  },
  {
    number: 5,
    title: "Gender Equality",
    accent: "#FF3A21",
    description:
      "We challenge systemic barriers that limit women's potential by advocating for policy change, providing leadership training, and creating safe spaces for women to develop their voices. From boardrooms to community councils, Imara-trained women are reshaping decision-making structures across the continent.",
  },
  {
    number: 8,
    title: "Decent Work & Economic Growth",
    accent: "#A21942",
    description:
      "The Imara Marketplace and our vocational programs connect women artisans and entrepreneurs with global markets, ensuring fair wages and sustainable livelihoods. By investing in women-led businesses, we drive inclusive economic growth that benefits entire communities and nations.",
  },
];

/* ------------------------------------------------------------------ */
/*  TIMELINE DATA                                                      */
/* ------------------------------------------------------------------ */
const timeline = [
  {
    year: "2020",
    title: "The Seed",
    description:
      "Founded with a bold vision to empower 1,000 women across the African continent through skills development and economic opportunity.",
  },
  {
    year: "2021",
    title: "First Steps",
    description:
      "Launched Imara Finance, our microfinance arm, reaching 500 women entrepreneurs with seed funding and financial literacy training.",
  },
  {
    year: "2022",
    title: "Growing Roots",
    description:
      "Expanded operations to 5 countries and launched Women in Tech, a program bringing digital skills to underserved communities.",
  },
  {
    year: "2023",
    title: "Breaking Barriers",
    description:
      "The Imara Marketplace went live, connecting women artisans to global buyers. Over 2,000 women served across all programs.",
  },
  {
    year: "2024",
    title: "Scaling Impact",
    description:
      "Formed strategic partnerships with UN agencies and expanded to 12 countries, amplifying our reach and deepening our impact.",
  },
  {
    year: "2025",
    title: "The Future",
    description:
      "On track to empower 10,000 women by 2026 through expanded programs, deeper partnerships, and technology-driven solutions.",
  },
];

/* ================================================================== */
/*  MAIN PAGE COMPONENT                                                */
/* ================================================================== */
export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* ============================================================ */}
      {/*  1. PAGE HERO                                                */}
      {/* ============================================================ */}
      <section className="relative flex h-[60vh] min-h-[420px] items-center justify-center overflow-hidden bg-gradient-to-br from-teal-800 via-teal-900 to-royal-900">
        {/* Pattern overlay */}
        <div className="african-pattern absolute inset-0 z-0" />

        {/* Floating decorative shapes */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <div className="animate-float-slow absolute -top-20 -left-20 h-72 w-72 rounded-full bg-teal-400/10 blur-3xl" />
          <div className="animate-float absolute -right-16 top-1/3 h-56 w-56 rounded-full bg-royal-400/10 blur-3xl" />
          <div className="animate-float-slow absolute bottom-0 left-1/3 h-48 w-48 rounded-full bg-gold-400/8 blur-2xl" />
          {/* Geometric accents */}
          <div className="animate-float absolute top-16 right-[15%] h-16 w-16 rotate-45 rounded-lg border border-white/10" />
          <div className="animate-float-slow absolute bottom-20 left-[10%] h-12 w-12 rotate-12 rounded-full border border-gold-400/20" />
          <div className="animate-float absolute top-1/2 right-[8%] h-8 w-8 rounded-full bg-teal-300/15" />
        </div>

        {/* Content */}
        <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
          {/* Breadcrumb */}
          <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mb-8 flex items-center justify-center gap-2 text-sm text-white/60"
          >
            <Link
              href="/"
              className="transition-colors duration-200 hover:text-white"
            >
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-white/90">About Us</span>
          </motion.nav>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-5xl font-bold leading-tight text-white md:text-6xl"
          >
            About The Imara Project
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/75 md:text-xl"
          >
            A movement dedicated to unlocking the potential of women across
            Africa
          </motion.p>

          {/* Decorative divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mx-auto mt-8 h-0.5 w-24 rounded-full bg-gradient-to-r from-gold-300 to-gold-500"
          />
        </div>

        {/* Bottom gradient fade */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent" />
      </section>

      {/* ============================================================ */}
      {/*  2. VISION & MISSION                                         */}
      {/* ============================================================ */}
      <Section className="relative py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-8 md:grid-cols-2">
            {/* Vision Card */}
            <motion.div
              variants={fadeUp}
              custom={0}
              className="group relative overflow-hidden rounded-2xl p-[1px]"
            >
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-teal-300/40 via-teal-500/20 to-royal-400/30" />
              <div className="relative rounded-2xl bg-white p-8 md:p-10">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-teal-50 to-teal-100">
                  <Eye className="h-7 w-7 text-teal-700" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-teal-900">
                  Our Vision
                </h3>
                <div className="mt-2 h-1 w-12 rounded-full bg-gradient-to-r from-teal-400 to-teal-600" />
                <p className="mt-5 text-lg leading-relaxed text-gray-600">
                  A world where every woman has the resources, support, and
                  opportunity to thrive as a leader and changemaker.
                </p>
              </div>
            </motion.div>

            {/* Mission Card */}
            <motion.div
              variants={fadeUp}
              custom={1}
              className="group relative overflow-hidden rounded-2xl p-[1px]"
            >
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-royal-300/40 via-royal-500/20 to-teal-400/30" />
              <div className="relative rounded-2xl bg-white p-8 md:p-10">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-royal-50 to-royal-100">
                  <Target className="h-7 w-7 text-royal-700" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-royal-900">
                  Our Mission
                </h3>
                <div className="mt-2 h-1 w-12 rounded-full bg-gradient-to-r from-royal-400 to-royal-600" />
                <p className="mt-5 text-lg leading-relaxed text-gray-600">
                  To empower women through innovative programs, economic
                  opportunities, mentorship, and community building — bridging
                  the gap between potential and impact.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </Section>

      {/* Section Divider */}
      <div className="section-divider mx-auto max-w-xs" />

      {/* ============================================================ */}
      {/*  3. CORE VALUES                                              */}
      {/* ============================================================ */}
      <Section className="py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <motion.div variants={fadeUp} className="mb-16 text-center">
            <span className="mb-3 inline-block rounded-full bg-teal-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-teal-700">
              What We Stand For
            </span>
            <h2 className="font-serif text-4xl font-bold md:text-5xl">
              <span className="gradient-text">Our Core Values</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-gray-500">
              The principles that guide every decision, program, and partnership
              within The Imara Project.
            </p>
          </motion.div>

          <motion.div
            variants={stagger}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {coreValues.map((value, i) => {
              const Icon = value.icon;
              const isTeal = value.accent === "teal";
              return (
                <motion.div
                  key={value.title}
                  variants={fadeUp}
                  custom={i}
                  className="glass-dark card-hover group rounded-2xl p-7"
                >
                  <div
                    className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl transition-colors duration-300 ${
                      isTeal
                        ? "bg-teal-100 text-teal-700 group-hover:bg-teal-600 group-hover:text-white"
                        : "bg-royal-100 text-royal-700 group-hover:bg-royal-600 group-hover:text-white"
                    }`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <h4 className="font-serif text-xl font-bold text-gray-900">
                    {value.title}
                  </h4>
                  <p className="mt-2 leading-relaxed text-gray-500">
                    {value.description}
                  </p>
                  <div
                    className={`mt-4 h-0.5 w-8 rounded-full transition-all duration-300 group-hover:w-14 ${
                      isTeal
                        ? "bg-gradient-to-r from-teal-400 to-teal-600"
                        : "bg-gradient-to-r from-royal-400 to-royal-600"
                    }`}
                  />
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </Section>

      {/* ============================================================ */}
      {/*  4. SDG ALIGNMENT                                            */}
      {/* ============================================================ */}
      <Section className="bg-gradient-to-b from-teal-50 to-white py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <motion.div variants={fadeUp} className="mb-16 text-center">
            <span className="mb-3 inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-teal-700 shadow-sm">
              <Globe className="h-3.5 w-3.5" />
              Global Goals
            </span>
            <h2 className="font-serif text-4xl font-bold md:text-5xl">
              <span className="gradient-text">
                Our Commitment to Global Goals
              </span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-gray-500">
              The Imara Project aligns its programs and impact with the United
              Nations Sustainable Development Goals, ensuring our work
              contributes to a more just and equitable world.
            </p>
          </motion.div>

          <motion.div
            variants={stagger}
            className="grid gap-8 md:grid-cols-3"
          >
            {sdgGoals.map((goal, i) => (
              <motion.div
                key={goal.number}
                variants={fadeUp}
                custom={i}
                className="card-hover group relative overflow-hidden rounded-2xl bg-white p-8 shadow-lg shadow-gray-200/50"
              >
                {/* Accent top bar */}
                <div
                  className="absolute top-0 left-0 right-0 h-1.5"
                  style={{ backgroundColor: goal.accent }}
                />
                {/* SDG badge */}
                <div
                  className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl text-white font-bold text-lg"
                  style={{ backgroundColor: goal.accent }}
                >
                  {goal.number}
                </div>
                <h4 className="font-serif text-xl font-bold text-gray-900">
                  SDG {goal.number}: {goal.title}
                </h4>
                <p className="mt-4 text-sm leading-relaxed text-gray-500">
                  {goal.description}
                </p>
                {/* Hover glow */}
                <div
                  className="absolute -bottom-12 -right-12 h-32 w-32 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-20"
                  style={{ backgroundColor: goal.accent }}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </Section>

      {/* Section Divider */}
      <div className="section-divider mx-auto max-w-xs" />

      {/* ============================================================ */}
      {/*  5. FOUNDER MESSAGE                                          */}
      {/* ============================================================ */}
      <Section className="py-24 md:py-32">
        <div className="mx-auto max-w-5xl px-6">
          <motion.div
            variants={fadeUp}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-gray-50 via-white to-gold-50/50 p-8 md:p-14"
          >
            {/* Gold accent decorations */}
            <div className="absolute top-0 right-0 h-48 w-48 rounded-bl-full bg-gradient-to-bl from-gold-100/50 to-transparent" />
            <div className="absolute bottom-0 left-0 h-32 w-32 rounded-tr-full bg-gradient-to-tr from-gold-100/40 to-transparent" />
            <div className="absolute top-6 left-8">
              <Quote className="h-10 w-10 text-gold-300/60" />
            </div>

            <div className="relative flex flex-col items-center gap-10 md:flex-row md:items-start">
              {/* Avatar */}
              <motion.div
                variants={fadeUp}
                custom={0}
                className="shrink-0"
              >
                <div className="relative">
                  <div className="flex h-36 w-36 items-center justify-center rounded-full bg-gray-300 md:h-44 md:w-44">
                    <span className="font-serif text-4xl font-bold text-white md:text-5xl">
                      AK
                    </span>
                  </div>
                  {/* Gold ring */}
                  <div className="absolute -inset-2 rounded-full border-2 border-dashed border-gold-300/50" />
                  <div className="absolute -bottom-1 -right-1 flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-gold-400 to-gold-500 shadow-lg shadow-gold-400/30">
                    <Sparkles className="h-5 w-5 text-white" />
                  </div>
                </div>
              </motion.div>

              {/* Message */}
              <motion.div variants={fadeUp} custom={1} className="flex-1">
                <div className="mb-6">
                  <h3 className="font-serif text-2xl font-bold text-gray-900 md:text-3xl">
                    Amara Kimani
                  </h3>
                  <p className="mt-1 text-sm font-medium text-gold-600">
                    Founder & Executive Director
                  </p>
                  <div className="mt-3 h-0.5 w-16 rounded-full bg-gradient-to-r from-gold-300 to-gold-500" />
                </div>

                <blockquote className="space-y-4 text-gray-600 leading-relaxed md:text-lg">
                  <p>
                    &ldquo;I founded The Imara Project because I saw too many
                    extraordinary women held back — not by lack of talent or
                    ambition, but by lack of access. Growing up in Nairobi, I
                    watched my mother and aunts pour boundless energy into their
                    communities while the systems around them offered little in
                    return.&rdquo;
                  </p>
                  <p>
                    &ldquo;Imara means &lsquo;strong&rsquo; in Swahili, and
                    that is what every woman already is. Our role is not to
                    create strength — it is to remove the barriers that hide it.
                    When you invest in a woman, you invest in a family, a
                    community, and a generation. That belief is the heartbeat
                    of everything we do.&rdquo;
                  </p>
                  <p>
                    &ldquo;We are not building a charity. We are building a
                    movement — one where women are not just participants in the
                    economy but architects of it. The future of Africa will be
                    written by the women we empower today.&rdquo;
                  </p>
                </blockquote>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </Section>

      {/* ============================================================ */}
      {/*  6. IMPACT TIMELINE                                          */}
      {/* ============================================================ */}
      <Section className="bg-gradient-to-b from-white via-teal-50/30 to-white py-24 md:py-32">
        <div className="mx-auto max-w-5xl px-6">
          <motion.div variants={fadeUp} className="mb-20 text-center">
            <span className="mb-3 inline-block rounded-full bg-teal-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-teal-700">
              Our Story
            </span>
            <h2 className="font-serif text-4xl font-bold md:text-5xl">
              <span className="gradient-text">Our Journey of Impact</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-gray-500">
              From a bold idea to a continental movement — every milestone
              represents lives transformed and futures unlocked.
            </p>
          </motion.div>

          {/* Timeline */}
          <div className="relative">
            {/* Center line */}
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-teal-300 via-royal-400 to-gold-400 md:left-1/2 md:-translate-x-px" />

            <div className="space-y-12 md:space-y-16">
              {timeline.map((entry, i) => {
                const isEven = i % 2 === 0;
                return (
                  <TimelineEntry
                    key={entry.year}
                    entry={entry}
                    index={i}
                    isEven={isEven}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </Section>

      {/* ============================================================ */}
      {/*  CTA BANNER                                                  */}
      {/* ============================================================ */}
      <Section className="py-24 md:py-32">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <motion.div variants={fadeUp}>
            <h2 className="font-serif text-3xl font-bold md:text-4xl">
              <span className="gradient-text">Be Part of Our Story</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-gray-500">
              Join thousands of supporters helping us build a future where every
              woman can lead, create, and thrive.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link href="/get-involved">
                <motion.span
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="btn-gradient inline-flex items-center gap-2 rounded-full px-8 py-3.5 font-semibold text-white shadow-lg"
                >
                  Get Involved
                  <ChevronRight className="h-4 w-4" />
                </motion.span>
              </Link>
              <Link href="/programs">
                <motion.span
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="btn-gradient-royal inline-flex items-center gap-2 rounded-full px-8 py-3.5 font-semibold text-white shadow-lg"
                >
                  Explore Programs
                  <ChevronRight className="h-4 w-4" />
                </motion.span>
              </Link>
            </div>
          </motion.div>
        </div>
      </Section>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  TIMELINE ENTRY COMPONENT                                           */
/* ------------------------------------------------------------------ */
function TimelineEntry({
  entry,
  index,
  isEven,
}: {
  entry: (typeof timeline)[number];
  index: number;
  isEven: boolean;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.7,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`relative flex items-start gap-6 pl-16 md:pl-0 ${
        isEven ? "md:flex-row" : "md:flex-row-reverse"
      }`}
    >
      {/* Content card */}
      <div
        className={`flex-1 ${
          isEven ? "md:text-right md:pr-12" : "md:text-left md:pl-12"
        }`}
      >
        <div
          className={`card-hover inline-block rounded-2xl bg-white p-6 shadow-lg shadow-gray-200/50 ${
            isEven ? "md:ml-auto" : "md:mr-auto"
          }`}
        >
          <h4 className="font-serif text-lg font-bold text-gray-900">
            {entry.title}
          </h4>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-gray-500">
            {entry.description}
          </p>
        </div>
      </div>

      {/* Year badge (center on desktop, left on mobile) */}
      <div className="absolute left-0 top-0 z-10 flex items-center justify-center md:static md:shrink-0">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-teal-500 to-royal-600 text-xs font-bold text-white shadow-lg shadow-teal-500/30 ring-4 ring-white">
          {entry.year.slice(2)}
        </div>
      </div>

      {/* Empty spacer for opposite side (desktop only) */}
      <div className="hidden flex-1 md:block" />
    </motion.div>
  );
}
