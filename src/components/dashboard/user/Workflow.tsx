'use client';

import { motion } from 'framer-motion';
import {
    Search,
    Lightbulb,
    Code2,
    ShieldCheck,
    Rocket,
    Settings
} from 'lucide-react';

const steps = [
    {
        title: 'Discovery',
        description: 'We dive deep into your business goals, target audience, and technical requirements.',
        icon: Search,
        color: 'text-blue-500',
        bgColor: 'bg-blue-500/10',
    },
    {
        title: 'Strategy',
        description: 'Developing a comprehensive roadmap, architecture design, and project milestones.',
        icon: Lightbulb,
        color: 'text-amber-500',
        bgColor: 'bg-amber-500/10',
    },
    {
        title: 'Development',
        description: 'Agile execution using cutting-edge tech stacks with regular progress updates.',
        icon: Code2,
        color: 'text-[#0066FF]',
        bgColor: 'bg-[#0066FF]/10',
    },
    {
        title: 'Quality Assurance',
        description: 'Rigorous automated and manual testing to ensure flawless performance.',
        icon: ShieldCheck,
        color: 'text-emerald-500',
        bgColor: 'bg-emerald-500/10',
    },
    {
        title: 'Deployment',
        description: 'Seamless launch and infrastructure setup with zero-downtime strategies.',
        icon: Rocket,
        color: 'text-purple-500',
        bgColor: 'bg-purple-500/10',
    },
    {
        title: 'Maintenance',
        description: 'Ongoing support, optimizations, and scaling based on real-world data.',
        icon: Settings,
        color: 'text-slate-500',
        bgColor: 'bg-slate-500/10',
    },
];

export function Workflow() {
    return (
        <section className="py-24 bg-white dark:bg-slate-950 overflow-hidden">
            <div className="container mx-auto px-4">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl lg:text-5xl font-bold mb-6 text-slate-900 dark:text-white"
                    >
                        How We <span className="text-[#0066FF]">Deliver</span> Excellence
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-lg text-slate-600 dark:text-slate-400"
                    >
                        Our battle-tested workflow ensures every project is delivered on time, within budget, and at enterprise standards.
                    </motion.p>
                </div>

                <div className="relative">
                    {/* Vertical line for desktop */}
                    <div className="absolute left-1/2 transform -translate-x-1/2 top-0 bottom-0 w-px bg-slate-200 dark:bg-slate-800 hidden lg:block" />

                    <div className="space-y-12 lg:space-y-0">
                        {steps.map((step, index) => (
                            <motion.div
                                key={step.title}
                                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                                className={`flex flex-col lg:flex-row items-center gap-8 lg:gap-0 ${index % 2 === 0 ? 'lg:flex-row-reverse' : ''
                                    }`}
                            >
                                {/* Content */}
                                <div className="w-full lg:w-1/2 lg:px-12">
                                    <div className={`p-8 rounded-[2rem] border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/30 backdrop-blur-sm hover:shadow-xl transition-shadow duration-500 ${index % 2 === 0 ? 'text-right' : 'text-left'
                                        }`}>
                                        <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl ${step.bgColor} ${step.color} mb-4`}>
                                            <step.icon size={24} />
                                        </div>
                                        <h3 className="text-2xl font-bold mb-3 text-slate-900 dark:text-white">{step.title}</h3>
                                        <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                                            {step.description}
                                        </p>
                                    </div>
                                </div>

                                {/* Vertical dot/marker */}
                                <div className="relative z-10 flex items-center justify-center w-12 lg:w-0">
                                    <div className="w-4 h-4 rounded-full bg-[#0066FF] border-4 border-white dark:border-slate-950 shadow-[0_0_15px_rgba(0,102,255,0.5)]" />
                                </div>

                                {/* Spacer for layout */}
                                <div className="hidden lg:block lg:w-1/2" />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
