"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Youtube,
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  Heart,
  Globe,
} from "lucide-react";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Programs", href: "/programs" },
  { name: "Marketplace", href: "/marketplace" },
  { name: "Events", href: "/events" },
  { name: "Get Involved", href: "/get-involved" },
  { name: "Contact", href: "/contact" },
];

const programLinks = [
  { name: "Imara Finance", href: "/programs#imara-finance" },
  { name: "Women Refugee", href: "/programs#women-refugee" },
  { name: "Women in Tech", href: "/programs#women-in-tech" },
  { name: "Mentorship", href: "/programs#mentorship" },
  { name: "Market Day", href: "/programs#market-day" },
  { name: "Women Brunch", href: "/programs#women-brunch" },
];

const socialLinks = [
  { name: "Facebook", icon: Facebook, href: "https://facebook.com/theimara" },
  { name: "Twitter", icon: Twitter, href: "https://twitter.com/theimara" },
  { name: "Instagram", icon: Instagram, href: "https://instagram.com/theimara" },
  { name: "LinkedIn", icon: Linkedin, href: "https://linkedin.com/company/theimara" },
  { name: "YouTube", icon: Youtube, href: "https://youtube.com/@theimara" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut" as const,
    },
  },
};

export default function Footer() {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsSubscribed(true);
    setIsSubmitting(false);
    setEmail("");

    // Reset after 4 seconds
    setTimeout(() => setIsSubscribed(false), 4000);
  };

  return (
    <footer className="relative overflow-hidden">
      {/* Background with gradient and pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-teal-900 via-teal-900/95 to-royal-900" />
      <div className="absolute inset-0 african-pattern" />

      {/* Decorative glow elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-royal-500/10 rounded-full blur-3xl" />

      <div className="relative z-10">
        {/* Newsletter Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="border-b border-white/10"
        >
          <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-12 lg:py-16">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
              <div className="text-center lg:text-left max-w-lg">
                <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white mb-3">
                  Stay Connected with Imara
                </h3>
                <p className="text-teal-200/80 text-base leading-relaxed">
                  Join our community of changemakers. Get the latest updates on programs,
                  events, and stories of impact delivered to your inbox.
                </p>
              </div>

              <form
                onSubmit={handleSubscribe}
                className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto"
              >
                <div className="relative flex-1 lg:min-w-[320px]">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-teal-400/60" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    required
                    className="w-full pl-12 pr-4 py-3.5 bg-white/10 border border-white/15 rounded-xl
                      text-white placeholder:text-teal-300/40 focus:outline-none focus:ring-2
                      focus:ring-gold-400/50 focus:border-gold-400/50 transition-all duration-300
                      backdrop-blur-sm"
                  />
                </div>
                <motion.button
                  type="submit"
                  disabled={isSubmitting || isSubscribed}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-8 py-3.5 bg-gradient-to-r from-gold-400 to-gold-600 text-teal-900
                    font-semibold rounded-xl hover:from-gold-500 hover:to-gold-600
                    transition-all duration-300 shadow-lg shadow-gold-500/20
                    hover:shadow-gold-500/40 disabled:opacity-70 disabled:cursor-not-allowed
                    flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  {isSubscribed ? (
                    <>
                      <Heart className="w-4 h-4" />
                      Subscribed!
                    </>
                  ) : isSubmitting ? (
                    <span className="inline-block w-5 h-5 border-2 border-teal-900/30 border-t-teal-900 rounded-full animate-spin" />
                  ) : (
                    <>
                      Subscribe
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </motion.button>
              </form>
            </div>
          </div>
        </motion.div>

        {/* Main Footer Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-14 lg:py-20"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
            {/* Column 1: Brand */}
            <motion.div variants={itemVariants} className="sm:col-span-2 lg:col-span-1">
              <Link href="/" className="inline-block mb-5 group">
                <div className="flex items-center gap-1">
                  <span className="text-2xl font-serif font-bold tracking-wide text-white group-hover:text-teal-200 transition-colors duration-300">
                    IMARA
                  </span>
                  <span className="text-2xl font-serif font-bold tracking-wide gradient-text-gold">
                    {" "}PROJECT
                  </span>
                </div>
              </Link>

              <p className="text-gold-300 font-serif italic text-sm mb-4 tracking-wide">
                Empowering Women, Building Futures
              </p>

              <p className="text-teal-200/70 text-sm leading-relaxed mb-6 max-w-xs">
                The Imara Project is a movement dedicated to empowering women across Africa
                through innovation, financial inclusion, mentorship, and community building.
                We bridge ideas to impact, one woman at a time.
              </p>

              {/* SDG Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 border border-white/10">
                <Globe className="w-4 h-4 text-teal-400" />
                <span className="text-xs text-teal-300/80 font-medium">
                  Aligned with UN SDGs 1, 5, 8
                </span>
              </div>
            </motion.div>

            {/* Column 2: Quick Links */}
            <motion.div variants={itemVariants}>
              <h4 className="text-white font-semibold text-base mb-5 tracking-wide uppercase">
                Quick Links
              </h4>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-teal-200/70 hover:text-teal-400 text-sm transition-colors
                        duration-300 flex items-center gap-2 group"
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-teal-600 group-hover:bg-teal-400
                          transition-colors duration-300"
                      />
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Column 3: Programs */}
            <motion.div variants={itemVariants}>
              <h4 className="text-white font-semibold text-base mb-5 tracking-wide uppercase">
                Programs
              </h4>
              <ul className="space-y-3">
                {programLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-teal-200/70 hover:text-teal-400 text-sm transition-colors
                        duration-300 flex items-center gap-2 group"
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-teal-600 group-hover:bg-teal-400
                          transition-colors duration-300"
                      />
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Column 4: Contact & Social */}
            <motion.div variants={itemVariants}>
              <h4 className="text-white font-semibold text-base mb-5 tracking-wide uppercase">
                Get in Touch
              </h4>

              <ul className="space-y-4 mb-8">
                <li>
                  <a
                    href="mailto:hello@theimara.org"
                    className="flex items-start gap-3 group"
                  >
                    <Mail className="w-4 h-4 mt-0.5 text-teal-400 shrink-0" />
                    <span className="text-teal-200/70 text-sm group-hover:text-teal-400 transition-colors duration-300">
                      hello@theimara.org
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href="tel:+254700000000"
                    className="flex items-start gap-3 group"
                  >
                    <Phone className="w-4 h-4 mt-0.5 text-teal-400 shrink-0" />
                    <span className="text-teal-200/70 text-sm group-hover:text-teal-400 transition-colors duration-300">
                      +254 700 000 000
                    </span>
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 mt-0.5 text-teal-400 shrink-0" />
                  <span className="text-teal-200/70 text-sm">
                    Nairobi, Kenya
                  </span>
                </li>
              </ul>

              {/* Social Media Icons */}
              <div className="flex items-center gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="w-9 h-9 rounded-lg bg-white/10 border border-white/10
                      flex items-center justify-center text-teal-300/70
                      hover:bg-teal-400 hover:text-teal-900 hover:border-teal-400
                      transition-all duration-300 hover:scale-110 hover:shadow-lg
                      hover:shadow-teal-400/20"
                  >
                    <social.icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Divider */}
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div
            className="h-px"
            style={{
              background:
                "linear-gradient(90deg, transparent, rgba(45, 212, 191, 0.3), rgba(251, 191, 36, 0.3), rgba(45, 212, 191, 0.3), transparent)",
            }}
          />
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-6"
        >
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-teal-300/50 text-sm text-center sm:text-left">
              &copy; 2026 The Imara Project. All rights reserved.
            </p>

            <div className="flex items-center gap-6">
              <Link
                href="/privacy-policy"
                className="text-teal-300/50 hover:text-teal-400 text-sm transition-colors duration-300"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms-of-service"
                className="text-teal-300/50 hover:text-teal-400 text-sm transition-colors duration-300"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
