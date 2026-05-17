'use client'

import Link from 'next/link'

import Image from 'next/image'

import { AnimatedSection } from '../../../components/ui/animated-section'

import { Button } from '../../../components/ui/button'

import {
    ArrowLeft,
    CheckCircle2,
    TrendingUp,
} from 'lucide-react'

type Props = {
    params: Promise<{
        slug: string
    }>
}
// MOCK DATA
const getCaseStudyData = (
    slug: string
) => {
    return {
        title:
            'Elegance Boutique: Transforming Local Retail into a Digital Powerhouse',

        client:
            'Elegance Boutique, Andheri',

        industry: 'Retail & Fashion',

        timeline: '6 Months',

        heroImage:
            '/assets/case-study-boutique.png',

        challenge:
            'Elegance Boutique relied entirely on walk-in traffic. When local competition increased, their monthly revenue stagnated at ₹80,000.',

        solution:
            `We implemented "Growth Engine" package:

1. Built a complete WhatsApp Commerce catalog
2. Automated customer onboarding and order tracking
3. Optimized their Google My Business profile
4. Ran targeted local campaigns`,

        results: [
            'Revenue grew from ₹80k to ₹5L+ per month',

            '150+ qualified leads generated monthly',

            'Customer retention improved by 33%',

            'Saved 4 hours daily',
        ],

        testimonial: {
            quote:
                "The WhatsApp commerce setup paid for itself in week two.",

            name: 'Meera Patel',

            role:
                'Founder, Elegance Boutique',
        },
    }
}

export default async function CaseStudyDetailPage({
    params,
}: Props) {
    const { slug } = await params

    const data = getCaseStudyData(slug)

    return (
        <div className="w-full bg-white min-h-screen">
            {/* HERO */}
            <section className="bg-slate-900 text-white py-20 lg:py-32">
                <div className="container mx-auto px-4 md:px-6">
                    <AnimatedSection>
                        <Link
                            href="/case-studies"
                            className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-8"
                        >
                            <ArrowLeft size={16} />

                            Back to Case Studies
                        </Link>

                        <div className="max-w-4xl">
                            <div className="flex flex-wrap gap-4 mb-6">
                                <span className="bg-primary/20 text-primary-foreground px-3 py-1 rounded-full text-sm font-medium border border-primary/30">
                                    {data.industry}
                                </span>

                                <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full text-sm font-medium border border-slate-700">
                                    Timeline:{' '}
                                    {data.timeline}
                                </span>
                            </div>

                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                                {data.title}
                            </h1>

                            <p className="text-xl text-slate-400 border-l-4 border-primary pl-4">
                                Client: {data.client}
                            </p>
                        </div>
                    </AnimatedSection>
                </div>
            </section>

            {/* CONTENT */}
            <section className="py-20">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                        {/* MAIN */}
                        <div className="lg:col-span-8 space-y-16">
                            {/* IMAGE */}
                            <AnimatedSection delay={0.1}>
                                <div className="relative w-full aspect-[21/9] rounded-2xl overflow-hidden shadow-xl mb-12">
                                    <Image
                                        src={data.heroImage}
                                        alt={data.client}
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                            </AnimatedSection>

                            {/* CHALLENGE */}
                            <AnimatedSection delay={0.2}>
                                <h2 className="text-3xl font-bold text-slate-900 mb-6">
                                    The Challenge
                                </h2>

                                <div className="prose prose-lg prose-slate text-slate-600 max-w-none">
                                    <p>
                                        {data.challenge}
                                    </p>
                                </div>
                            </AnimatedSection>

                            {/* SOLUTION */}
                            <AnimatedSection delay={0.3}>
                                <h2 className="text-3xl font-bold text-slate-900 mb-6">
                                    Our Solution
                                </h2>

                                <div className="prose prose-lg prose-slate text-slate-600 max-w-none whitespace-pre-wrap">
                                    <p>
                                        {data.solution}
                                    </p>
                                </div>
                            </AnimatedSection>

                            {/* RESULTS */}
                            <AnimatedSection
                                delay={0.4}
                                className="bg-slate-50 p-8 md:p-12 rounded-2xl border border-slate-100"
                            >
                                <div className="flex items-center gap-4 mb-8">
                                    <div className="bg-primary/10 p-3 rounded-xl text-primary">
                                        <TrendingUp
                                            size={32}
                                        />
                                    </div>

                                    <h2 className="text-3xl font-bold text-slate-900">
                                        The Results
                                    </h2>
                                </div>

                                <div className="space-y-6">
                                    {data.results.map(
                                        (
                                            result,
                                            index
                                        ) => (
                                            <div
                                                key={index}
                                                className="flex items-start gap-4"
                                            >
                                                <CheckCircle2
                                                    className="text-green-500 mt-1 shrink-0"
                                                    size={24}
                                                />

                                                <p className="text-lg font-medium text-slate-700">
                                                    {result}
                                                </p>
                                            </div>
                                        )
                                    )}
                                </div>
                            </AnimatedSection>

                            {/* TESTIMONIAL */}
                            <AnimatedSection delay={0.5}>
                                <blockquote className="border-l-4 border-primary pl-6 py-2 my-12">
                                    <p className="text-2xl font-medium text-slate-900 italic leading-relaxed mb-6">
                                        "
                                        {
                                            data
                                                .testimonial
                                                .quote
                                        }
                                        "
                                    </p>

                                    <footer>
                                        <p className="font-bold text-slate-900">
                                            {
                                                data
                                                    .testimonial
                                                    .name
                                            }
                                        </p>

                                        <p className="text-slate-500">
                                            {
                                                data
                                                    .testimonial
                                                    .role
                                            }
                                        </p>
                                    </footer>
                                </blockquote>
                            </AnimatedSection>
                        </div>

                        {/* SIDEBAR */}
                        <div className="lg:col-span-4">
                            <div className="sticky top-32">
                                <AnimatedSection delay={0.3}>
                                    <div className="bg-slate-900 rounded-2xl p-8 text-white shadow-2xl">
                                        <h3 className="text-2xl font-bold mb-4">
                                            Want similar
                                            results?
                                        </h3>

                                        <p className="text-slate-400 mb-8">
                                            Let's audit your
                                            current setup and
                                            build a custom
                                            growth strategy.
                                        </p>

                                        <Button
                                            size="lg"
                                            className="w-full text-lg h-14 hover:scale-105 transition-transform"
                                            asChild
                                        >
                                            <Link href="/contact">
                                                Book Free
                                                Strategy Call
                                            </Link>
                                        </Button>
                                    </div>
                                </AnimatedSection>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}