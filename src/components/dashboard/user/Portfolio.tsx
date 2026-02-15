'use client';

import { motion } from 'framer-motion';
import { ExternalLink, Layers } from 'lucide-react';
import Image from 'next/image';

const projects = [
    {
        title: 'FinTech Dashboard',
        category: 'Web Application',
        description: 'Real-time financial analytics with enterprise-grade security.',
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800',
        tags: ['React', 'D3.js', 'AWS'],
    },
    {
        title: 'Eco-Track Mobile',
        category: 'App Development',
        description: 'Sustainability tracking app with hyper-local data insights.',
        image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800',
        tags: ['Flutter', 'Firebase', 'Node.js'],
    },
    {
        title: 'CloudScale Infrastructure',
        category: 'Cloud Services',
        description: 'Zero-downtime migration for high-traffic e-commerce.',
        image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800',
        tags: ['Kubernetes', 'GCP', 'Terraform'],
    },
    {
        title: 'Venture WordPress',
        category: 'WordPress',
        description: 'Custom headless WordPress for a global VC firm.',
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
        tags: ['Next.js', 'WP Engine', 'GraphQL'],
    },
];

export function Portfolio() {
    return (
        <section className="py-24 bg-slate-50 dark:bg-slate-900/30">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
                    <div className="max-w-2xl">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900/30 text-[#0066FF] text-xs font-bold uppercase tracking-wider mb-4"
                        >
                            <Layers size={14} />
                            <span>Our Portfolio</span>
                        </motion.div>
                        <motion.h2
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white"
                        >
                            Solutions That <span className="text-[#0066FF]">Define</span> The Industry
                        </motion.h2>
                    </div>
                    <motion.button
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="text-[#0066FF] font-bold hover:underline inline-flex items-center gap-2"
                    >
                        View All Projects <ExternalLink size={18} />
                    </motion.button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.title}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group relative h-[400px] rounded-[2.5rem] overflow-hidden bg-slate-200 dark:bg-slate-800"
                        >
                            {/* Image with overlay */}
                            <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-700"
                                />
                                <div className="absolute inset-0 bg-linear-to-t from-slate-950 via-slate-950/40 to-transparent opacity-80" />
                            </div>

                            {/* Content - always visible but animates more on hover */}
                            <div className="absolute inset-0 p-10 flex flex-col justify-end">
                                <div className="transform transition-transform duration-500 group-hover:translate-y-[-10px]">
                                    <span className="text-blue-400 text-sm font-medium mb-2 block">{project.category}</span>
                                    <h3 className="text-3xl font-bold text-white mb-4">{project.title}</h3>
                                    <p className="text-slate-300 mb-6 max-w-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                        {project.description}
                                    </p>

                                    <div className="flex flex-wrap gap-2">
                                        {project.tags.map(tag => (
                                            <span key={tag} className="px-3 py-1 rounded-lg bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs font-medium">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="absolute top-8 right-8 w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all duration-500 rotate-45 group-hover:rotate-0">
                                <ExternalLink size={20} />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
