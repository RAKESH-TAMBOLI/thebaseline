'use client'

import Link from 'next/link'

import {
    Linkedin,
    Github,
    Mail,
    MapPin,
    Phone,
    TrendingUp,
    ArrowRight,
} from 'lucide-react'

import { Button } from '../ui/button'
import { Input } from '../ui/input'

import { useState } from 'react'

import { toast } from 'sonner'

export default function Footer() {
    const [email, setEmail] = useState('')

    const handleSubscribe = () => {
        e.preventDefault()

        if (!email) return

        toast.success(
            'Subscribed successfully!'
        )

        setEmail('')
    }

    return (
        <footer className="bg-[#0f172a] text-slate-400">
            <div className="h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

            <div className="max-w-7xl mx-auto px-4 md:px-6 pt-16 pb-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 mb-14">
                    {/* Brand */}
                    <div className="lg:col-span-2 flex flex-col gap-5">
                        <Link
                            href="/"
                            className="inline-flex items-center gap-2.5"
                        >
                            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shadow-sm">
                                <TrendingUp
                                    size={16}
                                    className="text-white"
                                    strokeWidth={2.5}
                                />
                            </div>

                            <span className="font-bold text-xl tracking-tight text-white">
                                The
                                <span className="text-primary">
                                    Baseline
                                </span>
                            </span>
                        </Link>

                        <p className="text-sm leading-relaxed text-slate-500 max-w-sm">
                            Transforming ambitious Indian
                            small businesses into digital
                            powerhouses — through WhatsApp
                            Commerce, Local SEO, and smart
                            automation.
                        </p>

                        {/* Newsletter */}
                        <div>
                            <p className="text-sm font-semibold text-slate-300 mb-3">
                                Monthly growth insights,
                                free.
                            </p>

                            <form
                                onSubmit={handleSubscribe}
                                className="flex items-center gap-2 max-w-sm"
                            >
                                <Input
                                    type="email"
                                    placeholder="your@email.com"
                                    value={email}
                                    onChange={(e) =>
                                        setEmail(e.target.value)
                                    }
                                    className="bg-slate-800/60 border-slate-700 text-white placeholder:text-slate-500 focus:border-primary focus:ring-primary/20 h-10"
                                    required
                                />

                                <Button
                                    type="submit"
                                    size="sm"
                                    className="shrink-0 h-10 px-4"
                                >
                                    <ArrowRight size={16} />
                                </Button>
                            </form>
                        </div>

                        {/* Socials */}
                        <div className="flex items-center gap-3 mt-1">
                            <a
                                href="https://linkedin.com"
                                target="_blank"
                                rel="noreferrer"
                                className="w-9 h-9 rounded-lg bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-[#0A66C2] hover:text-white transition-all duration-200"
                            >
                                <Linkedin size={15} />
                            </a>

                            <a
                                href="https://github.com"
                                target="_blank"
                                rel="noreferrer"
                                className="w-9 h-9 rounded-lg bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-slate-600 hover:text-white transition-all duration-200"
                            >
                                <Github size={15} />
                            </a>

                            <a
                                href="mailto:rakeshtamboli006688@gmail.com"
                                className="w-9 h-9 rounded-lg bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-primary hover:text-white transition-all duration-200"
                            >
                                <Mail size={15} />
                            </a>
                        </div>
                    </div>

                    {/* Services */}
                    <div className="flex flex-col gap-4">
                        <h3 className="font-semibold text-white text-sm uppercase tracking-wide">
                            Services
                        </h3>

                        <div className="flex flex-col gap-2.5 text-sm">
                            {[
                                'WhatsApp Commerce',
                                'Local SEO',
                                'Automation',
                                'Growth Analytics',
                            ].map((s) => (
                                <Link
                                    key={s}
                                    href="/services"
                                    className="hover:text-white transition-colors duration-150"
                                >
                                    {s}
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Company */}
                    <div className="flex flex-col gap-4">
                        <h3 className="font-semibold text-white text-sm uppercase tracking-wide">
                            Company
                        </h3>

                        <div className="flex flex-col gap-2.5 text-sm">
                            <Link
                                href="/about"
                                className="hover:text-white transition-colors duration-150"
                            >
                                About Us
                            </Link>

                            <Link
                                href="/case-studies"
                                className="hover:text-white transition-colors duration-150"
                            >
                                Case Studies
                            </Link>

                            <Link
                                href="/services"
                                className="hover:text-white transition-colors duration-150"
                            >
                                Pricing
                            </Link>

                            <Link
                                href="/contact"
                                className="hover:text-white transition-colors duration-150"
                            >
                                Contact
                            </Link>
                        </div>
                    </div>

                    {/* Contact */}
                    <div className="flex flex-col gap-4">
                        <h3 className="font-semibold text-white text-sm uppercase tracking-wide">
                            Get in Touch
                        </h3>

                        <div className="flex flex-col gap-3 text-sm">
                            <a
                                href="mailto:rakeshtamboli006688@gmail.com"
                                className="flex items-start gap-2.5 hover:text-white transition-colors group"
                            >
                                <Mail
                                    size={14}
                                    className="text-primary shrink-0 mt-0.5"
                                />

                                <span className="break-all">
                                    rakeshtamboli006688@gmail.com
                                </span>
                            </a>

                            <a
                                href="tel:+918898540877"
                                className="flex items-center gap-2.5 hover:text-white transition-colors group"
                            >
                                <Phone
                                    size={14}
                                    className="text-primary shrink-0"
                                />

                                +91 8898540877
                            </a>

                            <div className="flex items-center gap-2.5">
                                <MapPin
                                    size={14}
                                    className="text-primary shrink-0"
                                />

                                Mumbai, Maharashtra
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom */}
                <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-xs text-slate-600">
                        © 2026 TheBaseline. All rights
                        reserved.
                    </p>

                    <div className="flex items-center gap-5 text-xs text-slate-600">
                        <Link
                            href="/"
                            className="hover:text-slate-300 transition-colors"
                        >
                            Privacy Policy
                        </Link>

                        <Link
                            href="/"
                            className="hover:text-slate-300 transition-colors"
                        >
                            Terms of Service
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    )
}