"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  ChevronRight,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  CheckCircle2,
  Building2,
  ExternalLink,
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
/*  DATA                                                               */
/* ------------------------------------------------------------------ */
const contactDetails = [
  {
    icon: Mail,
    label: "Email",
    value: "hello@theimara.org",
    href: "mailto:hello@theimara.org",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+254 700 000 000",
    href: "tel:+254700000000",
  },
  {
    icon: MapPin,
    label: "Address",
    value: "Imara House, Westlands, Nairobi, Kenya",
    href: null,
  },
  {
    icon: Clock,
    label: "Working Hours",
    value: "Mon - Fri: 8:00 AM - 6:00 PM (EAT)",
    href: null,
  },
];

const socialLinks = [
  { icon: Facebook, label: "Facebook", href: "#" },
  { icon: Twitter, label: "Twitter", href: "#" },
  { icon: Instagram, label: "Instagram", href: "#" },
  { icon: Linkedin, label: "LinkedIn", href: "#" },
];

const subjectOptions = [
  "General Inquiry",
  "Partnership",
  "Sponsorship",
  "Volunteering",
  "Media",
  "Programs",
  "Other",
];

const offices = [
  {
    city: "Nairobi",
    label: "HQ",
    address: "Imara House, Westlands, Nairobi, Kenya",
    description: "Main headquarters",
    phone: "+254 700 000 000",
  },
  {
    city: "Kampala",
    label: "Office",
    address: "Innovation Village, Ntinda, Kampala, Uganda",
    description: "East Africa hub",
    phone: "+256 700 000 000",
  },
  {
    city: "Kigali",
    label: "Office",
    address: "Kigali Heights, KG 7 Ave, Kigali, Rwanda",
    description: "Central Africa hub",
    phone: "+250 700 000 000",
  },
];

/* ================================================================== */
/*  MAIN PAGE COMPONENT                                                */
/* ================================================================== */
export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    agree: false,
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]:
        type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* ============================================================ */}
      {/*  1. PAGE HERO                                                */}
      {/* ============================================================ */}
      <section className="relative flex h-[50vh] min-h-[380px] items-center justify-center overflow-hidden bg-gradient-to-br from-teal-700 via-royal-800 to-teal-900">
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
            <span className="text-white/90">Contact</span>
          </motion.nav>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-5xl font-bold leading-tight text-white md:text-6xl"
          >
            Contact Us
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/75 md:text-xl"
          >
            Let&apos;s Build Impact Together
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
      {/*  2. CONTACT INFO + FORM                                      */}
      {/* ============================================================ */}
      <Section className="py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-10 lg:grid-cols-5">
            {/* ---- Left Column: Contact Information ---- */}
            <motion.div
              variants={fadeUp}
              custom={0}
              className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-teal-800 to-royal-900 p-8 lg:col-span-2"
            >
              {/* Decorative floating shapes inside the card */}
              <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <div className="animate-float-slow absolute -top-10 -right-10 h-40 w-40 rounded-full bg-white/5" />
                <div className="animate-float absolute bottom-10 -left-6 h-24 w-24 rounded-full bg-teal-400/10" />
                <div className="animate-float-slow absolute top-1/2 right-4 h-12 w-12 rotate-45 rounded-md bg-gold-400/10" />
              </div>

              <div className="relative z-10">
                <h3 className="font-serif text-2xl font-bold text-white">
                  Get In Touch
                </h3>
                <div className="mt-2 h-1 w-12 rounded-full bg-gradient-to-r from-gold-300 to-gold-500" />

                <div className="mt-8 space-y-6">
                  {contactDetails.map((item) => {
                    const Icon = item.icon;
                    const content = (
                      <div className="flex items-start gap-4">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10">
                          <Icon className="h-5 w-5 text-teal-300" />
                        </div>
                        <div>
                          <p className="text-xs font-medium uppercase tracking-wider text-teal-300/70">
                            {item.label}
                          </p>
                          <p className="mt-0.5 text-sm leading-relaxed text-white/90">
                            {item.value}
                          </p>
                        </div>
                      </div>
                    );

                    return item.href ? (
                      <a
                        key={item.label}
                        href={item.href}
                        className="block transition-opacity hover:opacity-80"
                      >
                        {content}
                      </a>
                    ) : (
                      <div key={item.label}>{content}</div>
                    );
                  })}
                </div>

                {/* Social media links */}
                <div className="mt-10">
                  <p className="mb-4 text-xs font-medium uppercase tracking-wider text-teal-300/70">
                    Follow Us
                  </p>
                  <div className="flex gap-3">
                    {socialLinks.map((social) => {
                      const Icon = social.icon;
                      return (
                        <motion.a
                          key={social.label}
                          href={social.href}
                          aria-label={social.label}
                          whileHover={{ scale: 1.1, y: -2 }}
                          whileTap={{ scale: 0.95 }}
                          className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-white transition-colors hover:bg-white/20"
                        >
                          <Icon className="h-4 w-4" />
                        </motion.a>
                      );
                    })}
                  </div>
                </div>

                <p className="mt-10 text-sm italic text-teal-200/60">
                  We&apos;d love to hear from you.
                </p>
              </div>
            </motion.div>

            {/* ---- Right Column: Contact Form ---- */}
            <motion.div
              variants={fadeUp}
              custom={1}
              className="rounded-2xl bg-white p-8 shadow-xl lg:col-span-3"
            >
              <AnimatePresence mode="wait">
                {submitted ? (
                  /* ---- Success State ---- */
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="flex min-h-[460px] flex-col items-center justify-center text-center"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{
                        duration: 0.5,
                        delay: 0.2,
                        type: "spring",
                        stiffness: 200,
                      }}
                      className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-100"
                    >
                      <CheckCircle2 className="h-10 w-10 text-green-600" />
                    </motion.div>
                    <h3 className="font-serif text-3xl font-bold text-gray-900">
                      Message Sent!
                    </h3>
                    <p className="mt-3 max-w-sm text-gray-500">
                      Thank you for reaching out. We&apos;ll get back to you
                      within 24 hours.
                    </p>
                    <motion.button
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({
                          name: "",
                          email: "",
                          phone: "",
                          subject: "",
                          message: "",
                          agree: false,
                        });
                      }}
                      className="btn-gradient mt-8 rounded-xl px-8 py-3 font-semibold text-white"
                    >
                      Send Another Message
                    </motion.button>
                  </motion.div>
                ) : (
                  /* ---- Form ---- */
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-5"
                  >
                    <div>
                      <h3 className="font-serif text-2xl font-bold text-gray-900">
                        Send Us a Message
                      </h3>
                      <p className="mt-1 text-sm text-gray-500">
                        Fill in the form below and we&apos;ll respond as soon as
                        possible.
                      </p>
                    </div>

                    {/* Full Name */}
                    <div>
                      <label
                        htmlFor="name"
                        className="mb-1.5 block text-sm font-medium text-gray-700"
                      >
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <motion.input
                        whileFocus={{ scale: 1.01 }}
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-900 placeholder-gray-400 transition-all focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 focus:outline-none"
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label
                        htmlFor="email"
                        className="mb-1.5 block text-sm font-medium text-gray-700"
                      >
                        Email Address <span className="text-red-500">*</span>
                      </label>
                      <motion.input
                        whileFocus={{ scale: 1.01 }}
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-900 placeholder-gray-400 transition-all focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 focus:outline-none"
                      />
                    </div>

                    {/* Phone (optional) */}
                    <div>
                      <label
                        htmlFor="phone"
                        className="mb-1.5 block text-sm font-medium text-gray-700"
                      >
                        Phone Number{" "}
                        <span className="text-gray-400">(optional)</span>
                      </label>
                      <motion.input
                        whileFocus={{ scale: 1.01 }}
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+254 700 000 000"
                        className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-900 placeholder-gray-400 transition-all focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 focus:outline-none"
                      />
                    </div>

                    {/* Subject */}
                    <div>
                      <label
                        htmlFor="subject"
                        className="mb-1.5 block text-sm font-medium text-gray-700"
                      >
                        Subject <span className="text-red-500">*</span>
                      </label>
                      <motion.select
                        whileFocus={{ scale: 1.01 }}
                        id="subject"
                        name="subject"
                        required
                        value={formData.subject}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 transition-all focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 focus:outline-none"
                      >
                        <option value="" disabled>
                          Select a subject
                        </option>
                        {subjectOptions.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </motion.select>
                    </div>

                    {/* Message */}
                    <div>
                      <label
                        htmlFor="message"
                        className="mb-1.5 block text-sm font-medium text-gray-700"
                      >
                        Message <span className="text-red-500">*</span>
                      </label>
                      <motion.textarea
                        whileFocus={{ scale: 1.01 }}
                        id="message"
                        name="message"
                        rows={5}
                        required
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell us how we can help..."
                        className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-900 placeholder-gray-400 transition-all focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 focus:outline-none"
                      />
                    </div>

                    {/* Privacy Checkbox */}
                    <div className="flex items-start gap-3">
                      <input
                        type="checkbox"
                        id="agree"
                        name="agree"
                        required
                        checked={formData.agree}
                        onChange={handleChange}
                        className="mt-0.5 h-4 w-4 rounded border-gray-300 text-teal-600 focus:ring-teal-500"
                      />
                      <label
                        htmlFor="agree"
                        className="text-sm leading-relaxed text-gray-500"
                      >
                        I agree to the{" "}
                        <Link
                          href="#"
                          className="font-medium text-teal-600 underline decoration-teal-300 transition-colors hover:text-teal-700"
                        >
                          privacy policy
                        </Link>
                      </label>
                    </div>

                    {/* Submit */}
                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.02, y: -1 }}
                      whileTap={{ scale: 0.98 }}
                      className="btn-gradient w-full rounded-xl py-4 text-base font-semibold text-white shadow-lg"
                    >
                      Send Message
                    </motion.button>
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </Section>

      {/* Section Divider */}
      <div className="section-divider mx-auto max-w-xs" />

      {/* ============================================================ */}
      {/*  3. MAP SECTION                                              */}
      {/* ============================================================ */}
      <Section className="py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <motion.div variants={fadeUp} className="mb-12 text-center">
            <span className="mb-3 inline-block rounded-full bg-teal-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-teal-700">
              Find Us
            </span>
            <h2 className="font-serif text-4xl font-bold md:text-5xl">
              <span className="gradient-text">Visit Our Headquarters</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-gray-500">
              Visit us at our Nairobi headquarters
            </p>
          </motion.div>

          {/* Map placeholder */}
          <motion.div
            variants={fadeUp}
            custom={1}
            className="overflow-hidden rounded-2xl"
          >
            <div className="flex h-[400px] flex-col items-center justify-center bg-gray-100">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-teal-100">
                <MapPin className="h-8 w-8 text-teal-600" />
              </div>
              <p className="font-serif text-2xl font-semibold text-gray-400">
                Map
              </p>
              <p className="mt-2 text-sm text-gray-400">
                Interactive map coming soon
              </p>
            </div>
          </motion.div>

          {/* Address below map */}
          <motion.div
            variants={fadeUp}
            custom={2}
            className="mt-6 flex flex-col items-center justify-between gap-4 sm:flex-row"
          >
            <div className="flex items-center gap-3">
              <MapPin className="h-5 w-5 text-teal-600" />
              <span className="text-gray-600">
                Imara House, Westlands, Nairobi, Kenya
              </span>
            </div>
            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-semibold text-teal-600 transition-colors hover:text-teal-700"
            >
              Get Directions
              <ExternalLink className="h-4 w-4" />
            </a>
          </motion.div>
        </div>
      </Section>

      {/* Section Divider */}
      <div className="section-divider mx-auto max-w-xs" />

      {/* ============================================================ */}
      {/*  4. OFFICE LOCATIONS                                         */}
      {/* ============================================================ */}
      <Section className="py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <motion.div variants={fadeUp} className="mb-16 text-center">
            <span className="mb-3 inline-block rounded-full bg-teal-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-teal-700">
              Locations
            </span>
            <h2 className="font-serif text-4xl font-bold md:text-5xl">
              <span className="gradient-text">Our Offices</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-gray-500">
              Serving communities across East and Central Africa
            </p>
          </motion.div>

          <motion.div
            variants={stagger}
            className="grid gap-8 md:grid-cols-3"
          >
            {offices.map((office, i) => (
              <motion.div
                key={office.city}
                variants={fadeUp}
                custom={i}
                className="card-hover rounded-xl bg-white p-6 shadow-md"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-teal-50 to-teal-100">
                  <Building2 className="h-6 w-6 text-teal-700" />
                </div>
                <h4 className="font-serif text-xl font-bold text-gray-900">
                  {office.city}{" "}
                  <span className="text-sm font-normal text-teal-600">
                    {office.label}
                  </span>
                </h4>
                <p className="mt-1 text-xs font-medium uppercase tracking-wider text-gray-400">
                  {office.description}
                </p>
                <div className="mt-4 space-y-2">
                  <div className="flex items-start gap-2 text-sm text-gray-600">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal-500" />
                    <span>{office.address}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Phone className="h-4 w-4 shrink-0 text-teal-500" />
                    <span>{office.phone}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </Section>

      {/* ============================================================ */}
      {/*  5. CTA SECTION                                              */}
      {/* ============================================================ */}
      <Section className="bg-gradient-to-br from-teal-50 to-royal-50 py-24 md:py-32">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <motion.div variants={fadeUp}>
            <h2 className="font-serif text-3xl font-bold md:text-4xl">
              <span className="gradient-text">
                Let&apos;s Build Impact Together
              </span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-gray-500">
              Whether you&apos;re a woman entrepreneur, a potential partner, or
              someone who believes in our mission &mdash; we want to connect with
              you.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link href="/get-involved">
                <motion.span
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="btn-gradient inline-flex items-center gap-2 rounded-full px-8 py-3.5 font-semibold text-white shadow-lg"
                >
                  Join Our Community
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
