"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import {
  Search,
  ShoppingCart,
  Star,
  ChevronRight,
  Sparkles,
  Store,
  Heart,
  BadgeCheck,
  Package,
  CreditCard,
  HandHeart,
  Users,
  ArrowRight,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  DATA                                                               */
/* ------------------------------------------------------------------ */

const categories = [
  "All",
  "Fashion & Textiles",
  "Beauty & Skincare",
  "Food & Agriculture",
  "Handcrafts",
  "Tech Products",
  "Home & Living",
  "Jewelry",
  "Art & Decor",
];

interface Product {
  name: string;
  vendor: string;
  price: string;
  rating: number;
  emoji: string;
  gradient: string;
}

const products: Product[] = [
  {
    name: "Handwoven Kikoy Scarf",
    vendor: "Mama Zuri Textiles",
    price: "KES 2,500",
    rating: 4,
    emoji: "🧣",
    gradient: "from-teal-400 to-teal-600",
  },
  {
    name: "Organic Shea Butter Set",
    vendor: "Amara Beauty Co.",
    price: "KES 1,800",
    rating: 5,
    emoji: "🧴",
    gradient: "from-gold-300 to-gold-500",
  },
  {
    name: "Beaded Maasai Necklace",
    vendor: "Naserian Crafts",
    price: "KES 3,200",
    rating: 5,
    emoji: "📿",
    gradient: "from-royal-400 to-royal-600",
  },
  {
    name: "Arabica Coffee Blend",
    vendor: "Wanjiku Farms",
    price: "KES 950",
    rating: 4,
    emoji: "☕",
    gradient: "from-teal-600 to-teal-800",
  },
  {
    name: "Ankara Laptop Sleeve",
    vendor: "TechSista Designs",
    price: "KES 2,000",
    rating: 4,
    emoji: "💻",
    gradient: "from-royal-500 to-teal-600",
  },
  {
    name: "Natural Honey Collection",
    vendor: "Bee Women Collective",
    price: "KES 1,200",
    rating: 5,
    emoji: "🍯",
    gradient: "from-gold-400 to-gold-600",
  },
  {
    name: "Ceramic Vase Set",
    vendor: "Imara Pottery Studio",
    price: "KES 4,500",
    rating: 4,
    emoji: "🏺",
    gradient: "from-teal-500 to-royal-600",
  },
  {
    name: "Handmade Soap Collection",
    vendor: "Pure Mama Naturals",
    price: "KES 800",
    rating: 5,
    emoji: "🧼",
    gradient: "from-teal-300 to-teal-500",
  },
];

const steps = [
  {
    number: "01",
    title: "Browse",
    description:
      "Explore products from verified women-owned businesses across Africa.",
    icon: Search,
  },
  {
    number: "02",
    title: "Shop",
    description: "Add items to cart and checkout securely with trusted payment.",
    icon: CreditCard,
  },
  {
    number: "03",
    title: "Impact",
    description:
      "Your purchase directly supports women entrepreneurs and their families.",
    icon: HandHeart,
  },
  {
    number: "04",
    title: "Connect",
    description:
      "Join our community and follow your favorite vendors on their journey.",
    icon: Users,
  },
];

/* ------------------------------------------------------------------ */
/*  ANIMATION VARIANTS                                                 */
/* ------------------------------------------------------------------ */

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.08, ease: "easeOut" as const },
  }),
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.15 },
  },
};

const staggerItem = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

/* ------------------------------------------------------------------ */
/*  STAR RATING COMPONENT                                              */
/* ------------------------------------------------------------------ */

function StarRating({ rating }: { rating: number }) {
  return (
    <span className="inline-flex gap-0.5 text-sm" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          className={`w-3.5 h-3.5 ${
            n <= rating
              ? "fill-gold-400 text-gold-400"
              : "fill-gray-200 text-gray-200"
          }`}
        />
      ))}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/*  PAGE COMPONENT                                                     */
/* ------------------------------------------------------------------ */

export default function MarketplacePage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  /* refs for useInView */
  const productsRef = useRef(null);
  const spotlightRef = useRef(null);
  const ctaRef = useRef(null);
  const stepsRef = useRef(null);

  const productsInView = useInView(productsRef, { once: true, margin: "-80px" });
  const spotlightInView = useInView(spotlightRef, { once: true, margin: "-80px" });
  const ctaInView = useInView(ctaRef, { once: true, margin: "-80px" });
  const stepsInView = useInView(stepsRef, { once: true, margin: "-80px" });

  return (
    <div className="min-h-screen bg-white">
      {/* ============================== HERO ============================== */}
      <section className="relative h-[50vh] min-h-[420px] flex items-center justify-center overflow-hidden">
        {/* Gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-teal-700 via-teal-800 to-royal-800" />
        {/* African pattern overlay */}
        <div className="absolute inset-0 african-pattern" />
        {/* Decorative orbs */}
        <div className="absolute top-10 left-[15%] w-72 h-72 rounded-full bg-teal-400/10 blur-3xl" />
        <div className="absolute bottom-10 right-[10%] w-96 h-96 rounded-full bg-royal-400/10 blur-3xl" />

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          {/* Breadcrumb */}
          <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mb-8 flex items-center justify-center gap-2 text-sm text-white/60"
          >
            <Link
              href="/"
              className="hover:text-white transition-colors duration-200"
            >
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-white/90 font-medium">Marketplace</span>
          </motion.nav>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="font-serif text-5xl md:text-6xl font-bold text-white mb-5 leading-tight"
          >
            Shop Women-Owned Brands
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="text-lg md:text-xl text-teal-100/80 max-w-2xl mx-auto mb-8 leading-relaxed"
          >
            Every purchase empowers a woman entrepreneur. Discover unique
            products crafted with passion and purpose.
          </motion.p>

          {/* Search bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="max-w-xl mx-auto"
          >
            <div className="relative">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                className="w-full pl-14 pr-6 py-4 rounded-full bg-white text-gray-800
                  placeholder:text-gray-400 shadow-xl shadow-black/10 focus:outline-none
                  focus:ring-2 focus:ring-gold-400 transition-all duration-300 text-base"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* ======================== CATEGORY FILTERS ======================== */}
      <section className="sticky top-[60px] z-30 bg-white/90 backdrop-blur-xl border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-1 -mb-1">
            {categories.map((cat, i) => (
              <motion.button
                key={cat}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: i * 0.04 }}
                onClick={() => setActiveCategory(cat)}
                className={`whitespace-nowrap px-5 py-2 rounded-full text-sm font-medium
                  transition-all duration-300 shrink-0 ${
                    activeCategory === cat
                      ? "bg-gradient-to-r from-teal-600 to-teal-700 text-white shadow-md shadow-teal-600/20"
                      : "bg-white text-teal-700 border border-teal-200 hover:border-teal-400 hover:bg-teal-50"
                  }`}
              >
                {cat}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* ======================== PRODUCT GRID ======================== */}
      <section ref={productsRef} className="max-w-7xl mx-auto px-6 py-16 lg:py-20">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={productsInView ? "visible" : "hidden"}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {products.map((product) => (
            <motion.article
              key={product.name}
              variants={staggerItem}
              className="card-hover group bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm"
            >
              {/* Image placeholder */}
              <div className="relative aspect-square overflow-hidden">
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${product.gradient} opacity-90`}
                />
                {/* Women-Owned badge */}
                <div className="absolute top-3 left-3 z-10">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-gold-400 text-[0.65rem] font-bold text-teal-900 uppercase tracking-wide shadow-md">
                    <BadgeCheck className="w-3 h-3" />
                    Women-Owned
                  </span>
                </div>
                {/* Wishlist button */}
                <button
                  className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-white/20
                    backdrop-blur-sm flex items-center justify-center text-white
                    hover:bg-white/40 transition-all duration-200"
                  aria-label="Add to wishlist"
                >
                  <Heart className="w-4 h-4" />
                </button>
                {/* Emoji product placeholder */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-7xl drop-shadow-lg group-hover:scale-110 transition-transform duration-500">
                    {product.emoji}
                  </span>
                </div>
              </div>

              {/* Card body */}
              <div className="p-4">
                <h3 className="font-medium text-gray-900 text-[0.95rem] leading-snug mb-1 line-clamp-1">
                  {product.name}
                </h3>
                <p className="text-sm text-teal-600 mb-2">{product.vendor}</p>
                <div className="flex items-center justify-between mb-3">
                  <span className="font-bold text-gray-900 text-base">
                    {product.price}
                  </span>
                  <StarRating rating={product.rating} />
                </div>
                <button
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl
                    border-2 border-teal-600 text-teal-700 text-sm font-semibold
                    hover:bg-teal-600 hover:text-white transition-all duration-300
                    group/btn"
                >
                  <ShoppingCart className="w-4 h-4" />
                  Add to Cart
                </button>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </section>

      {/* Divider */}
      <div className="section-divider mx-6 lg:mx-12" />

      {/* ====================== VENDOR SPOTLIGHT ====================== */}
      <section ref={spotlightRef} className="max-w-7xl mx-auto px-6 py-16 lg:py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={spotlightInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-50 text-gold-600 text-sm font-semibold mb-4">
            <Sparkles className="w-4 h-4" />
            Featured Vendor
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={spotlightInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-teal-50 via-white to-gold-50 border border-teal-100"
        >
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-teal-100/40 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-gold-100/40 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4" />

          <div className="relative z-10 flex flex-col lg:flex-row items-center gap-8 lg:gap-14 p-8 md:p-12">
            {/* Vendor avatar / placeholder */}
            <div className="shrink-0 w-48 h-48 md:w-56 md:h-56 rounded-2xl bg-gradient-to-br from-teal-400 to-teal-600 flex items-center justify-center shadow-xl shadow-teal-600/20">
              <span className="text-8xl">🧵</span>
            </div>

            {/* Vendor info */}
            <div className="flex-1 text-center lg:text-left">
              <h3 className="font-serif text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                Mama Zuri Textiles
              </h3>
              <p className="text-teal-600 font-medium mb-4 flex items-center justify-center lg:justify-start gap-2">
                <Store className="w-4 h-4" />
                Founded by Grace Wanjiku
              </p>
              <p className="text-gray-600 leading-relaxed mb-6 max-w-xl">
                What started as a small weaving project in Nairobi&apos;s Kibera
                community has grown into a thriving textile brand employing over
                30 women artisans. Grace&apos;s vision of preserving traditional
                Kenyan weaving techniques while creating modern, marketable
                products has transformed lives and revived cultural heritage.
                Every piece tells a story of resilience and artistry.
              </p>

              {/* Stats */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 mb-8">
                <div className="text-center">
                  <p className="text-2xl font-bold text-teal-700">150+</p>
                  <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">
                    Products
                  </p>
                </div>
                <div className="w-px h-10 bg-gray-200" />
                <div className="text-center">
                  <p className="text-2xl font-bold text-teal-700 flex items-center gap-1">
                    4.8
                    <Star className="w-5 h-5 fill-gold-400 text-gold-400" />
                  </p>
                  <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">
                    Rating
                  </p>
                </div>
                <div className="w-px h-10 bg-gray-200" />
                <div className="text-center">
                  <p className="text-2xl font-bold text-teal-700">Since 2021</p>
                  <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">
                    Member
                  </p>
                </div>
              </div>

              <Link
                href="/marketplace"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full btn-gradient
                  text-white font-semibold shadow-lg shadow-teal-600/20 hover:shadow-xl
                  hover:shadow-teal-600/30 transition-all duration-300"
              >
                Visit Store
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Divider */}
      <div className="section-divider mx-6 lg:mx-12" />

      {/* ======================== HOW IT WORKS ======================== */}
      <section ref={stepsRef} className="max-w-7xl mx-auto px-6 py-16 lg:py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={stepsInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-50 text-teal-700 text-sm font-semibold mb-4">
            <Package className="w-4 h-4" />
            Simple Process
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            How It Works
          </h2>
          <p className="text-gray-500 max-w-lg mx-auto">
            Shopping with purpose has never been easier.
          </p>
        </motion.div>

        <div className="relative">
          {/* Connecting line (desktop only) */}
          <div className="hidden lg:block absolute top-16 left-[12%] right-[12%] h-0.5 border-t-2 border-dashed border-teal-200" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                animate={stepsInView ? "visible" : "hidden"}
                className="relative flex flex-col items-center text-center"
              >
                {/* Numbered circle */}
                <div className="relative mb-5">
                  <div
                    className="w-14 h-14 rounded-full bg-gradient-to-br from-teal-600 to-royal-700
                      flex items-center justify-center shadow-lg shadow-teal-600/20 relative z-10"
                  >
                    <step.icon className="w-6 h-6 text-white" />
                  </div>
                  {/* Glow ring */}
                  <div className="absolute inset-0 rounded-full bg-teal-400/20 blur-md scale-125" />
                </div>
                <span className="text-xs font-bold text-teal-500 tracking-widest uppercase mb-2">
                  Step {step.number}
                </span>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed max-w-[240px]">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="section-divider mx-6 lg:mx-12" />

      {/* ==================== VENDOR SIGNUP CTA ==================== */}
      <section ref={ctaRef} className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-royal-50 via-white to-teal-50" />
        {/* Decorative elements */}
        <div className="absolute top-0 right-[20%] w-96 h-96 bg-royal-100/30 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-[10%] w-80 h-80 bg-teal-100/30 rounded-full blur-3xl" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 lg:py-28">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            {/* Left content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={ctaInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="flex-1 text-center lg:text-left"
            >
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 leading-tight">
                Are You a Woman{" "}
                <span className="gradient-text">Entrepreneur?</span>
              </h2>
              <p className="text-lg text-gray-600 mb-8 max-w-lg mx-auto lg:mx-0 leading-relaxed">
                Join our marketplace and reach thousands of conscious consumers
                who believe in supporting women-led businesses.
              </p>

              <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
                <Link
                  href="/get-involved"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-full btn-gradient-royal
                    text-white font-semibold shadow-lg shadow-royal-700/20 hover:shadow-xl
                    hover:shadow-royal-700/30 transition-all duration-300"
                >
                  Become a Vendor
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/about"
                  className="text-royal-700 font-semibold hover:text-teal-700 transition-colors duration-200 flex items-center gap-1"
                >
                  Learn More
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>

            {/* Right: benefits */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={ctaInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="flex-1 w-full max-w-md"
            >
              <div className="bg-white/70 backdrop-blur-sm rounded-2xl border border-white/80 shadow-xl shadow-gray-200/40 p-8">
                <h3 className="font-semibold text-gray-900 mb-6 text-lg">
                  What You Get
                </h3>
                <ul className="space-y-5">
                  {[
                    {
                      text: "Zero listing fees for first 3 months",
                      icon: "🎁",
                    },
                    { text: "Marketing support & brand visibility", icon: "📣" },
                    {
                      text: "Business mentorship from industry leaders",
                      icon: "🌱",
                    },
                    {
                      text: "Community of 500+ women vendors",
                      icon: "👩\u200D💼",
                    },
                  ].map((benefit) => (
                    <li key={benefit.text} className="flex items-start gap-4">
                      <span className="text-2xl shrink-0">{benefit.icon}</span>
                      <span className="text-gray-700 font-medium pt-0.5">
                        {benefit.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
