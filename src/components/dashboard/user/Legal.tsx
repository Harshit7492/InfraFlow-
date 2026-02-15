'use client';

import { motion } from 'framer-motion';

export function LegalLayout({ title, children }: { title: string, children: React.ReactNode }) {
    return (
        <div className="py-24 bg-white dark:bg-slate-950 min-h-screen">
            <div className="container mx-auto px-4 max-w-4xl">
                <motion.h1
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-4xl font-bold mb-12 text-slate-900 dark:text-white border-b pb-8 border-slate-100 dark:border-slate-800"
                >
                    {title}
                </motion.h1>
                <div className="prose prose-slate dark:prose-invert max-w-none text-slate-600 dark:text-slate-400 space-y-6">
                    {children}
                </div>
            </div>
        </div>
    );
}

export function TermsContent() {
    return (
        <>
            <section>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">1. Introduction</h2>
                <p>Welcome to TechFlow IT Services. By accessing our website and using our services, you agree to comply with and be bound by the following terms and conditions.</p>
            </section>
            <section>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">2. Services</h2>
                <p>We provide software development, cloud architecture, and maintenance services. All project timelines and deliverables will be governed by individual Service Level Agreements (SLAs).</p>
            </section>
            <section>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">3. Intellectual Property</h2>
                <p>Unless otherwise stated in a specific contract, all custom code and designs developed for clients remain the intellectual property of the client upon full payment.</p>
            </section>
            <section>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">4. Limitation of Liability</h2>
                <p>TechFlow is not liable for indirect, incidental, or consequential damages resulting from the use or inability to use our services.</p>
            </section>
        </>
    );
}

export function PrivacyContent() {
    return (
        <>
            <section>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">1. Data Collection</h2>
                <p>We collect information you provide directly to us through our service request form, including name, email, and company details.</p>
            </section>
            <section>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">2. Use of Information</h2>
                <p>Your data is used solely to respond to your inquiries and provide the requested IT services. We do not sell your personal data to third parties.</p>
            </section>
            <section>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">3. Security</h2>
                <p>We implement industry-standard encryption and security measures to protect your sensitive business information.</p>
            </section>
        </>
    );
}
