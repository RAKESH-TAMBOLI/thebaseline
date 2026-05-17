'use client'

// import emailjs from '@emailjs/browser'

import { useForm } from 'react-hook-form'

import { zodResolver } from '@hookform/resolvers/zod'

import * as z from 'zod'

import { toast } from 'sonner'

import {
    Mail,
    Phone,
    MapPin,
    Clock,
    MessageSquare,
} from 'lucide-react'

import { AnimatedSection } from '../../components/ui/animated-section'

import { Button } from '../../components/ui/button'

import {
    Card,
    CardContent,
} from '../../components/ui/card'

import { Input } from '../../components/ui/input'

import { Textarea } from '../../components/ui/textarea'

const contactSchema = z.object({
    name: z
        .string()
        .min(
            2,
            'Name must be at least 2 characters'
        ),

    email: z
        .string()
        .email(
            'Please enter a valid email address'
        ),

    phone: z
        .string()
        .min(
            10,
            'Phone number must be at least 10 digits'
        ),

    businessType: z.string(),

    revenue: z.string(),

    message: z
        .string()
        .min(
            10,
            'Message must be at least 10 characters'
        ),
})

type ContactFormValues = z.infer<
    typeof contactSchema
>

export default function ContactPage() {
    const {
        register,
        handleSubmit,
        reset,

        formState: {
            errors,
            isSubmitting,
        },
    } = useForm<ContactFormValues>({
        resolver:
            zodResolver(contactSchema),

        defaultValues: {
            name: '',
            email: '',
            phone: '',
            businessType: 'Retail',
            revenue: '<1L',
            message: '',
        },
    })

    const onSubmit = async (
        data: ContactFormValues
    ) => {
        try {
            // await emailjs.send(
            //     process.env
            //         .NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
            //     process.env
            //         .NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
            //     data,
            //     process.env
            //         .NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!
            // )

            toast.success(
                'Message sent successfully!'
            )

            reset()
        } catch (error) {
            toast.error(
                'Failed to send message'
            )

            console.error(error)
        }
    }

    return (
        <div className="w-full bg-slate-50 min-h-screen pb-24">
            {/* HEADER */}
            <section className="bg-slate-900 text-white py-20">
                <div className="container mx-auto px-4 md:px-6">
                    <AnimatedSection className="max-w-3xl">
                        <h1 className="text-4xl md:text-5xl font-bold mb-6">
                            Let's Start Your Growth
                            Journey
                        </h1>

                        <p className="text-xl text-slate-300">
                            Book a free 30-minute
                            strategy call and discover
                            how we can scale your
                            business.
                        </p>
                    </AnimatedSection>
                </div>
            </section>

            <div className="container mx-auto px-4 md:px-6 -mt-10">
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
                    {/* FORM */}
                    <div className="lg:col-span-3">
                        <AnimatedSection>
                            <Card className="border-slate-200 shadow-xl">
                                <CardContent className="p-8">
                                    <h2 className="text-2xl font-bold text-slate-900 mb-6">
                                        Send us a message
                                    </h2>

                                    <form
                                        onSubmit={handleSubmit(
                                            onSubmit
                                        )}
                                        className="space-y-6"
                                    >
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div>
                                                <label className="text-sm font-medium">
                                                    Full Name
                                                </label>

                                                <Input
                                                    placeholder="John Doe"
                                                    {...register(
                                                        'name'
                                                    )}
                                                />

                                                {errors.name && (
                                                    <p className="text-red-500 text-sm mt-1">
                                                        {
                                                            errors.name
                                                                .message
                                                        }
                                                    </p>
                                                )}
                                            </div>

                                            <div>
                                                <label className="text-sm font-medium">
                                                    Email
                                                </label>

                                                <Input
                                                    type="email"
                                                    placeholder="john@gmail.com"
                                                    {...register(
                                                        'email'
                                                    )}
                                                />

                                                {errors.email && (
                                                    <p className="text-red-500 text-sm mt-1">
                                                        {
                                                            errors.email
                                                                .message
                                                        }
                                                    </p>
                                                )}
                                            </div>
                                        </div>

                                        <div>
                                            <label className="text-sm font-medium">
                                                Phone Number
                                            </label>

                                            <Input
                                                placeholder="+91 9876543210"
                                                {...register(
                                                    'phone'
                                                )}
                                            />

                                            {errors.phone && (
                                                <p className="text-red-500 text-sm mt-1">
                                                    {
                                                        errors.phone
                                                            .message
                                                    }
                                                </p>
                                            )}
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div>
                                                <label className="text-sm font-medium">
                                                    Business Type
                                                </label>

                                                <select
                                                    {...register(
                                                        'businessType'
                                                    )}
                                                    className="w-full h-10 border rounded-md px-3 bg-white"
                                                >
                                                    <option value="Retail">
                                                        Retail &
                                                        Boutiques
                                                    </option>

                                                    <option value="Healthcare">
                                                        Healthcare &
                                                        Clinics
                                                    </option>

                                                    <option value="Services">
                                                        Professional
                                                        Services
                                                    </option>

                                                    <option value="E-commerce">
                                                        E-commerce
                                                    </option>

                                                    <option value="Other">
                                                        Other
                                                    </option>
                                                </select>
                                            </div>

                                            <div>
                                                <label className="text-sm font-medium">
                                                    Monthly Revenue
                                                </label>

                                                <select
                                                    {...register(
                                                        'revenue'
                                                    )}
                                                    className="w-full h-10 border rounded-md px-3 bg-white"
                                                >
                                                    <option value="<1L">
                                                        Under ₹1 Lakh
                                                    </option>

                                                    <option value="1-5L">
                                                        ₹1 - ₹5 Lakhs
                                                    </option>

                                                    <option value="5-10L">
                                                        ₹5 - ₹10 Lakhs
                                                    </option>

                                                    <option value="10L+">
                                                        ₹10 Lakhs+
                                                    </option>
                                                </select>
                                            </div>
                                        </div>

                                        <div>
                                            <label className="text-sm font-medium">
                                                Message
                                            </label>

                                            <Textarea
                                                placeholder="Tell us about your business goals..."
                                                className="min-h-[120px]"
                                                {...register(
                                                    'message'
                                                )}
                                            />

                                            {errors.message && (
                                                <p className="text-red-500 text-sm mt-1">
                                                    {
                                                        errors.message
                                                            .message
                                                    }
                                                </p>
                                            )}
                                        </div>

                                        <Button
                                            type="submit"
                                            size="lg"
                                            className="w-full"
                                            disabled={
                                                isSubmitting
                                            }
                                        >
                                            {isSubmitting
                                                ? 'Sending...'
                                                : 'Request Strategy Call'}
                                        </Button>
                                    </form>
                                </CardContent>
                            </Card>
                        </AnimatedSection>
                    </div>

                    {/* CONTACT INFO */}
                    <div className="lg:col-span-2 space-y-6">
                        <AnimatedSection delay={0.1}>
                            <Card className="bg-white border-slate-200 shadow-lg h-full">
                                <CardContent className="p-8 flex flex-col justify-center h-full">
                                    <h3 className="text-xl font-bold text-slate-900 mb-8">
                                        Contact Information
                                    </h3>

                                    <div className="space-y-6">
                                        <div className="flex items-start gap-4">
                                            <div className="bg-primary/10 p-3 rounded-full text-primary">
                                                <Mail size={24} />
                                            </div>

                                            <div>
                                                <p className="text-sm font-semibold text-slate-900">
                                                    Email
                                                </p>

                                                <a
                                                    href="mailto:rakeshtamboli006688@gmail.com"
                                                    className="text-slate-600 hover:text-primary transition-colors"
                                                >
                                                    rakeshtamboli006688@gmail.com
                                                </a>
                                            </div>
                                        </div>

                                        <div className="flex items-start gap-4">
                                            <div className="bg-primary/10 p-3 rounded-full text-primary">
                                                <Phone size={24} />
                                            </div>

                                            <div>
                                                <p className="text-sm font-semibold text-slate-900">
                                                    Phone & WhatsApp
                                                </p>

                                                <a
                                                    href="tel:+918898540877"
                                                    className="text-slate-600 hover:text-primary transition-colors"
                                                >
                                                    +91 8898540877
                                                </a>
                                            </div>
                                        </div>

                                        <div className="flex items-start gap-4">
                                            <div className="bg-primary/10 p-3 rounded-full text-primary">
                                                <MapPin
                                                    size={24}
                                                />
                                            </div>

                                            <div>
                                                <p className="text-sm font-semibold text-slate-900">
                                                    Location
                                                </p>

                                                <p className="text-slate-600">
                                                    Mumbai,
                                                    Maharashtra
                                                    <br />
                                                    India
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex items-start gap-4">
                                            <div className="bg-primary/10 p-3 rounded-full text-primary">
                                                <Clock
                                                    size={24}
                                                />
                                            </div>

                                            <div>
                                                <p className="text-sm font-semibold text-slate-900">
                                                    Working Hours
                                                </p>

                                                <p className="text-slate-600">
                                                    Mon - Sat
                                                    <br />
                                                    10:00 AM -
                                                    7:00 PM IST
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </AnimatedSection>
                    </div>
                </div>

                {/* QUICK ACTIONS */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
                    {/* CALL */}
                    <AnimatedSection delay={0.2}>
                        <Card className="hover:border-primary/50 transition-colors group">
                            <CardContent className="p-6 text-center">
                                <div className="bg-slate-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <Phone size={28} />
                                </div>

                                <h4 className="font-bold text-slate-900 mb-2">
                                    Schedule a Call
                                </h4>

                                <p className="text-sm text-slate-600 mb-4">
                                    Pick a time that works
                                    for you.
                                </p>

                                <Button
                                    variant="outline"
                                    className="w-full"
                                >
                                    View Calendar
                                </Button>
                            </CardContent>
                        </Card>
                    </AnimatedSection>

                    {/* WHATSAPP */}
                    <AnimatedSection delay={0.3}>
                        <Card className="hover:border-primary/50 transition-colors group">
                            <CardContent className="p-6 text-center">
                                <div className="bg-slate-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <MessageSquare
                                        size={28}
                                    />
                                </div>

                                <h4 className="font-bold text-slate-900 mb-2">
                                    WhatsApp Us
                                </h4>

                                <p className="text-sm text-slate-600 mb-4">
                                    Instant replies during
                                    working hours.
                                </p>

                                <Button
                                    variant="outline"
                                    className="w-full"
                                    asChild
                                >
                                    <a
                                        href="https://wa.me/918898540877"
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        Chat Now
                                    </a>
                                </Button>
                            </CardContent>
                        </Card>
                    </AnimatedSection>

                    {/* EMAIL */}
                    <AnimatedSection delay={0.4}>
                        <Card className="hover:border-primary/50 transition-colors group">
                            <CardContent className="p-6 text-center">
                                <div className="bg-slate-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <Mail size={28} />
                                </div>

                                <h4 className="font-bold text-slate-900 mb-2">
                                    Email Us
                                </h4>

                                <p className="text-sm text-slate-600 mb-4">
                                    Drop us a line anytime.
                                </p>

                                <Button
                                    variant="outline"
                                    className="w-full"
                                    asChild
                                >
                                    <a href="mailto:rakeshtamboli006688@gmail.com">
                                        Send Email
                                    </a>
                                </Button>
                            </CardContent>
                        </Card>
                    </AnimatedSection>
                </div>
            </div>
        </div>
    )
}