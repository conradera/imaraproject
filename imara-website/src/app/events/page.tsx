"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import {
  Calendar,
  MapPin,
  Clock,
  ArrowRight,
  ChevronRight,
  Send,
  Users,
  Newspaper,
  Tag,
  Mail,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Reusable animated wrapper                                          */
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
/*  Data                                                               */
/* ------------------------------------------------------------------ */
type EventType =
  | "All"
  | "Market Day"
  | "Women Brunch"
  | "Masterclass"
  | "Workshop";

interface EventItem {
  title: string;
  date: string;
  time: string;
  location: string;
  type: Exclude<EventType, "All">;
  description: string;
  cta: string;
  day: number;
  month: string;
}

const filterTabs: EventType[] = [
  "All",
  "Market Day",
  "Women Brunch",
  "Masterclass",
  "Workshop",
];

const events: EventItem[] = [
  {
    title: "Imara Market Day - March Edition",
    date: "March 15, 2026",
    time: "9:00 AM - 5:00 PM",
    location: "Nairobi Innovation Hub",
    type: "Market Day",
    description:
      "Monthly marketplace featuring 50+ women-owned businesses showcasing handcrafted goods, fashion, food, and innovative products.",
    cta: "Register Now",
    day: 15,
    month: "MAR",
  },
  {
    title: "Women in Tech Bootcamp Cohort 8",
    date: "April 1 - June 30, 2026",
    time: "Full-time program",
    location: "Virtual & Nairobi",
    type: "Workshop",
    description:
      "12-week intensive coding bootcamp for women transitioning into tech careers. Covers web development, UX design, and data science.",
    cta: "Apply Now",
    day: 1,
    month: "APR",
  },
  {
    title: "Imara Women Brunch - Q2",
    date: "April 20, 2026",
    time: "10:00 AM - 1:00 PM",
    location: "The Sarova Stanley, Nairobi",
    type: "Women Brunch",
    description:
      "Networking brunch with keynote speaker Dr. Wangari Muta on resilience and leadership in African entrepreneurship.",
    cta: "RSVP",
    day: 20,
    month: "APR",
  },
  {
    title: "Financial Literacy Masterclass",
    date: "May 5, 2026",
    time: "2:00 PM - 5:00 PM",
    location: "Virtual",
    type: "Masterclass",
    description:
      "Learn investment strategies and financial planning from leading women in finance. Includes personal budgeting and wealth building.",
    cta: "Register",
    day: 5,
    month: "MAY",
  },
  {
    title: "Refugee Women Skills Workshop",
    date: "May 15-17, 2026",
    time: "9:00 AM - 3:00 PM",
    location: "Kakuma, Kenya",
    type: "Workshop",
    description:
      "Three-day intensive skills training for refugee women covering tailoring, digital literacy, and small business management.",
    cta: "Learn More",
    day: 15,
    month: "MAY",
  },
  {
    title: "Imara Market Day - April Edition",
    date: "April 12, 2026",
    time: "9:00 AM - 5:00 PM",
    location: "Kigali Convention Centre",
    type: "Market Day",
    description:
      "Expanding to Rwanda! Our first Kigali market day featuring local women entrepreneurs and cross-border business connections.",
    cta: "Register Now",
    day: 12,
    month: "APR",
  },
];

const typeBadgeStyles: Record<
  Exclude<EventType, "All">,
  { bg: string; text: string; dot: string }
> = {
  "Market Day": {
    bg: "bg-teal-100",
    text: "text-teal-700",
    dot: "bg-teal-500",
  },
  "Women Brunch": {
    bg: "bg-gold-100",
    text: "text-gold-600",
    dot: "bg-gold-500",
  },
  Masterclass: {
    bg: "bg-teal-100",
    text: "text-teal-700",
    dot: "bg-teal-500",
  },
  Workshop: {
    bg: "bg-royal-100",
    text: "text-royal-700",
    dot: "bg-royal-500",
  },
};

const dateSidebarStyles: Record<Exclude<EventType, "All">, string> = {
  "Market Day": "from-teal-600 to-teal-700",
  "Women Brunch": "from-gold-400 to-gold-600",
  Masterclass: "from-teal-500 to-teal-700",
  Workshop: "from-royal-600 to-royal-800",
};

interface BlogPost {
  title: string;
  date: string;
  category: string;
  excerpt: string;
  gradient: string;
  categoryColor: string;
}

const blogPosts: BlogPost[] = [
  {
    title: "How Imara Finance Changed My Life: Grace's Story",
    date: "February 28, 2026",
    category: "Impact Stories",
    excerpt:
      "From a small roadside stall to a thriving textile business, Grace Wanjiku shares her journey of transformation through financial literacy and micro-funding...",
    gradient: "from-teal-600 via-teal-700 to-royal-800",
    categoryColor: "bg-teal-100 text-teal-700",
  },
  {
    title: "Imara Partners with UN Women for 2026 Expansion",
    date: "February 15, 2026",
    category: "Partnerships",
    excerpt:
      "A landmark partnership that will extend our programs to five new countries across East and West Africa, impacting over 10,000 additional women...",
    gradient: "from-royal-600 via-royal-700 to-teal-800",
    categoryColor: "bg-royal-100 text-royal-700",
  },
  {
    title: "5 Lessons from Our Women in Tech Graduates",
    date: "February 1, 2026",
    category: "Tech & Innovation",
    excerpt:
      "Our latest cohort of women technologists share the lessons that transformed their careers, from imposter syndrome to landing dream roles...",
    gradient: "from-gold-400 via-teal-600 to-royal-700",
    categoryColor: "bg-gold-100 text-gold-600",
  },
];

/* ------------------------------------------------------------------ */
/*  Calendar helper – March 2026                                       */
/* ------------------------------------------------------------------ */
function getMarchCalendar() {
  // March 2026 starts on a Sunday (day 0)
  const firstDay = 0; // Sunday
  const daysInMonth = 31;
  const weeks: (number | null)[][] = [];
  let currentWeek: (number | null)[] = [];

  // Fill leading empty cells
  for (let i = 0; i < firstDay; i++) {
    currentWeek.push(null);
  }

  for (let day = 1; day <= daysInMonth; day++) {
    currentWeek.push(day);
    if (currentWeek.length === 7) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
  }

  // Fill trailing empty cells
  if (currentWeek.length > 0) {
    while (currentWeek.length < 7) {
      currentWeek.push(null);
    }
    weeks.push(currentWeek);
  }

  return weeks;
}

// Event dates in March with their types for calendar dots
const marchEventDates: { day: number; type: Exclude<EventType, "All"> }[] = [
  { day: 15, type: "Market Day" },
];

const calendarDotColors: Record<Exclude<EventType, "All">, string> = {
  "Market Day": "bg-teal-500",
  "Women Brunch": "bg-gold-500",
  Masterclass: "bg-teal-400",
  Workshop: "bg-royal-500",
};

/* ------------------------------------------------------------------ */
/*  PAGE COMPONENT                                                     */
/* ------------------------------------------------------------------ */
export default function EventsPage() {
  const [activeFilter, setActiveFilter] = useState<EventType>("All");
  const [email, setEmail] = useState("");

  const filteredEvents =
    activeFilter === "All"
      ? events
      : events.filter((e) => e.type === activeFilter);

  const marchWeeks = getMarchCalendar();

  return (
    <div className="overflow-hidden">
      {/* ============================================================ */}
      {/*  1. PAGE HERO                                                */}
      {/* ============================================================ */}
      <section className="relative flex h-[50vh] min-h-[400px] flex-col items-center justify-center bg-gradient-to-br from-teal-800 via-royal-800 to-teal-900 px-6 text-center">
        {/* African pattern overlay */}
        <div className="african-pattern pointer-events-none absolute inset-0" />

        {/* Floating shapes */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="animate-float absolute -top-10 left-[8%] h-48 w-48 rounded-full bg-white/5" />
          <div className="animate-float-slow absolute right-[12%] top-[15%] h-28 w-28 rotate-45 rounded-md bg-gold-400/10" />
          <div className="animate-float absolute bottom-[15%] right-[20%] h-36 w-36 rounded-full bg-teal-300/10" />
          <div className="animate-float-slow absolute bottom-[25%] left-[6%] h-16 w-16 rounded-full bg-gold-300/15" />
          <div className="animate-float absolute left-[35%] top-[10%] h-12 w-12 rotate-45 rounded-sm bg-white/10" />
        </div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="relative z-10 max-w-3xl"
        >
          {/* Breadcrumb */}
          <motion.nav
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mb-6 flex items-center justify-center gap-2 text-sm text-teal-200/70"
          >
            <Link
              href="/"
              className="transition-colors hover:text-white"
            >
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-white">Events & News</span>
          </motion.nav>

          <h1 className="font-serif text-5xl font-bold text-white md:text-6xl">
            Events & News
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-teal-100"
          >
            Stay connected with the latest happenings, upcoming events, and
            inspiring stories from our community
          </motion.p>
        </motion.div>
      </section>

      {/* ============================================================ */}
      {/*  2. UPCOMING EVENTS                                          */}
      {/* ============================================================ */}
      <section className="bg-white py-24 px-6">
        <div className="mx-auto max-w-6xl">
          <AnimatedSection className="text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-teal-100">
              <Calendar className="h-6 w-6 text-teal-700" />
            </div>
            <h2 className="font-serif text-4xl font-bold text-teal-900 md:text-5xl">
              Upcoming Events
            </h2>
            <div className="mx-auto mt-3 h-1 w-20 rounded-full bg-gradient-to-r from-gold-400 to-gold-600" />
          </AnimatedSection>

          {/* Filter Tabs */}
          <AnimatedSection delay={0.15} className="mt-10">
            <div className="flex flex-wrap items-center justify-center gap-3">
              {filterTabs.map((tab) => (
                <motion.button
                  key={tab}
                  onClick={() => setActiveFilter(tab)}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className={`rounded-full px-6 py-2.5 text-sm font-semibold transition-all duration-300 ${
                    activeFilter === tab
                      ? "btn-gradient text-white shadow-md"
                      : "bg-teal-50 text-teal-700 hover:bg-teal-100"
                  }`}
                >
                  {tab === "All" ? "All Events" : tab}
                </motion.button>
              ))}
            </div>
          </AnimatedSection>

          {/* Event Cards Grid */}
          <motion.div
            layout
            className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filteredEvents.map((event, i) => {
              const badgeStyle = typeBadgeStyles[event.type];
              const sidebarGrad = dateSidebarStyles[event.type];

              return (
                <AnimatedSection key={event.title} delay={i * 0.1}>
                  <motion.div
                    layout
                    className="group relative flex overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-100 card-hover h-full"
                  >
                    {/* Date Sidebar */}
                    <div
                      className={`flex w-20 shrink-0 flex-col items-center justify-center bg-gradient-to-b ${sidebarGrad} p-3 text-white`}
                    >
                      <span className="text-xs font-bold uppercase tracking-wider opacity-80">
                        {event.month}
                      </span>
                      <span className="font-serif text-3xl font-bold">
                        {event.day}
                      </span>
                    </div>

                    {/* Card Content */}
                    <div className="flex flex-1 flex-col p-5">
                      {/* Type Badge */}
                      <span
                        className={`inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${badgeStyle.bg} ${badgeStyle.text}`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${badgeStyle.dot}`}
                        />
                        {event.type}
                      </span>

                      <h3 className="mt-3 font-serif text-lg font-bold leading-snug text-teal-900 group-hover:text-teal-700 transition-colors">
                        {event.title}
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-teal-700/70">
                        {event.description}
                      </p>

                      {/* Meta info */}
                      <div className="mt-4 space-y-1.5">
                        <div className="flex items-center gap-2 text-xs text-teal-600/70">
                          <Calendar className="h-3.5 w-3.5" />
                          <span>{event.date}</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-teal-600/70">
                          <Clock className="h-3.5 w-3.5" />
                          <span>{event.time}</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-teal-600/70">
                          <MapPin className="h-3.5 w-3.5" />
                          <span>{event.location}</span>
                        </div>
                      </div>

                      {/* CTA Button */}
                      <div className="mt-auto pt-5">
                        <motion.button
                          whileHover={{ scale: 1.03 }}
                          whileTap={{ scale: 0.97 }}
                          className="btn-gradient w-full rounded-lg px-5 py-2.5 text-sm font-semibold text-white"
                        >
                          {event.cta}
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                </AnimatedSection>
              );
            })}
          </motion.div>

          {/* Empty state */}
          {filteredEvents.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-16 text-center"
            >
              <Calendar className="mx-auto h-12 w-12 text-teal-300" />
              <p className="mt-4 font-serif text-xl text-teal-700">
                No events in this category yet.
              </p>
              <p className="mt-2 text-sm text-teal-600/60">
                Check back soon or explore other categories!
              </p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Divider */}
      <div className="section-divider mx-auto max-w-4xl" />

      {/* ============================================================ */}
      {/*  3. CALENDAR VIEW                                            */}
      {/* ============================================================ */}
      <section className="bg-gradient-to-br from-teal-50 to-royal-50 py-24 px-6">
        <div className="mx-auto max-w-4xl">
          <AnimatedSection className="text-center">
            <h2 className="font-serif text-3xl font-bold text-teal-900 md:text-4xl">
              March 2026
            </h2>
            <p className="mt-2 text-teal-700/70">
              Events calendar at a glance
            </p>
            <div className="mx-auto mt-3 h-1 w-20 rounded-full bg-gradient-to-r from-gold-400 to-gold-600" />
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <div className="mt-12 overflow-hidden rounded-2xl bg-white shadow-lg ring-1 ring-teal-100">
              {/* Calendar Header */}
              <div className="bg-gradient-to-r from-teal-700 to-royal-800 px-6 py-4">
                <h3 className="text-center font-serif text-xl font-bold text-white">
                  March 2026
                </h3>
              </div>

              {/* Day headers */}
              <div className="grid grid-cols-7 border-b border-teal-100">
                {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(
                  (day) => (
                    <div
                      key={day}
                      className="py-3 text-center text-xs font-bold uppercase tracking-wider text-teal-600"
                    >
                      {day}
                    </div>
                  )
                )}
              </div>

              {/* Calendar body */}
              <div className="divide-y divide-teal-50">
                {marchWeeks.map((week, wi) => (
                  <div key={wi} className="grid grid-cols-7">
                    {week.map((day, di) => {
                      const eventOnDay = day
                        ? marchEventDates.find((e) => e.day === day)
                        : null;
                      const isToday = day === 2; // March 2, 2026

                      return (
                        <div
                          key={di}
                          className={`relative flex min-h-[56px] flex-col items-center justify-center py-2 transition-colors ${
                            day
                              ? "hover:bg-teal-50/50"
                              : "bg-gray-50/30"
                          } ${
                            isToday
                              ? "bg-teal-50"
                              : ""
                          }`}
                        >
                          {day && (
                            <>
                              <span
                                className={`text-sm font-medium ${
                                  isToday
                                    ? "flex h-7 w-7 items-center justify-center rounded-full bg-teal-600 text-white"
                                    : eventOnDay
                                    ? "font-bold text-teal-800"
                                    : "text-teal-700/70"
                                }`}
                              >
                                {day}
                              </span>
                              {eventOnDay && (
                                <span
                                  className={`mt-1 h-1.5 w-1.5 rounded-full ${calendarDotColors[eventOnDay.type]}`}
                                />
                              )}
                            </>
                          )}
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>

              {/* Calendar Legend */}
              <div className="border-t border-teal-100 px-6 py-4">
                <div className="flex flex-wrap items-center justify-center gap-4 text-xs">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-teal-500" />
                    <span className="text-teal-700/70">Market Day / Masterclass</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-gold-500" />
                    <span className="text-teal-700/70">Women Brunch</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-royal-500" />
                    <span className="text-teal-700/70">Workshop</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-teal-600 text-[10px] font-bold text-white">
                      2
                    </span>
                    <span className="text-teal-700/70">Today</span>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  4. LATEST NEWS / BLOG                                       */}
      {/* ============================================================ */}
      <section className="bg-white py-24 px-6">
        <div className="mx-auto max-w-6xl">
          <AnimatedSection className="text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-royal-100">
              <Newspaper className="h-6 w-6 text-royal-700" />
            </div>
            <h2 className="font-serif text-4xl font-bold text-teal-900 md:text-5xl">
              Latest News & Stories
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-teal-700/70">
              Inspiring stories, partnerships, and milestones from our community
            </p>
            <div className="mx-auto mt-3 h-1 w-20 rounded-full bg-gradient-to-r from-gold-400 to-gold-600" />
          </AnimatedSection>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {blogPosts.map((post, i) => (
              <AnimatedSection key={post.title} delay={i * 0.15}>
                <div className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-100 card-hover h-full">
                  {/* Image placeholder */}
                  <div
                    className={`relative aspect-video bg-gradient-to-br ${post.gradient} overflow-hidden`}
                  >
                    {/* Decorative overlay elements */}
                    <div className="absolute inset-0 african-pattern opacity-20" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${post.categoryColor} backdrop-blur-sm`}
                      >
                        <Tag className="h-3 w-3" />
                        {post.category}
                      </span>
                    </div>
                    {/* Subtle floating icon */}
                    <div className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 backdrop-blur-sm">
                      <Newspaper className="h-5 w-5 text-white/70" />
                    </div>
                  </div>

                  {/* Card body */}
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-xs font-medium text-teal-600/60">
                      {post.date}
                    </p>

                    <h3 className="mt-2 font-serif text-xl font-bold leading-snug text-teal-900 group-hover:text-teal-700 transition-colors">
                      {post.title}
                    </h3>

                    <p className="mt-3 flex-1 text-sm leading-relaxed text-teal-700/70">
                      {post.excerpt}
                    </p>

                    <Link
                      href="#"
                      className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-600 transition-colors hover:text-royal-700"
                    >
                      Read More
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="section-divider mx-auto max-w-4xl" />

      {/* ============================================================ */}
      {/*  5. NEWSLETTER CTA                                           */}
      {/* ============================================================ */}
      <section className="bg-gradient-to-br from-teal-50 to-royal-50 py-24 px-6">
        <div className="mx-auto max-w-3xl">
          <AnimatedSection className="text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-teal-100">
              <Mail className="h-7 w-7 text-teal-700" />
            </div>
            <h2 className="font-serif text-4xl font-bold text-teal-900 md:text-5xl">
              Never Miss an Update
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-teal-700/70">
              Subscribe to our newsletter for event invitations, impact stories,
              and community updates delivered straight to your inbox.
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <div className="mt-10 flex flex-col items-center">
              <div className="flex w-full max-w-md flex-col gap-3 sm:flex-row">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="flex-1 rounded-full border border-teal-200 bg-white px-6 py-3.5 text-sm text-teal-900 placeholder:text-teal-400 outline-none transition-all focus:border-teal-500 focus:ring-2 focus:ring-teal-200"
                />
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="btn-gradient inline-flex items-center justify-center gap-2 rounded-full px-8 py-3.5 font-semibold text-white"
                >
                  Subscribe
                  <Send className="h-4 w-4" />
                </motion.button>
              </div>

              {/* Social proof */}
              <div className="mt-6 flex items-center gap-2 text-sm text-teal-600/70">
                <Users className="h-4 w-4" />
                <span>
                  Join <strong className="text-teal-700">5,000+</strong>{" "}
                  subscribers
                </span>
              </div>

              {/* Trust note */}
              <p className="mt-2 text-xs text-teal-500/50">
                No spam, ever. Unsubscribe anytime.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
