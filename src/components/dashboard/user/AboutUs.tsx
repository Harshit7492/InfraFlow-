'use client';

import { motion } from 'framer-motion';
import { Target, Zap, Shield, Users } from 'lucide-react';

const stats = [
    { label: 'Cloud Projects', value: '250+' },
    { label: 'Success Rate', value: '99%' },
    { label: 'Expert Engineers', value: '50+' },
    { label: 'Digital Impact', value: '$2B+' },
];

const features = [
    {
        icon: Zap,
        title: 'High-Velocity Delivery',
        description: 'We prioritize speed without compromising on the structural integrity of your software.',
    },
    {
        icon: Target,
        title: 'Scalable Architecture',
        description: 'Our systems are designed to handle millions of requests from day one.',
    },
    {
        icon: Shield,
        title: 'Enterprise Security',
        description: 'Military-grade encryption and security protocols are baked into every line of code.',
    },
    {
        icon: Users,
        title: 'Co-Development Strategy',
        description: 'We don\'t just work for you; we work WITH you as an extension of your own team.',
    },
];

export function AboutUs() {
    return (
        <section className="py-24 bg-white dark:bg-slate-950 overflow-hidden relative">
            <div className="container mx-auto px-4">
                <div className="grid lg:grid-cols-2 gap-20 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="text-4xl lg:text-5xl font-bold mb-8 text-slate-900 dark:text-white leading-tight">
                            Driving <span className="text-[#0066FF]">Digital Transformation</span> Through Engineering Excellence
                        </h2>
                        <p className="text-lg text-slate-600 dark:text-slate-400 mb-10 leading-relaxed">
                            Founded on the principles of scalability and resilience, we help businesses navigate the complexities of modern software development. Our approach combines mathematical precision with creative problem-solving.
                        </p>

                        <div className="grid grid-cols-2 gap-8 mb-12">
                            {stats.map((stat) => (
                                <div key={stat.label}>
                                    <div className="text-3xl font-bold text-[#0066FF] mb-1">{stat.value}</div>
                                    <div className="text-sm font-medium text-slate-500 dark:text-slate-500 uppercase tracking-widest">{stat.label}</div>
                                </div>
                            ))}
                        </div>

                        <div className="h-px w-full bg-linear-to-r from-blue-500/50 to-transparent mb-12" />
                    </motion.div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {features.map((feature, index) => (
                            <motion.div
                                key={feature.title}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1, duration: 0.5 }}
                                className="p-8 rounded-3xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 hover:border-blue-500/30 transition-colors group"
                            >
                                <div className="w-12 h-12 rounded-2xl bg-blue-500/10 text-[#0066FF] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                    <feature.icon size={24} />
                                </div>
                                <h3 className="text-xl font-bold mb-3 text-slate-900 dark:text-white">{feature.title}</h3>
                                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                                    {feature.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Decorative blurred circle */}
            <div className="absolute top-1/2 -right-64 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[120px] -z-10" />
        </section>
    );
}
