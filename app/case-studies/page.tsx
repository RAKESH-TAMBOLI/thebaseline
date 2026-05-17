'use client'

import Link from 'next/link'

import Image from 'next/image'

import { AnimatedSection } from '../../components/ui/animated-section'

import {
    Card,
    CardContent,
} from '../../components/ui/card'

import { Badge } from '../../components/ui/badge'

import {
    ArrowRight,
    TrendingUp,
    Users,
    Clock,
} from 'lucide-react'

const caseStudies = [
    {
        slug: 'boutique-andheri',

        title:
            'Boutique in Andheri: ₹80k to ₹5L/month',

        category: 'Retail',

        image:
            '/assets/case-study-boutique.png',

        metrics: [
            {
                icon: (
                    <TrendingUp size={16} />
                ),

                value:
                    '525% Revenue Growth',
            },

            {
                icon: <Users size={16} />,

                value: '150+ New Leads/mo',
            },

            {
                icon: <Clock size={16} />,

                value: 'Automated Orders',
            },
        ],

        tags: [
            'WhatsApp Commerce',
            'Local SEO',
        ],
    },

    {
        slug: 'dental-clinic-bandra',

        title:
            'Dental Clinic: Dominating Local Search',

        category: 'Healthcare',

        image:
            '/assets/case-study-clinic.png',

        metrics: [
            {
                icon: (
                    <TrendingUp size={16} />
                ),

                value: '3x Patient Bookings',
            },

            {
                icon: <Users size={16} />,

                value: '45 Five-Star Reviews',
            },

            {
                icon: <Clock size={16} />,

                value:
                    'Reduced No-shows by 80%',
            },
        ],

        tags: [
            'Local SEO',
            'Automation',
        ],
    },

    {
        slug: 'spice-route-dining',

        title:
            'Restaurant: Reclaiming Customer Data',

        category: 'Services',

        image:
            '/assets/case-study-restaurant.png',

        metrics: [
            {
                icon: (
                    <TrendingUp size={16} />
                ),

                value:
                    '₹2L Saved in Commissions',
            },

            {
                icon: <Users size={16} />,

                value:
                    '2,000+ Loyalty Members',
            },

            {
                icon: <Clock size={16} />,

                value:
                    'Direct WhatsApp Orders',
            },
        ],

        tags: [
            'WhatsApp Commerce',
            'Retention Engine',
        ],
    },
]

export default function CaseStudiesPage() {
    return (
        <div className="w-full bg-slate-50 min-h-screen">
            {/* HEADER */}
            <section className="bg-slate-900 text-white py-24">
                <div className="container mx-auto px-4 md:px-6">
                    <AnimatedSection className="max-w-3xl text-center mx-auto">
                        <h1 className="text-4xl md:text-6xl font-bold mb-6">
                            Real Results, Real
                            Businesses
                        </h1>

                        <p className="text-xl text-slate-300">
                            See how we've helped Indian
                            small businesses break
                            through their revenue
                            ceilings with targeted
                            digital strategies.
                        </p>
                    </AnimatedSection>
                </div>
            </section>

            {/* FILTERS */}
            <div className="container mx-auto px-4 md:px-6 mt-10 mb-12">
                <AnimatedSection delay={0.1}>
                    <div className="flex flex-wrap items-center gap-4 justify-center">
                        <Badge className="text-sm px-4 py-2 hover:bg-primary cursor-pointer">
                            All Cases
                        </Badge>

                        <Badge
                            variant="outline"
                            className="text-sm px-4 py-2 bg-white hover:bg-slate-100 cursor-pointer"
                        >
                            Retail
                        </Badge>

                        <Badge
                            variant="outline"
                            className="text-sm px-4 py-2 bg-white hover:bg-slate-100 cursor-pointer"
                        >
                            Healthcare
                        </Badge>

                        <Badge
                            variant="outline"
                            className="text-sm px-4 py-2 bg-white hover:bg-slate-100 cursor-pointer"
                        >
                            Services
                        </Badge>
                    </div>
                </AnimatedSection>
            </div>

            {/* GRID */}
            <section className="pb-24">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {caseStudies.map(
                            (study, index) => (
                                <AnimatedSection
                                    key={study.slug}
                                    delay={index * 0.1}
                                >
                                    <Card className="h-full overflow-hidden flex flex-col bg-white border-slate-200 hover:shadow-xl transition-shadow group">
                                        {/* IMAGE */}
                                        <div className="relative aspect-video overflow-hidden">
                                            <Image
                                                src={study.image}
                                                alt={study.title}
                                                fill
                                                className="object-cover group-hover:scale-105 transition-transform duration-500"
                                            />

                                            <div className="absolute top-4 left-4 z-10">
                                                <Badge className="bg-slate-900/90 hover:bg-slate-900 text-white border-none">
                                                    {
                                                        study.category
                                                    }
                                                </Badge>
                                            </div>
                                        </div>

                                        {/* CONTENT */}
                                        <CardContent className="p-6 flex-grow flex flex-col">
                                            <h3 className="text-xl font-bold text-slate-900 mb-6 group-hover:text-primary transition-colors">
                                                {study.title}
                                            </h3>

                                            <div className="space-y-3 mb-8 flex-grow">
                                                {study.metrics.map(
                                                    (
                                                        metric,
                                                        i
                                                    ) => (
                                                        <div
                                                            key={i}
                                                            className="flex items-center gap-3 text-slate-600"
                                                        >
                                                            <div className="text-primary">
                                                                {
                                                                    metric.icon
                                                                }
                                                            </div>

                                                            <span className="font-medium text-sm">
                                                                {
                                                                    metric.value
                                                                }
                                                            </span>
                                                        </div>
                                                    )
                                                )}
                                            </div>

                                            {/* TAGS */}
                                            <div className="flex flex-wrap gap-2 mb-6">
                                                {study.tags.map(
                                                    (tag) => (
                                                        <span
                                                            key={tag}
                                                            className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded"
                                                        >
                                                            {tag}
                                                        </span>
                                                    )
                                                )}
                                            </div>

                                            {/* LINK */}
                                            <Link
                                                href={`/case-studies/${study.slug}`}
                                                className="inline-flex items-center gap-2 text-primary font-bold hover:gap-3 transition-all mt-auto"
                                            >
                                                Read Full Story

                                                <ArrowRight
                                                    size={16}
                                                />
                                            </Link>
                                        </CardContent>
                                    </Card>
                                </AnimatedSection>
                            )
                        )}
                    </div>
                </div>
            </section>
        </div>
    )
}