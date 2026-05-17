'use client'

import Link from 'next/link'
import Image from 'next/image'

import { AnimatedSection } from '../../components/ui/animated-section'

import { Button } from '../../components/ui/button'

import {
    Github,
    Linkedin,
    Mail,
    Target,
    Shield,
    Zap,
    ArrowRight,
    CheckCircle2,
} from 'lucide-react'

const values = [
    {
        icon: Shield,
        title: 'Quality Over Quantity',
        description:
            "We don't take every client. We partner with ambitious businesses where we know we can deliver exceptional measurable ROI.",
        gradient:
            'from-blue-500 to-indigo-600',
    },
    {
        icon: Target,
        title: 'Transparent Partnerships',
        description:
            "No hidden fees. You'll always know exactly what we're doing and why.",
        gradient:
            'from-emerald-500 to-teal-600',
    },
    {
        icon: Zap,
        title: 'Results-Driven Approach',
        description:
            'We focus on leads generated, sales closed, and hours saved through automation.',
        gradient:
            'from-amber-500 to-orange-500',
    },
]

const techStack = [
    {
        name: 'React',
        color:
            'text-cyan-600 bg-cyan-50 border-cyan-200',
    },
    {
        name: 'Node.js',
        color:
            'text-green-700 bg-green-50 border-green-200',
    },
    {
        name: 'TypeScript',
        color:
            'text-blue-700 bg-blue-50 border-blue-200',
    },
    {
        name: 'Next.js',
        color:
            'text-slate-900 bg-slate-100 border-slate-200',
    },
    {
        name: 'PostgreSQL',
        color:
            'text-sky-700 bg-sky-50 border-sky-200',
    },
    {
        name: 'WhatsApp API',
        color:
            'text-emerald-700 bg-emerald-50 border-emerald-200',
    },
    {
        name: 'Tailwind CSS',
        color:
            'text-teal-700 bg-teal-50 border-teal-200',
    },
    {
        name: 'Framer Motion',
        color:
            'text-pink-700 bg-pink-50 border-pink-200',
    },
]

const achievements = [
    'Former Tech Lead at Thea LLP — delivered 40% sales growth',
    '₹2.5 Crore+ client revenue generated',
    '40+ businesses scaled across Mumbai & Maharashtra',
    '95% client retention month-over-month',
]

export default function AboutPage() {
    return (
        <div className="w-full bg-white">
            {/* HERO */}
            <section className="relative bg-slate-900 pt-20 pb-32 overflow-hidden">
                <div
                    className="absolute inset-0 opacity-5"
                    style={{
                        backgroundImage:
                            `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                    }}
                />

                <div className="absolute top-0 left-0 w-96 h-96 bg-primary/10 rounded-full -ml-32 -mt-32 blur-3xl" />

                <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
                    <AnimatedSection className="max-w-3xl">
                        <span className="inline-block text-xs font-bold uppercase tracking-widest text-primary mb-5 px-3 py-1 bg-primary/20 rounded-full">
                            Our Story
                        </span>

                        <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight tracking-tight">
                            Building Digital Success Stories,
                            One Business at a Time
                        </h1>

                        <p className="text-xl text-slate-400 leading-relaxed">
                            TheBaseline was founded with a
                            single mission: to bring
                            enterprise-grade digital tools to
                            ambitious Indian small businesses.
                        </p>
                    </AnimatedSection>
                </div>
            </section>

            {/* FOUNDER */}
            <section className="py-0">
                <div className="max-w-7xl mx-auto px-4 md:px-6 -mt-12">
                    <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden">
                        <div className="grid grid-cols-1 lg:grid-cols-5">
                            {/* IMAGE */}
                            <div className="lg:col-span-2 relative min-h-[380px] bg-slate-100 overflow-hidden">
                                <Image
                                    src="/assets/founder.png"
                                    alt="Rakesh Tamboli"
                                    fill
                                    className="object-cover absolute inset-0"
                                />

                                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-white/20" />
                            </div>

                            {/* CONTENT */}
                            <div className="lg:col-span-3 p-10 lg:p-14 flex flex-col justify-center">
                                <AnimatedSection direction="left">
                                    <span className="inline-block text-xs font-bold uppercase tracking-widest text-primary mb-4 px-3 py-1 bg-primary/8 rounded-full">
                                        Founder & Lead Developer
                                    </span>

                                    <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-1">
                                        Rakesh Tamboli
                                    </h2>

                                    <p className="text-primary font-semibold text-lg mb-6">
                                        Mumbai, Maharashtra
                                    </p>

                                    <div className="space-y-4 text-slate-600 leading-relaxed mb-8">
                                        <p>
                                            Before starting
                                            TheBaseline, I served as
                                            Tech Lead at Thea LLP.
                                        </p>

                                        <p>
                                            I built TheBaseline to
                                            help Indian businesses
                                            access enterprise-grade
                                            digital systems.
                                        </p>
                                    </div>

                                    <div className="space-y-3 mb-8">
                                        {achievements.map(
                                            (item, i) => (
                                                <div
                                                    key={i}
                                                    className="flex items-start gap-3"
                                                >
                                                    <CheckCircle2
                                                        size={17}
                                                        className="text-emerald-500 shrink-0 mt-0.5"
                                                    />

                                                    <span className="text-sm font-medium text-slate-700">
                                                        {item}
                                                    </span>
                                                </div>
                                            )
                                        )}
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <a
                                            href="https://linkedin.com"
                                            target="_blank"
                                            rel="noreferrer"
                                            className="w-11 h-11 rounded-xl bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-[#0A66C2] hover:text-white transition-all duration-200 shadow-sm"
                                        >
                                            <Linkedin size={18} />
                                        </a>

                                        <a
                                            href="https://github.com"
                                            target="_blank"
                                            rel="noreferrer"
                                            className="w-11 h-11 rounded-xl bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-slate-900 hover:text-white transition-all duration-200 shadow-sm"
                                        >
                                            <Github size={18} />
                                        </a>

                                        <a
                                            href="mailto:rakeshtamboli006688@gmail.com"
                                            className="w-11 h-11 rounded-xl bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-primary hover:text-white transition-all duration-200 shadow-sm"
                                        >
                                            <Mail size={18} />
                                        </a>
                                    </div>
                                </AnimatedSection>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* VALUES */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 md:px-6">
                    <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
                        <span className="inline-block text-xs font-bold uppercase tracking-widest text-primary mb-4 px-3 py-1 bg-primary/8 rounded-full">
                            Our Principles
                        </span>

                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                            Mission & Values
                        </h2>

                        <p className="text-lg text-slate-500">
                            The principles that drive every
                            line of code we write.
                        </p>
                    </AnimatedSection>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {values.map((v, i) => {
                            const Icon = v.icon

                            return (
                                <AnimatedSection
                                    key={i}
                                    delay={i * 0.1}
                                >
                                    <div className="group h-full bg-white rounded-2xl border border-slate-200 hover:border-slate-300 hover:shadow-lg p-8 transition-all duration-300">
                                        <div
                                            className={`w-12 h-12 rounded-xl bg-gradient-to-br ${v.gradient} flex items-center justify-center mb-6 shadow-sm`}
                                        >
                                            <Icon
                                                size={22}
                                                className="text-white"
                                            />
                                        </div>

                                        <h3 className="text-xl font-bold text-slate-900 mb-3">
                                            {v.title}
                                        </h3>

                                        <p className="text-slate-500 leading-relaxed text-sm">
                                            {v.description}
                                        </p>
                                    </div>
                                </AnimatedSection>
                            )
                        })}
                    </div>
                </div>
            </section>

            {/* TECH STACK */}
            <section className="py-20 bg-slate-50 border-y border-slate-100">
                <div className="max-w-7xl mx-auto px-4 md:px-6">
                    <AnimatedSection className="text-center mb-10">
                        <span className="inline-block text-xs font-bold uppercase tracking-widest text-primary mb-4 px-3 py-1 bg-primary/8 rounded-full">
                            Stack
                        </span>

                        <h2 className="text-2xl font-bold text-slate-900 mb-2">
                            Powered By Modern Technology
                        </h2>

                        <p className="text-slate-500 text-sm">
                            We use cutting-edge tools.
                        </p>
                    </AnimatedSection>

                    <AnimatedSection>
                        <div className="flex flex-wrap justify-center gap-3">
                            {techStack.map((tech) => (
                                <span
                                    key={tech.name}
                                    className={`px-5 py-2.5 rounded-xl text-sm font-semibold border ${tech.color}`}
                                >
                                    {tech.name}
                                </span>
                            ))}
                        </div>
                    </AnimatedSection>
                </div>
            </section>

            {/* CTA */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 md:px-6 text-center">
                    <AnimatedSection>
                        <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">
                            Let's Build Something Great
                            Together
                        </h2>

                        <p className="text-xl text-slate-500 mb-10 max-w-xl mx-auto">
                            Whether you're just starting out
                            or ready to scale.
                        </p>

                        <Button
                            size="lg"
                            className="h-14 px-10 text-lg shadow-lg shadow-primary/25 hover:scale-[1.02] transition-all duration-200"
                            asChild
                        >
                            <Link
                                href="/contact"
                                className="flex items-center gap-2"
                            >
                                Book a Discovery Call

                                <ArrowRight size={16} />
                            </Link>
                        </Button>
                    </AnimatedSection>
                </div>
            </section>
        </div>
    )
}