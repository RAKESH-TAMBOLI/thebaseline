'use client'

import {
    useState,
    useEffect,
} from 'react'

import Link from 'next/link'

import { usePathname } from 'next/navigation'

import {
    Menu,
    X,
    TrendingUp,
} from 'lucide-react'

import { Button } from '../ui/button'

import {
    motion,
    AnimatePresence,
} from 'framer-motion'

export default function Header() {
    const pathname = usePathname()

    const [isScrolled, setIsScrolled] =
        useState(false)

    const [
        mobileMenuOpen,
        setMobileMenuOpen,
    ] = useState(false)

    useEffect(() => {
        const handleScroll = () =>
            setIsScrolled(window.scrollY > 20)

        window.addEventListener(
            'scroll',
            handleScroll
        )

        return () =>
            window.removeEventListener(
                'scroll',
                handleScroll
            )
    }, [])

    const navLinks = [
        {
            href: '/',
            label: 'Home',
        },

        {
            href: '/services',
            label: 'Services',
        },

        {
            href: '/case-studies',
            label: 'Case Studies',
        },

        {
            href: '/about',
            label: 'About',
        },

        {
            href: '/contact',
            label: 'Contact',
        },
    ]

    return (
        <>
            {/* Announcement Bar */}
            <div className="bg-primary text-white text-center text-xs font-medium py-2 px-4 tracking-wide">
                Free digital audit for Mumbai
                businesses — limited slots
                available.

                <Link
                    href="/contact"
                    className="underline underline-offset-2 font-semibold hover:opacity-80 transition-opacity ml-1"
                >
                    Claim yours
                </Link>
            </div>

            {/* Navbar */}
            <header
                className={`sticky top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
                    ? 'bg-white/90 backdrop-blur-lg border-b border-slate-200/80 shadow-sm py-3'
                    : 'bg-white py-4 border-b border-slate-100'
                    }`}
            >
                <div className="max-w-7xl mx-auto px-4 md:px-6 flex items-center justify-between">
                    {/* Logo */}
                    <Link
                        href="/"
                        className="flex items-center gap-2.5 z-50"
                    >
                        {/* <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shadow-sm">
                            <TrendingUp
                                size={16}
                                className="text-white"
                                strokeWidth={2.5}
                            />
                        </div> */}

                        <span className="font-bold text-xl tracking-tight text-slate-900">
                            The
                            <span className="text-primary">
                                Baseline
                            </span>
                        </span>
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden md:flex items-center gap-1">
                        {navLinks.map((link) => {
                            const isActive =
                                pathname === link.href

                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className={`relative px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${isActive
                                        ? 'text-primary bg-primary/8'
                                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                                        }`}
                                >
                                    {link.label}

                                    {isActive && (
                                        <motion.span
                                            layoutId="nav-indicator"
                                            className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary"
                                        />
                                    )}
                                </Link>
                            )
                        })}
                    </nav>

                    {/* Desktop CTA */}
                    <div className="hidden md:flex items-center gap-3">
                        <a
                            href="https://wa.me/918898540877"
                            target="_blank"
                            rel="noreferrer"
                            className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
                        >
                            +91 88985 40877
                        </a>

                        <Button
                            asChild
                            className="shadow-sm"
                        >
                            <Link href="/contact">
                                Get Free Audit
                            </Link>
                        </Button>
                    </div>

                    {/* Mobile Toggle */}
                    <button
                        className="md:hidden z-50 w-10 h-10 flex items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 transition-colors"
                        onClick={() =>
                            setMobileMenuOpen(
                                !mobileMenuOpen
                            )
                        }
                        aria-label="Toggle Menu"
                    >
                        {mobileMenuOpen ? (
                            <X size={20} />
                        ) : (
                            <Menu size={20} />
                        )}
                    </button>
                </div>

                {/* Mobile Menu */}
                <AnimatePresence>
                    {mobileMenuOpen && (
                        <motion.div
                            initial={{
                                opacity: 0,
                                y: -8,
                            }}
                            animate={{
                                opacity: 1,
                                y: 0,
                            }}
                            exit={{
                                opacity: 0,
                                y: -8,
                            }}
                            transition={{
                                duration: 0.2,
                            }}
                            className="md:hidden absolute top-full left-0 right-0 bg-white border-b border-slate-200 shadow-xl"
                        >
                            <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col gap-1">
                                {navLinks.map(
                                    (link) => (
                                        <Link
                                            key={link.href}
                                            href={link.href}
                                            onClick={() =>
                                                setMobileMenuOpen(
                                                    false
                                                )
                                            }
                                            className={`px-4 py-3 rounded-lg text-base font-medium transition-colors ${pathname ===
                                                link.href
                                                ? 'bg-primary/8 text-primary'
                                                : 'text-slate-700 hover:bg-slate-50'
                                                }`}
                                        >
                                            {link.label}
                                        </Link>
                                    )
                                )}

                                <div className="mt-4 pt-4 border-t border-slate-100">
                                    <Button
                                        size="lg"
                                        className="w-full"
                                        asChild
                                        onClick={() =>
                                            setMobileMenuOpen(
                                                false
                                            )
                                        }
                                    >
                                        <Link href="/contact">
                                            Get Free Audit
                                        </Link>
                                    </Button>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </header>
        </>
    )
}