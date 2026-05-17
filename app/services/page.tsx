'use client'

import Link from 'next/link'

import { AnimatedSection } from '../../components/ui/animated-section'

import { Button } from '../../components/ui/button'

import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '../../components/ui/accordion'

import {
    Check,
    X,
    Zap,
    ArrowRight,
    Info,
} from 'lucide-react'

const packages = [
    {
        id: 'foundlocal',
        name: 'FoundLocal Starter',
        target:
            'Local stores needing visibility',
        setup: '₹15,000',
        monthly: '₹8,000',
        popular: false,
        accentColor:
            'from-slate-400 to-slate-600',
        features: [
            'Google My Business Optimization',
            'Local Directory Citations (50+)',
            'Basic Keyword Tracking',
            'Monthly Performance Report',
            'Review Management Setup',
            'Basic Website SEO Audit',
            'Email Support',
        ],
    },

    {
        id: 'growth',
        name: 'Growth Engine',
        target:
            'Businesses ready to scale',
        setup: '₹25,000',
        monthly: '₹15,000',
        popular: true,
        accentColor:
            'from-blue-500 to-indigo-600',
        features: [
            'Everything in FoundLocal',
            'WhatsApp Business API Setup',
            'Product Catalog Integration',
            'Automated Welcome Flows',
            'Abandoned Cart Recovery',
            'Advanced Local SEO Strategy',
            'Competitor Tracking',
            'Priority WhatsApp Support',
        ],
    },

    {
        id: 'automation',
        name: 'Automation Pro',
        target: 'High-volume operations',
        setup: '₹45,000',
        monthly: '₹25,000',
        popular: false,
        accentColor:
            'from-violet-500 to-purple-600',
        features: [
            'Everything in Growth Engine',
            'Custom Chatbot Development',
            'Payment Gateway Integration',
            'CRM Sync & Setup',
            'Automated Feedback Loops',
            'Broadcast Campaign Strategy',
            'Custom Analytics Dashboard',
            'Dedicated Account Manager',
        ],
    },

    {
        id: 'scale',
        name: 'Scale Partner',
        target:
            'Full done-for-you package',
        setup: 'Custom',
        monthly: 'Custom',
        popular: false,
        accentColor:
            'from-amber-500 to-orange-500',
        features: [
            'Custom Automation Suite',
            'MERN Stack Custom Tools',
            'Complete Lead Generation Funnel',
            'Advanced API Integrations',
            'Team Training & Onboarding',
            'Quarterly Strategy Reviews',
            '24/7 Priority Support',
            'Guaranteed SLA',
        ],
    },
]



const comparisonFeatures = [
    { label: "Google My Business", foundlocal: true, growth: true, automation: true, scale: true },
    { label: "WhatsApp Commerce", foundlocal: false, growth: true, automation: true, scale: true },
    { label: "Automated Chatbot", foundlocal: false, growth: false, automation: true, scale: true },
    { label: "Payment Integration", foundlocal: false, growth: false, automation: true, scale: true },
    { label: "Custom MERN Tools", foundlocal: false, growth: false, automation: false, scale: true },
    { label: "Dedicated Manager", foundlocal: false, growth: false, automation: true, scale: true },
    { label: "24/7 Support", foundlocal: false, growth: false, automation: false, scale: true },
];

const faqs = [
    {
        question: "Can I upgrade or downgrade my package later?",
        answer: "Absolutely. You can upgrade or downgrade at the end of any billing month with 7 days' notice. We make switching seamless — your data and automations carry over.",
    },
    {
        question: "Are there any hidden costs or extra charges?",
        answer: "No. The setup fee and monthly retainer cover exactly what is listed. Third-party costs (WhatsApp API conversation charges, Google Ad spend) are billed directly to you at cost — we don't mark them up.",
    },
    {
        question: "How long does it take to see results?",
        answer: "WhatsApp automation shows ROI within 1–2 weeks. Local SEO typically shows significant, compounding organic lead growth within 60–90 days.",
    },
    {
        question: "Do I need technical knowledge to use your systems?",
        answer: "Not at all. We handle all the complex technical setup. We deliver simple dashboards and train your staff on the end product — usually a 1-hour handoff session.",
    },
    {
        question: "What if I'm not satisfied with the service?",
        answer: "We offer a 30-day money-back guarantee on setup fees if we fail to deliver the technical systems as promised in our initial strategy document. No questions asked.",
    },
    {
        question: "Do you work with businesses outside Mumbai?",
        answer: "Yes. While our Local SEO expertise is strongest in Mumbai and Maharashtra, our WhatsApp Commerce and automation services work for any Indian business, anywhere.",
    },
];

export default function ServicesPage() {
    return (
        <div className="w-full min-h-screen bg-slate-50">
            {/* HERO */}
            <section className="relative bg-slate-900 pt-20 pb-36 overflow-hidden">
                <div
                    className="absolute inset-0 opacity-5"
                    style={{
                        backgroundImage:
                            `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                    }}
                />

                <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full -mr-32 -mt-32 blur-3xl" />

                <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
                    <AnimatedSection className="max-w-3xl">
                        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
                            <Link
                                href="/"
                                className="hover:text-slate-300 transition-colors"
                            >
                                Home
                            </Link>

                            <span>/</span>

                            <span className="text-slate-300">
                                Services
                            </span>
                        </nav>

                        <span className="inline-block text-xs font-bold uppercase tracking-widest text-primary mb-4 px-3 py-1 bg-primary/20 rounded-full">
                            Pricing & Packages
                        </span>

                        <h1 className="text-4xl md:text-5xl font-extrabold mb-5 text-white leading-tight">
                            Simple, Transparent Pricing
                        </h1>

                        <p className="text-xl text-slate-400 leading-relaxed">
                            No hidden fees. No surprises.
                        </p>
                    </AnimatedSection>
                </div>
            </section>

            {/* PRICING */}
            <section className="-mt-20 pb-24">
                <div className="max-w-7xl mx-auto px-4 md:px-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                        {packages.map(
                            (pkg, index) => (
                                <AnimatedSection
                                    key={pkg.id}
                                    delay={index * 0.08}
                                    className="h-full"
                                >
                                    <div
                                        className={`h-full flex flex-col relative rounded-2xl bg-white border transition-all duration-300 hover:shadow-xl overflow-hidden ${pkg.popular
                                            ? 'border-primary shadow-lg ring-2 ring-primary/20'
                                            : 'border-slate-200 hover:border-slate-300 shadow-md'
                                            }`}
                                    >
                                        <div
                                            className={`h-1 bg-gradient-to-r ${pkg.accentColor}`}
                                        />

                                        {pkg.popular && (
                                            <div className="absolute top-4 right-4">
                                                <span className="flex items-center gap-1.5 bg-primary text-white text-xs font-bold px-2.5 py-1.5 rounded-full shadow-sm">
                                                    <Zap
                                                        size={10}
                                                    />

                                                    Most Popular
                                                </span>
                                            </div>
                                        )}

                                        <div className="p-7 flex flex-col flex-grow">
                                            <div className="mb-7">
                                                <h3 className="text-xl font-bold text-slate-900 mb-1">
                                                    {pkg.name}
                                                </h3>

                                                <p className="text-sm text-slate-500">
                                                    {pkg.target}
                                                </p>
                                            </div>

                                            <div className="mb-8">
                                                {pkg.monthly ===
                                                    'Custom' ? (
                                                    <div className="text-3xl font-extrabold text-slate-900">
                                                        Custom
                                                    </div>
                                                ) : (
                                                    <>
                                                        <div className="flex items-baseline gap-1">
                                                            <span className="text-3xl font-extrabold text-slate-900">
                                                                {
                                                                    pkg.monthly
                                                                }
                                                            </span>

                                                            <span className="text-slate-400 text-sm font-medium">
                                                                /month
                                                            </span>
                                                        </div>

                                                        <p className="text-sm text-slate-400 mt-1">
                                                            +{' '}
                                                            {
                                                                pkg.setup
                                                            }{' '}
                                                            setup
                                                        </p>
                                                    </>
                                                )}
                                            </div>

                                            <ul className="space-y-3 flex-grow mb-8">
                                                {pkg.features.map(
                                                    (
                                                        feature,
                                                        i
                                                    ) => (
                                                        <li
                                                            key={i}
                                                            className="flex items-start gap-3 text-sm text-slate-600"
                                                        >
                                                            <Check
                                                                className="text-emerald-500 shrink-0 mt-0.5"
                                                                size={
                                                                    15
                                                                }
                                                            />

                                                            <span>
                                                                {
                                                                    feature
                                                                }
                                                            </span>
                                                        </li>
                                                    )
                                                )}
                                            </ul>

                                            <Button
                                                className={`w-full ${pkg.popular
                                                    ? 'shadow-md shadow-primary/20'
                                                    : ''
                                                    }`}
                                                variant={
                                                    pkg.popular
                                                        ? 'default'
                                                        : 'outline'
                                                }
                                                size="lg"
                                                asChild
                                            >
                                                <Link
                                                    href="/contact"
                                                    className="flex items-center justify-center gap-2"
                                                >
                                                    Get Started

                                                    <ArrowRight
                                                        size={15}
                                                    />
                                                </Link>
                                            </Button>
                                        </div>
                                    </div>
                                </AnimatedSection>
                            )
                        )}
                    </div>
                </div>
            </section>


            {/* ── COMPARISON TABLE ─────────────────────────────────── */}
            <section className="py-20 bg-white border-y border-slate-100">
                <div className="max-w-7xl mx-auto px-4 md:px-6">
                    <AnimatedSection className="text-center mb-12">
                        <span className="inline-block text-xs font-bold uppercase tracking-widest text-primary mb-4 px-3 py-1 bg-primary/8 rounded-full">Feature Comparison</span>
                        <h2 className="text-3xl font-bold text-slate-900 mb-3">Compare All Packages</h2>
                        <p className="text-slate-500">See exactly what's included in each plan at a glance.</p>
                    </AnimatedSection>

                    <AnimatedSection>
                        <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-sm">
                            <table className="w-full min-w-[640px] text-sm">
                                <thead>
                                    <tr className="bg-slate-50 border-b border-slate-200">
                                        <th className="text-left px-6 py-4 font-semibold text-slate-700">Feature</th>
                                        {packages.map((pkg) => (
                                            <th key={pkg.id} className={`px-4 py-4 font-bold text-center ${pkg.popular ? "text-primary" : "text-slate-700"}`}>
                                                {pkg.name.split(" ")[0]}
                                                {pkg.popular && <span className="ml-1 text-xs font-semibold text-primary">★</span>}
                                            </th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {comparisonFeatures.map((row, i) => (
                                        <tr key={i} className={`border-b border-slate-100 ${i % 2 === 0 ? "bg-white" : "bg-slate-50/50"}`}>
                                            <td className="px-6 py-4 font-medium text-slate-700">{row.label}</td>
                                            {[row.foundlocal, row.growth, row.automation, row.scale].map((has, j) => (
                                                <td key={j} className="px-4 py-4 text-center">
                                                    {has
                                                        ? <Check size={18} className="text-emerald-500 mx-auto" strokeWidth={2.5} />
                                                        : <X size={18} className="text-slate-200 mx-auto" />
                                                    }
                                                </td>
                                            ))}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </AnimatedSection>
                </div>
            </section>

            {/* ── SERVICE DETAILS ──────────────────────────────────── */}
            <section className="py-20 bg-slate-50">
                <div className="max-w-4xl mx-auto px-4 md:px-6">
                    <AnimatedSection className="text-center mb-12">
                        <span className="inline-block text-xs font-bold uppercase tracking-widest text-primary mb-4 px-3 py-1 bg-primary/8 rounded-full">Deep Dive</span>
                        <h2 className="text-3xl font-bold text-slate-900 mb-3">What Exactly Do We Do?</h2>
                        <p className="text-slate-500">Our core methodologies, expected outcomes, and timelines.</p>
                    </AnimatedSection>

                    <AnimatedSection delay={0.1}>
                        <Accordion type="single" collapsible className="w-full space-y-3">
                            {[
                                {
                                    value: "whatsapp",
                                    title: "WhatsApp Commerce Setup",
                                    outcome: "30% higher conversion vs. standalone website",
                                    content: "We turn your WhatsApp Business account into a full e-commerce store. Customers browse your catalog, add to cart, and place orders without leaving WhatsApp. We automate confirmations, tracking updates, and follow-up messages — turning chaotic chat threads into a structured sales pipeline.",
                                },
                                {
                                    value: "seo",
                                    title: "Local SEO & Google Business Domination",
                                    outcome: "Dominant local search visibility in 60–90 days",
                                    content: "We optimize your Google Business Profile and build 50+ high-authority local citations. When someone in your city searches for your service, you appear first in the Local Pack. We also implement automated review-gathering to keep your rating high without manual effort.",
                                },
                                {
                                    value: "automation",
                                    title: "Custom Business Automation (MERN Stack)",
                                    outcome: "Hundreds of manual hours eliminated per month",
                                    content: "For complex requirements, our tech lead builds custom internal tools using React, Node.js, and PostgreSQL. Whether it's an inventory sync, a custom CRM dashboard, or connecting legacy software to modern APIs — we write production-grade code that actually ships.",
                                },
                            ].map((item) => (
                                <AccordionItem key={item.value} value={item.value} className="bg-white border border-slate-200 rounded-xl px-6 shadow-sm data-[state=open]:shadow-md transition-shadow">
                                    <AccordionTrigger className="text-base font-bold text-slate-900 hover:text-primary py-5 [&>svg]:text-slate-400">
                                        {item.title}
                                    </AccordionTrigger>
                                    <AccordionContent className="pb-6">
                                        <p className="text-slate-600 leading-relaxed mb-4">{item.content}</p>
                                        <div className="flex items-start gap-3 bg-primary/5 border border-primary/15 rounded-xl p-4">
                                            <Info size={16} className="text-primary shrink-0 mt-0.5" />
                                            <p className="text-sm text-slate-700">
                                                <strong>Expected Outcome:</strong> {item.outcome}
                                            </p>
                                        </div>
                                    </AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                    </AnimatedSection>
                </div>
            </section>

            {/* ── FAQ ──────────────────────────────────────────────── */}
            <section className="py-20 bg-white">
                <div className="max-w-3xl mx-auto px-4 md:px-6">
                    <AnimatedSection className="text-center mb-12">
                        <span className="inline-block text-xs font-bold uppercase tracking-widest text-primary mb-4 px-3 py-1 bg-primary/8 rounded-full">FAQ</span>
                        <h2 className="text-3xl font-bold text-slate-900 mb-3">Frequently Asked Questions</h2>
                        <p className="text-slate-500">Straight answers to the questions we hear most.</p>
                    </AnimatedSection>

                    <AnimatedSection delay={0.1}>
                        <Accordion type="single" collapsible className="w-full space-y-3">
                            {faqs.map((faq, i) => (
                                <AccordionItem key={i} value={`faq-${i}`} className="bg-slate-50 border border-slate-200 rounded-xl px-6 data-[state=open]:bg-white data-[state=open]:shadow-md transition-all">
                                    <AccordionTrigger className="text-base font-semibold text-slate-900 hover:text-primary py-5 text-left [&>svg]:text-slate-400">
                                        {faq.question}
                                    </AccordionTrigger>
                                    <AccordionContent className="pb-5">
                                        <p className="text-slate-600 leading-relaxed">{faq.answer}</p>
                                    </AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                    </AnimatedSection>
                </div>
            </section>

            {/* ── BOTTOM CTA ───────────────────────────────────────── */}
            <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full -mr-32 -mt-32 blur-3xl" />
                <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10 text-center">
                    <AnimatedSection>
                        <h2 className="text-3xl md:text-5xl font-extrabold mb-6 tracking-tight">
                            Not sure which package fits?
                        </h2>
                        <p className="text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
                            Let's jump on a 30-minute call. We'll audit your current setup and recommend the right strategy — no upselling, no pressure.
                        </p>
                        <Button
                            size="lg"
                            className="h-14 px-10 text-lg shadow-lg shadow-primary/30 hover:scale-[1.02] transition-all duration-200"
                            asChild
                            data-testid="services-cta"
                        >
                            <Link href="/contact" className="flex items-center gap-2">
                                Talk to an Expert <ArrowRight size={16} />
                            </Link>
                        </Button>
                    </AnimatedSection>
                </div>
            </section>


        </div>
    )
}