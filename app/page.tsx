'use client'

import Link from 'next/link'
import Image from 'next/image'

import { motion } from 'framer-motion'

import { Button } from '../components/ui/button'

import { AnimatedSection } from '../components/ui/animated-section'
import { AnimatedCounter } from '../components/ui/animated-counter'
// import caseStudyBoutique from "./assets/case-study-boutique.png";


import {
  MessageSquare,
  Search,
  Users,
  LineChart,
  CheckCircle2,
  ArrowRight,
  Star,
  Phone,
  FileText,
  Rocket,
  ShieldCheck,
  TrendingUp,
  MapPin,
  Layers,
  ChevronRight,
} from 'lucide-react'

const stats = [
  {
    value: 2.5,
    suffix: 'Cr+',
    prefix: '₹',
    label: 'Revenue Generated',
    desc: 'Across all client businesses',
    icon: TrendingUp,
    color: 'from-blue-500 to-indigo-600',
  },
  {
    value: 40,
    suffix: '+',
    prefix: '',
    label: 'Happy Clients',
    desc: 'Across Mumbai & Maharashtra',
    icon: Users,
    color: 'from-emerald-500 to-teal-600',
  },
  {
    value: 95,
    suffix: '%',
    prefix: '',
    label: 'Client Retention',
    desc: 'Month-over-month retention rate',
    icon: ShieldCheck,
    color: 'from-amber-500 to-orange-500',
  },
]

const services = [
  {
    icon: MessageSquare,
    title: 'WhatsApp Commerce',
    description:
      'Turn conversations into conversions with automated catalogs, order management, and follow-up sequences built on the official WhatsApp Business API.',
    tag: 'Most Popular',
    tagColor:
      'bg-emerald-50 text-emerald-700 border border-emerald-200',
    iconBg:
      'from-emerald-400 to-teal-500',
  },
  {
    icon: Search,
    title: 'Local SEO & Google Domination',
    description:
      'Own the local pack. We optimize your Google Business Profile and build citations so customers find you first — every time.',
    tag: 'High ROI',
    tagColor:
      'bg-blue-50 text-blue-700 border border-blue-200',
    iconBg:
      'from-blue-400 to-indigo-500',
  },
  {
    icon: Users,
    title: 'Customer Retention Engine',
    description:
      'Automated re-engagement flows, loyalty programs, and feedback loops that bring existing customers back 3× more often.',
    tag: 'Automation',
    tagColor:
      'bg-violet-50 text-violet-700 border border-violet-200',
    iconBg:
      'from-violet-400 to-purple-500',
  },
  {
    icon: LineChart,
    title: 'Business Growth Analytics',
    description:
      'Clear, real-time dashboards that tell you exactly where your leads come from and what generates the most revenue.',
    tag: 'Insights',
    tagColor:
      'bg-amber-50 text-amber-700 border border-amber-200',
    iconBg:
      'from-amber-400 to-orange-500',
  },
]

const steps = [
  {
    number: "01",
    icon: Phone,
    title: "Free Consultation",
    description: "We analyze your current digital presence and map every immediate growth opportunity — no fluff, just a clear action plan.",
  },
  {
    number: "02",
    icon: FileText,
    title: "Custom Strategy",
    description: "We build a tailored implementation plan targeting WhatsApp Commerce, Local SEO, and automation — specific to your business and city.",
  },
  {
    number: "03",
    icon: Rocket,
    title: "Grow & Scale",
    description: "We execute the strategy, build the automations, and hand you a predictable digital revenue machine ready to scale.",
  },
];

const testimonials = [
  {
    quote: "TheBaseline transformed our local pharmacy. We now get 30+ new patient inquiries via WhatsApp every month, fully automated.",
    name: "Dr. Ananya Sharma",
    business: "CityCare Clinic, Mumbai",
    result: "30+ leads/month",
    initials: "AS",
    color: "from-blue-500 to-indigo-600",
  },
  {
    quote: "I thought SEO was just a buzzword until Rakesh showed us the numbers. Our restaurant is now ranked #1 in our area on Google Maps.",
    name: "Vikram Desai",
    business: "Spice Route Dining",
    result: "#1 on Google Maps",
    initials: "VD",
    color: "from-emerald-500 to-teal-600",
  },
  {
    quote: "The WhatsApp commerce setup paid for itself in week two. Our boutique's monthly sales have tripled since we started.",
    name: "Meera Patel",
    business: "Elegance Boutique, Andheri",
    result: "3× monthly sales",
    initials: "MP",
    color: "from-violet-500 to-purple-600",
  },
];

const benefits = [
  { icon: Layers, title: "MERN Stack Expertise", desc: "Modern, fast, secure custom tools built on production-grade infrastructure." },
  { icon: TrendingUp, title: "Proven ROI", desc: "Average 2–10× return on investment across client portfolio, tracked with real data." },
  { icon: MapPin, title: "India-Specific Strategy", desc: "Built for Indian markets — WhatsApp-first, local SEO-focused, vernacular-ready." },
  { icon: ShieldCheck, title: "Transparent Pricing", desc: "Fixed setup fee + flat monthly retainer. No hidden charges, ever." },
];



export default function HomePage() {
  return (
    <div className="w-full">
      {/* HERO */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50/40 to-white">
        {/* Background mesh */}
        <div
          className="absolute inset-0 opacity-30 pointer-events-none"
          style={{
            backgroundImage:
              `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%232563eb' fill-opacity='0.06'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />

        {/* Floating blobs */}
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl pointer-events-none" />

        <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-indigo-400/10 rounded-full blur-3xl pointer-events-none" />

        {/* Hero image */}
        <div className="absolute inset-0 opacity-[0.07] pointer-events-none">
          <Image
            src="/assets/hero-bg.png"
            alt=""
            fill
            className="object-cover"
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10 pt-16 pb-24 w-full">
          <div className="max-w-4xl mx-auto text-center">
            <AnimatedSection>
              <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full border border-blue-100 shadow-sm text-sm font-medium text-slate-600 mb-8">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />

                Trusted by 50+ ambitious Indian
                businesses
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.08}>
              <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-slate-900 mb-6 leading-[1.08]">
                Transform Your Local Business{' '}

                <span
                  className="bg-clip-text text-transparent"
                  style={{
                    backgroundImage:
                      'linear-gradient(135deg, #2563EB 0%, #6366f1 50%, #8b5cf6 100%)',
                  }}
                >
                  Into A Digital Powerhouse
                </span>
              </h1>
            </AnimatedSection>

            <AnimatedSection delay={0.15}>
              <p className="text-xl text-slate-500 mb-10 max-w-2xl mx-auto leading-relaxed">
                WhatsApp Commerce, Local SEO,
                and Smart Automation — built
                for Indian small businesses.
              </p>
            </AnimatedSection>

            <AnimatedSection
              delay={0.22}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
            >
              <Button
                size="lg"
                className="w-full sm:w-auto text-base h-13 px-8"
                asChild
              >
                <Link
                  href="/contact"
                  className="flex items-center gap-2"
                >
                  Get Free Audit

                  <ArrowRight size={16} />
                </Link>
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="w-full sm:w-auto text-base h-13 px-8 bg-white"
                asChild
              >
                <Link href="/services">
                  View Packages
                </Link>
              </Button>
            </AnimatedSection>

            <AnimatedSection delay={0.28}>
              <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-slate-500">
                {[
                  '30-day money-back guarantee',
                  'No long-term contracts',
                  'Results in 60 days',
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2"
                  >
                    <CheckCircle2
                      size={15}
                      className="text-emerald-500"
                    />

                    {item}
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="py-20 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {stats.map((stat, i) => {
              const Icon = stat.icon

              return (
                <AnimatedSection
                  key={i}
                  delay={i * 0.1}
                >
                  <div className="relative group p-8 rounded-2xl border border-slate-100 bg-white hover:border-slate-200 hover:shadow-lg transition-all duration-300 overflow-hidden">
                    <div
                      className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-5 shadow-sm`}
                    >
                      <Icon
                        size={22}
                        className="text-white"
                      />
                    </div>

                    <div className="text-4xl font-extrabold text-slate-900 mb-1 tracking-tight">
                      {stat.prefix}

                      <AnimatedCounter
                        from={0}
                        to={stat.value}
                        format={(v) =>
                          stat.value % 1 !== 0
                            ? v.toFixed(1)
                            : String(
                              Math.round(v)
                            )
                        }
                      />

                      {stat.suffix}
                    </div>

                    <p className="font-semibold text-slate-800 mb-1">
                      {stat.label}
                    </p>

                    <p className="text-sm text-slate-400">
                      {stat.desc}
                    </p>
                  </div>
                </AnimatedSection>
              )
            })}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-primary mb-4 px-3 py-1 bg-primary/8 rounded-full">
              What We Build
            </span>

            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Four Growth Engines For Your
              Business
            </h2>

            <p className="text-lg text-slate-500">
              Every service is built on
              production-grade code.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {services.map((service, index) => {
              const Icon = service.icon

              return (
                <AnimatedSection
                  key={index}
                  delay={index * 0.08}
                >
                  <div className="group h-full bg-white rounded-2xl border border-slate-200/80 hover:border-slate-300 hover:shadow-xl p-7 transition-all duration-300 flex flex-col">
                    <div
                      className={`w-12 h-12 rounded-xl bg-gradient-to-br ${service.iconBg} flex items-center justify-center mb-5 shadow-sm`}
                    >
                      <Icon
                        size={22}
                        className="text-white"
                      />
                    </div>

                    <span
                      className={`text-xs font-semibold px-2.5 py-1 rounded-full w-fit mb-4 ${service.tagColor}`}
                    >
                      {service.tag}
                    </span>

                    <h3 className="text-lg font-bold text-slate-900 mb-3">
                      {service.title}
                    </h3>

                    <p className="text-slate-500 text-sm leading-relaxed flex-grow">
                      {service.description}
                    </p>

                    <Link
                      href="/services"
                      className="inline-flex items-center gap-1 text-sm font-semibold text-primary mt-5"
                    >
                      Learn more

                      <ChevronRight size={14} />
                    </Link>
                  </div>
                </AnimatedSection>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ────────────────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-primary mb-4 px-3 py-1 bg-primary/8 rounded-full">The Process</span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">From Zero to Growth Engine in 3 Steps</h2>
            <p className="text-lg text-slate-500">No ambiguity, no endless onboarding. Here is exactly what working with us looks like.</p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* connector */}
            <div className="hidden md:block absolute top-10 left-[calc(16.67%+1.5rem)] right-[calc(16.67%+1.5rem)] h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent z-0" />

            {steps.map((step, i) => {
              const Icon = step.icon;
              const isLast = i === steps.length - 1;
              return (
                <AnimatedSection key={i} delay={i * 0.12} className="relative z-10">
                  <div className={`group p-8 rounded-2xl border transition-all duration-300 hover:shadow-lg ${isLast ? "bg-primary border-primary text-white" : "bg-white border-slate-200 hover:border-primary/40"}`}>
                    <div className="flex items-start justify-between mb-6">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${isLast ? "bg-white/20" : "bg-slate-50 group-hover:bg-primary/8 transition-colors"}`}>
                        <Icon size={22} className={isLast ? "text-white" : "text-primary"} />
                      </div>
                      <span className={`text-4xl font-black opacity-15 ${isLast ? "text-white" : "text-slate-400"}`}>{step.number}</span>
                    </div>
                    <h3 className={`text-xl font-bold mb-3 ${isLast ? "text-white" : "text-slate-900"}`}>{step.title}</h3>
                    <p className={`text-sm leading-relaxed ${isLast ? "text-white/80" : "text-slate-500"}`}>{step.description}</p>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── CASE STUDY ──────────────────────────────────────── */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <AnimatedSection className="text-center mb-12">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-primary mb-4 px-3 py-1 bg-primary/8 rounded-full">Featured Result</span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Proof, Not Promises</h2>
          </AnimatedSection>

          <AnimatedSection>
            <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="relative overflow-hidden min-h-[320px] lg:min-h-[auto]">
                  <img
                    src={"./assets/case-study-boutique.png"}
                    alt="Boutique Case Study"
                    className="w-full h-full object-cover absolute inset-0"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-8">
                    <span className="inline-block bg-primary text-white text-xs font-bold px-3 py-1.5 rounded-lg mb-3 shadow-sm">Featured Success Story</span>
                    <h3 className="text-2xl font-bold text-white leading-tight">Boutique in Andheri, Mumbai</h3>
                    <p className="text-white/70 text-sm mt-1">Fashion Retail · 6-month engagement</p>
                  </div>
                </div>

                <div className="p-10 lg:p-12 flex flex-col justify-center">
                  <div className="mb-8">
                    <h3 className="text-2xl md:text-3xl font-bold text-slate-900 mb-3">
                      ₹80k{" "}
                      <span className="text-slate-400 font-medium">to</span>{" "}
                      <span className="text-emerald-600">₹5 Lakhs/month</span>
                    </h3>
                    <p className="text-slate-500 leading-relaxed">
                      By implementing our WhatsApp Commerce and Local SEO package, we turned a foot-traffic-dependent boutique into a predictable digital revenue engine.
                    </p>
                  </div>

                  <div className="space-y-4 mb-10">
                    {[
                      { label: "Monthly Qualified Leads", before: "15", after: "150+", icon: TrendingUp },
                      { label: "Customer Return Rate", before: "12%", after: "45%", icon: Users },
                      { label: "Order Processing Time", before: "4 hrs/day", after: "Fully Automated", icon: Rocket },
                    ].map((metric, i) => {
                      const Icon = metric.icon;
                      return (
                        <div key={i} className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100">
                          <div className="w-9 h-9 rounded-lg bg-emerald-50 flex items-center justify-center shrink-0">
                            <Icon size={16} className="text-emerald-600" />
                          </div>
                          <div className="flex-grow min-w-0">
                            <p className="text-xs font-medium text-slate-500 mb-0.5">{metric.label}</p>
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-semibold text-slate-400 line-through">{metric.before}</span>
                              <ArrowRight size={12} className="text-slate-300" />
                              <span className="text-sm font-bold text-emerald-700">{metric.after}</span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <Button asChild data-testid="read-case-study" className="w-fit shadow-sm">
                    <Link href="/case-studies/boutique-andheri" className="flex items-center gap-2">
                      Read Full Story <ArrowRight size={15} />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ── TESTIMONIALS ────────────────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-primary mb-4 px-3 py-1 bg-primary/8 rounded-full">Client Stories</span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Trusted by Founders Across India</h2>
            <p className="text-lg text-slate-500">Real results from real Indian businesses — not industry averages.</p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <div className="h-full bg-white rounded-2xl border border-slate-200 hover:border-slate-300 hover:shadow-lg p-8 transition-all duration-300 flex flex-col">
                  {/* Stars */}
                  <div className="flex gap-1 mb-5">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} size={14} className="fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  {/* Result badge */}
                  <span className="inline-block text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 w-fit mb-4">
                    {t.result}
                  </span>
                  {/* Quote */}
                  <p className="text-slate-600 leading-relaxed flex-grow text-[0.95rem] italic mb-7">
                    "{t.quote}"
                  </p>
                  {/* Author */}
                  <div className="flex items-center gap-3 pt-5 border-t border-slate-100">
                    <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white text-sm font-bold shrink-0`}>
                      {t.initials}
                    </div>
                    <div>
                      <p className="font-bold text-slate-900 text-sm">{t.name}</p>
                      <p className="text-xs text-slate-400">{t.business}</p>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY US ──────────────────────────────────────────── */}
      <section className="py-24 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection direction="right">
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-primary mb-4 px-3 py-1 bg-primary/20 rounded-full">Why TheBaseline</span>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 leading-tight">
                Not an agency.<br />
                <span className="text-primary">A technical growth partner.</span>
              </h2>
              <p className="text-slate-400 text-lg leading-relaxed mb-10">
                We're a small, senior team that operates with the mindset of a product company — fast iteration, measurable outputs, and code you can actually maintain.
              </p>
              <Button size="lg" className="h-13 px-8 shadow-lg shadow-primary/30 hover:scale-[1.02] transition-transform" asChild>
                <Link href="/contact" className="flex items-center gap-2">
                  Book a Strategy Call <ArrowRight size={16} />
                </Link>
              </Button>
            </AnimatedSection>

            <AnimatedSection direction="left">
              <div className="space-y-5">
                {benefits.map((benefit, i) => {
                  const Icon = benefit.icon;
                  return (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1, duration: 0.5 }}
                      viewport={{ once: true }}
                      className="flex gap-5 p-5 rounded-xl bg-slate-800/60 border border-slate-700/60 hover:border-slate-600 hover:bg-slate-800 transition-all duration-300"
                    >
                      <div className="w-11 h-11 rounded-lg bg-primary/20 flex items-center justify-center shrink-0">
                        <Icon size={20} className="text-primary" />
                      </div>
                      <div>
                        <h4 className="font-bold text-white mb-1">{benefit.title}</h4>
                        <p className="text-sm text-slate-400 leading-relaxed">{benefit.desc}</p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ───────────────────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <AnimatedSection>
            <div
              className="relative rounded-3xl p-12 md:p-20 text-center overflow-hidden shadow-2xl"
              style={{ background: "linear-gradient(135deg, #1d4ed8 0%, #2563EB 40%, #4f46e5 100%)" }}
            >
              {/* grid overlay */}
              <div
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='1' fill-rule='evenodd'%3E%3Cpath d='M0 40L40 0H20L0 20M40 40V20L20 40'/%3E%3C/g%3E%3C/svg%3E")`,
                }}
              />
              <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full -mr-20 -mt-20 blur-2xl" />
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full -ml-10 -mb-10 blur-2xl" />

              <div className="relative z-10">
                <span className="inline-block text-xs font-bold uppercase tracking-widest text-blue-200 mb-6 px-3 py-1 bg-white/10 rounded-full">
                  Limited Spots Available
                </span>
                <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-6 tracking-tight">
                  Ready to 10× Your Business?
                </h2>
                <p className="text-blue-100 text-lg md:text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
                  Stop leaving money on the table. Let's build a predictable, automated growth engine for your business — starting this week.
                </p>
                <Button
                  size="lg"
                  className="h-14 px-12 text-lg font-bold bg-white text-primary hover:bg-white/95 hover:scale-[1.03] transition-all duration-200 shadow-xl"
                  asChild
                  data-testid="final-cta"
                >
                  <Link href="/contact">Book Free Strategy Call</Link>
                </Button>
                <p className="text-blue-200/70 text-sm mt-5">
                  30-min consultation · No sales pressure · Guaranteed value
                </p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

    </div>
  )
}