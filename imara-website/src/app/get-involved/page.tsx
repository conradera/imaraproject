"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
  Users,
  Handshake,
  Heart,
  HeartHandshake,
  ChevronRight,
  ChevronDown,
  Quote,
  CheckCircle2,
  Sparkles,
  Star,
  TrendingUp,
  Award,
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
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.section
      ref={ref}
      id={id}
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
/*  WAYS TO CONTRIBUTE DATA                                            */
/* ------------------------------------------------------------------ */
interface ContributeCard {
  icon: React.ElementType;
  accent: string;
  accentBg: string;
  accentBorder: string;
  title: string;
  description: string;
  listLabel: string;
  listItems: string[];
  cta: string;
  ctaClass: string;
}

const contributeCards: ContributeCard[] = [
  {
    icon: Users,
    accent: "text-teal-600",
    accentBg: "bg-teal-600",
    accentBorder: "border-t-teal-600",
    title: "Become a Member",
    description:
      "Join our growing community of women changemakers. Access exclusive programs, events, mentorship, and a network that empowers.",
    listLabel: "Benefits",
    listItems: [
      "Access to all programs",
      "Mentorship matching",
      "Event invitations",
      "Community forum access",
    ],
    cta: "Join Now",
    ctaClass: "btn-gradient",
  },
  {
    icon: Handshake,
    accent: "text-royal-700",
    accentBg: "bg-royal-700",
    accentBorder: "border-t-royal-700",
    title: "Partner With Us",
    description:
      "Collaborate with The Imara Project to amplify impact. We partner with corporations, NGOs, government agencies, and academic institutions.",
    listLabel: "Benefits",
    listItems: [
      "Brand alignment with SDGs",
      "CSR impact reporting",
      "Co-branded programs",
      "Access to talent pipeline",
    ],
    cta: "Explore Partnerships",
    ctaClass: "btn-gradient-royal",
  },
  {
    icon: Heart,
    accent: "text-gold-500",
    accentBg: "bg-gold-500",
    accentBorder: "border-t-gold-500",
    title: "Sponsor a Program",
    description:
      "Your sponsorship directly funds programs that transform women's lives. Choose a program to support and see your impact grow.",
    listLabel: "Sponsorship Tiers",
    listItems: [
      "Bronze: $500",
      "Silver: $2,000",
      "Gold: $5,000",
      "Platinum: $10,000+",
    ],
    cta: "Become a Sponsor",
    ctaClass: "gold-gradient",
  },
  {
    icon: HeartHandshake,
    accent: "text-teal-700",
    accentBg: "bg-teal-700",
    accentBorder: "border-t-teal-700",
    title: "Volunteer",
    description:
      "Share your skills, time, and expertise. We need mentors, trainers, event coordinators, content creators, and more.",
    listLabel: "Volunteer Roles",
    listItems: [
      "Mentors",
      "Workshop Facilitators",
      "Event Volunteers",
      "Content Creators",
    ],
    cta: "Apply to Volunteer",
    ctaClass: "btn-gradient",
  },
];

/* ------------------------------------------------------------------ */
/*  IMPACT STATS DATA                                                  */
/* ------------------------------------------------------------------ */
const impactStats = [
  { value: "5,000+", label: "Women in our community", icon: Users },
  { value: "50+", label: "Corporate partners", icon: Handshake },
  { value: "200+", label: "Active volunteers", icon: HeartHandshake },
  { value: "$2M+", label: "Raised for programs", icon: TrendingUp },
];

/* ------------------------------------------------------------------ */
/*  TESTIMONIAL DATA                                                   */
/* ------------------------------------------------------------------ */
const testimonials = [
  {
    quote:
      "Partnering with Imara has been transformative for our CSR goals. The transparency and impact reporting exceeded our expectations.",
    name: "Sarah Chen",
    role: "Head of CSR, TechCorp Africa",
    accent: "border-l-teal-600",
    initials: "SC",
    bgGradient: "from-teal-500 to-teal-700",
  },
  {
    quote:
      "Volunteering as a mentor at Imara gave me more than I gave. Watching women build their dreams is the most rewarding experience.",
    name: "David Omondi",
    role: "Volunteer Mentor",
    accent: "border-l-royal-600",
    initials: "DO",
    bgGradient: "from-royal-500 to-royal-700",
  },
];

/* ------------------------------------------------------------------ */
/*  FAQ DATA                                                           */
/* ------------------------------------------------------------------ */
const faqs = [
  {
    question: "How do I become a member?",
    answer:
      "Simply fill out the membership form above with your details and area of interest. Our team will review your application and get back to you within 48 hours with next steps, including access to our community platform and upcoming events.",
  },
  {
    question: "What are the membership fees?",
    answer:
      "Basic membership is free and gives you access to our community forum, select events, and newsletters. Premium tiers start at $10/month and unlock full program access, priority mentorship matching, exclusive masterclasses, and more.",
  },
  {
    question: "Can organizations partner with Imara?",
    answer:
      "Absolutely! We welcome corporate, NGO, and institutional partnerships. We offer flexible partnership models including program sponsorships, co-branded initiatives, employee volunteering programs, and strategic collaborations. Reach out through the partnership inquiry form or contact us directly.",
  },
  {
    question: "How much time does volunteering require?",
    answer:
      "We have flexible opportunities ranging from 2 hours per week to full-time project-based roles. Whether you can mentor one hour a month or coordinate a full workshop series, there is a place for you. We match your availability with the right opportunity.",
  },
  {
    question: "Is my sponsorship tax-deductible?",
    answer:
      "Yes, The Imara Project is a registered non-profit organization. All sponsorships and donations are tax-deductible to the extent allowed by law. We provide official receipts and annual impact reports to all our sponsors for their records.",
  },
];

/* ================================================================== */
/*  MAIN PAGE COMPONENT                                                */
/* ================================================================== */
export default function GetInvolvedPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    country: "",
    interest: "",
    message: "",
  });

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
  };

  return (
    <div className="min-h-screen bg-white">
      {/* ============================================================ */}
      {/*  1. PAGE HERO                                                */}
      {/* ============================================================ */}
      <section className="relative flex h-[50vh] min-h-[380px] items-center justify-center overflow-hidden bg-gradient-to-br from-royal-900 via-teal-800 to-royal-800">
        {/* Pattern overlay */}
        <div className="african-pattern absolute inset-0 z-0" />

        {/* Floating decorative shapes */}
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
          <div className="animate-float-slow absolute -top-20 -left-20 h-72 w-72 rounded-full bg-teal-400/10 blur-3xl" />
          <div className="animate-float absolute -right-16 top-1/3 h-56 w-56 rounded-full bg-royal-400/10 blur-3xl" />
          <div className="animate-float-slow absolute bottom-0 left-1/3 h-48 w-48 rounded-full bg-gold-400/8 blur-2xl" />
          <div className="animate-float absolute top-16 right-[15%] h-16 w-16 rotate-45 rounded-lg border border-white/10" />
          <div className="animate-float-slow absolute bottom-20 left-[10%] h-12 w-12 rotate-12 rounded-full border border-gold-400/20" />
          <div className="animate-float absolute top-1/2 right-[8%] h-8 w-8 rounded-full bg-teal-300/15" />
        </div>

        {/* Dark overlay for readability */}
        <div className="absolute inset-0 bg-black/10" />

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
            <span className="font-medium text-white/90">Get Involved</span>
          </motion.nav>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-5xl font-bold leading-tight text-white md:text-6xl"
          >
            Get Involved
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/75 md:text-xl"
          >
            There are many ways to be part of the change. Find your path to
            impact.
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
      {/*  2. WAYS TO CONTRIBUTE                                       */}
      {/* ============================================================ */}
      <Section className="py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <motion.div variants={fadeUp} className="mb-16 text-center">
            <span className="mb-3 inline-block rounded-full bg-teal-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-teal-700">
              Make a Difference
            </span>
            <h2 className="font-serif text-4xl font-bold md:text-5xl">
              <span className="gradient-text">Ways to Contribute</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-gray-500">
              Whether you join as a member, partner, sponsor, or volunteer —
              every contribution moves us closer to a world where women thrive.
            </p>
          </motion.div>

          <motion.div
            variants={stagger}
            className="grid gap-8 md:grid-cols-2"
          >
            {contributeCards.map((card, i) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.title}
                  variants={fadeUp}
                  custom={i}
                  className={`card-hover group relative overflow-hidden rounded-2xl border-t-4 ${card.accentBorder} bg-white p-8 shadow-lg`}
                >
                  {/* Hover glow */}
                  <div
                    className={`absolute -bottom-16 -right-16 h-40 w-40 rounded-full ${card.accentBg} opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-10`}
                  />

                  <div className="relative">
                    {/* Icon circle */}
                    <div
                      className={`mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br ${
                        card.title === "Become a Member"
                          ? "from-teal-50 to-teal-100"
                          : card.title === "Partner With Us"
                            ? "from-royal-50 to-royal-100"
                            : card.title === "Sponsor a Program"
                              ? "from-gold-50 to-gold-100"
                              : "from-teal-50 to-teal-100"
                      }`}
                    >
                      <Icon className={`h-7 w-7 ${card.accent}`} />
                    </div>

                    {/* Title */}
                    <h3 className="font-serif text-2xl font-bold text-gray-900">
                      {card.title}
                    </h3>
                    <p className="mt-3 leading-relaxed text-gray-600">
                      {card.description}
                    </p>

                    {/* Benefits / Tiers list */}
                    <div className="mt-5">
                      <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-gray-400">
                        {card.listLabel}
                      </p>
                      <ul className="space-y-2">
                        {card.listItems.map((item) => (
                          <li
                            key={item}
                            className="flex items-center gap-2 text-sm text-gray-600"
                          >
                            <CheckCircle2
                              className={`h-4 w-4 shrink-0 ${card.accent}`}
                            />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* CTA Button */}
                    <motion.button
                      whileHover={{ scale: 1.03, y: -1 }}
                      whileTap={{ scale: 0.97 }}
                      className={`mt-7 inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-semibold text-white shadow-lg ${
                        card.ctaClass === "gold-gradient"
                          ? "bg-gradient-to-r from-gold-400 to-gold-600"
                          : card.ctaClass === "btn-gradient-royal"
                            ? "btn-gradient-royal"
                            : "btn-gradient"
                      }`}
                    >
                      {card.cta}
                      <ChevronRight className="h-4 w-4" />
                    </motion.button>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </Section>

      {/* Section Divider */}
      <div className="section-divider mx-auto max-w-xs" />

      {/* ============================================================ */}
      {/*  3. MEMBERSHIP FORM SECTION                                  */}
      {/* ============================================================ */}
      <Section className="py-24 md:py-32" id="join">
        <div className="mx-auto max-w-6xl px-6">
          <motion.div variants={fadeUp} className="mb-16 text-center">
            <span className="mb-3 inline-block rounded-full bg-royal-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-royal-700">
              Membership
            </span>
            <h2 className="font-serif text-4xl font-bold md:text-5xl">
              <span className="gradient-text">Join Our Community</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-gray-500">
              Take the first step toward becoming part of a powerful network of
              women changemakers.
            </p>
          </motion.div>

          <div className="grid items-start gap-12 lg:grid-cols-2">
            {/* Form */}
            <motion.div variants={fadeUp} custom={0}>
              <form
                onSubmit={handleSubmit}
                className="space-y-5 rounded-2xl border border-gray-100 bg-white p-8 shadow-lg"
              >
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="fullName"
                    className="mb-1.5 block text-sm font-medium text-gray-700"
                  >
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    placeholder="Enter your full name"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-gray-900 placeholder-gray-400 transition focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 focus:outline-none"
                    required
                  />
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="mb-1.5 block text-sm font-medium text-gray-700"
                  >
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-gray-900 placeholder-gray-400 transition focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 focus:outline-none"
                    required
                  />
                </div>

                {/* Phone */}
                <div>
                  <label
                    htmlFor="phone"
                    className="mb-1.5 block text-sm font-medium text-gray-700"
                  >
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="+254 700 000 000"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-gray-900 placeholder-gray-400 transition focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 focus:outline-none"
                  />
                </div>

                {/* Country */}
                <div>
                  <label
                    htmlFor="country"
                    className="mb-1.5 block text-sm font-medium text-gray-700"
                  >
                    Country
                  </label>
                  <select
                    id="country"
                    name="country"
                    value={formData.country}
                    onChange={handleInputChange}
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-gray-900 transition focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 focus:outline-none"
                    required
                  >
                    <option value="">Select your country</option>
                    <option value="Kenya">Kenya</option>
                    <option value="Uganda">Uganda</option>
                    <option value="Tanzania">Tanzania</option>
                    <option value="Rwanda">Rwanda</option>
                    <option value="Nigeria">Nigeria</option>
                    <option value="South Africa">South Africa</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                {/* Area of Interest */}
                <div>
                  <label
                    htmlFor="interest"
                    className="mb-1.5 block text-sm font-medium text-gray-700"
                  >
                    Area of Interest
                  </label>
                  <select
                    id="interest"
                    name="interest"
                    value={formData.interest}
                    onChange={handleInputChange}
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-gray-900 transition focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 focus:outline-none"
                    required
                  >
                    <option value="">Select your area of interest</option>
                    <option value="Entrepreneurship">Entrepreneurship</option>
                    <option value="Technology">Technology</option>
                    <option value="Finance">Finance</option>
                    <option value="Mentorship">Mentorship</option>
                    <option value="Advocacy">Advocacy</option>
                    <option value="All">All</option>
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="mb-1.5 block text-sm font-medium text-gray-700"
                  >
                    Brief Message / Motivation
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={4}
                    placeholder="Tell us why you want to join The Imara Project..."
                    className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 text-gray-900 placeholder-gray-400 transition focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 focus:outline-none"
                  />
                </div>

                {/* Submit */}
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02, y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  className="btn-gradient w-full rounded-xl py-4 text-base font-semibold text-white shadow-lg"
                >
                  Submit Application
                </motion.button>
              </form>
            </motion.div>

            {/* Right side: Info panel */}
            <motion.div variants={fadeUp} custom={1} className="space-y-8">
              {/* Image placeholder */}
              <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-teal-600 via-teal-700 to-royal-800 p-8 shadow-xl">
                <div className="african-pattern absolute inset-0 opacity-30" />
                <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-white/10 blur-2xl animate-float-slow" />
                <div className="absolute -bottom-8 -left-8 h-32 w-32 rounded-full bg-white/5 blur-xl animate-float" />

                <div className="relative z-10">
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm">
                    <Sparkles className="h-7 w-7 text-white" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-white">
                    Why Join Imara?
                  </h3>
                  <p className="mt-3 leading-relaxed text-white/80">
                    When you join our community, you gain access to a powerful
                    ecosystem of support, opportunity, and sisterhood that
                    spans the continent.
                  </p>

                  {/* Mini stats */}
                  <div className="mt-8 grid grid-cols-2 gap-4">
                    <div className="rounded-xl bg-white/10 p-4 backdrop-blur-sm">
                      <p className="font-serif text-2xl font-bold text-white">
                        12+
                      </p>
                      <p className="mt-1 text-xs text-white/70">
                        Countries reached
                      </p>
                    </div>
                    <div className="rounded-xl bg-white/10 p-4 backdrop-blur-sm">
                      <p className="font-serif text-2xl font-bold text-white">
                        92%
                      </p>
                      <p className="mt-1 text-xs text-white/70">
                        Member satisfaction
                      </p>
                    </div>
                    <div className="rounded-xl bg-white/10 p-4 backdrop-blur-sm">
                      <p className="font-serif text-2xl font-bold text-white">
                        6
                      </p>
                      <p className="mt-1 text-xs text-white/70">
                        Core programs
                      </p>
                    </div>
                    <div className="rounded-xl bg-white/10 p-4 backdrop-blur-sm">
                      <p className="font-serif text-2xl font-bold text-white">
                        150+
                      </p>
                      <p className="mt-1 text-xs text-white/70">
                        Active mentors
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Inspiring quote */}
              <div className="relative rounded-2xl border border-gray-100 bg-gradient-to-br from-gold-50/50 to-white p-8">
                <Quote className="absolute top-4 left-4 h-8 w-8 text-gold-300/50" />
                <div className="relative">
                  <blockquote className="pt-4 text-lg font-medium leading-relaxed text-gray-700 italic">
                    &ldquo;When you invest in a woman, you invest in a family, a
                    community, and a generation.&rdquo;
                  </blockquote>
                  <p className="mt-4 text-sm font-semibold text-gold-600">
                    — Amara Kimani, Founder
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </Section>

      {/* ============================================================ */}
      {/*  4. IMPACT NUMBERS                                           */}
      {/* ============================================================ */}
      <Section className="bg-teal-50 py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <motion.div variants={fadeUp} className="mb-16 text-center">
            <span className="mb-3 inline-block rounded-full bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-teal-700 shadow-sm">
              Our Reach
            </span>
            <h2 className="font-serif text-4xl font-bold md:text-5xl">
              <span className="gradient-text">
                The Impact of Getting Involved
              </span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-gray-500">
              Every member, partner, volunteer, and sponsor contributes to these
              growing numbers.
            </p>
          </motion.div>

          <motion.div
            variants={stagger}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {impactStats.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  variants={fadeUp}
                  custom={i}
                  className="card-hover group rounded-2xl bg-white p-8 text-center shadow-lg"
                >
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-teal-50 transition-colors duration-300 group-hover:bg-teal-100">
                    <Icon className="h-6 w-6 text-teal-600" />
                  </div>
                  <p className="gradient-text font-serif text-4xl font-bold md:text-5xl">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-sm font-medium text-gray-500">
                    {stat.label}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </Section>

      {/* Section Divider */}
      <div className="section-divider mx-auto max-w-xs" />

      {/* ============================================================ */}
      {/*  5. TESTIMONIALS                                             */}
      {/* ============================================================ */}
      <Section className="py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <motion.div variants={fadeUp} className="mb-16 text-center">
            <span className="mb-3 inline-block rounded-full bg-teal-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-teal-700">
              Voices of Impact
            </span>
            <h2 className="font-serif text-4xl font-bold md:text-5xl">
              <span className="gradient-text">
                What Our Partners & Volunteers Say
              </span>
            </h2>
          </motion.div>

          <motion.div
            variants={stagger}
            className="grid gap-8 md:grid-cols-2"
          >
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                variants={fadeUp}
                custom={i}
                className={`card-hover relative overflow-hidden rounded-2xl border-l-4 ${t.accent} bg-white p-8 shadow-lg`}
              >
                {/* Decorative quote mark */}
                <Quote className="absolute top-4 right-4 h-10 w-10 text-gray-100" />

                <div className="relative">
                  {/* Stars */}
                  <div className="mb-4 flex gap-1">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-4 w-4 fill-gold-400 text-gold-400"
                      />
                    ))}
                  </div>

                  <blockquote className="text-lg leading-relaxed text-gray-700">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>

                  <div className="mt-6 flex items-center gap-4">
                    {/* Avatar */}
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br ${t.bgGradient}`}
                    >
                      <span className="text-sm font-bold text-white">
                        {t.initials}
                      </span>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{t.name}</p>
                      <p className="text-sm text-gray-500">{t.role}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </Section>

      {/* ============================================================ */}
      {/*  6. FAQ SECTION                                              */}
      {/* ============================================================ */}
      <Section className="bg-gradient-to-b from-gray-50 to-white py-24 md:py-32">
        <div className="mx-auto max-w-3xl px-6">
          <motion.div variants={fadeUp} className="mb-16 text-center">
            <span className="mb-3 inline-block rounded-full bg-royal-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-royal-700">
              FAQ
            </span>
            <h2 className="font-serif text-4xl font-bold md:text-5xl">
              <span className="gradient-text">Frequently Asked Questions</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-gray-500">
              Everything you need to know about getting involved with The Imara
              Project.
            </p>
          </motion.div>

          <motion.div variants={stagger} className="space-y-4">
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                custom={i}
                className="overflow-hidden rounded-xl border border-gray-200 bg-white transition-shadow duration-300 hover:shadow-md"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="flex w-full items-center justify-between px-6 py-5 text-left"
                >
                  <span className="pr-4 font-semibold text-gray-900">
                    {faq.question}
                  </span>
                  <motion.div
                    animate={{ rotate: openFaq === i ? 180 : 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="shrink-0"
                  >
                    <ChevronDown className="h-5 w-5 text-gray-400" />
                  </motion.div>
                </button>

                <AnimatePresence initial={false}>
                  {openFaq === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div className="border-t border-gray-100 px-6 py-5">
                        <p className="leading-relaxed text-gray-600">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </Section>

      {/* ============================================================ */}
      {/*  CTA BANNER                                                  */}
      {/* ============================================================ */}
      <section className="relative overflow-hidden bg-gradient-to-br from-teal-700 to-royal-800">
        <div className="african-pattern absolute inset-0" />
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-20 -left-20 h-72 w-72 rounded-full bg-teal-400/10 blur-3xl animate-float-slow" />
          <div className="absolute -bottom-16 -right-16 h-64 w-64 rounded-full bg-royal-400/10 blur-3xl animate-float" />
          <div className="absolute top-1/2 left-[10%] h-3 w-3 rounded-full bg-gold-400/60 animate-float" />
          <div className="absolute top-[30%] right-[15%] h-2 w-2 rounded-full bg-gold-300/40 animate-float-slow" />
        </div>

        <div className="relative z-10 mx-auto max-w-4xl px-6 py-24 text-center lg:py-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <Award className="mx-auto mb-6 h-12 w-12 text-gold-400" />
            <h2 className="font-serif text-4xl font-bold text-white md:text-5xl">
              Ready to Make an Impact?
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.7,
              delay: 0.15,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-white/80"
          >
            Join thousands of supporters building a future where every woman can
            lead, create, and thrive.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.7,
              delay: 0.3,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Link href="/contact">
              <motion.span
                whileHover={{ scale: 1.06, y: -2 }}
                whileTap={{ scale: 0.96 }}
                className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-base font-bold shadow-xl transition-shadow duration-300 hover:shadow-2xl"
              >
                <span className="gradient-text">Contact Us</span>
                <ChevronRight className="h-5 w-5 text-teal-700" />
              </motion.span>
            </Link>
            <Link href="/programs">
              <motion.span
                whileHover={{ scale: 1.06, y: -2 }}
                whileTap={{ scale: 0.96 }}
                className="inline-flex items-center gap-2 rounded-full border-2 border-white/30 px-8 py-4 text-base font-bold text-white transition-colors duration-300 hover:border-white/60 hover:bg-white/10"
              >
                Explore Programs
                <ChevronRight className="h-5 w-5" />
              </motion.span>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
