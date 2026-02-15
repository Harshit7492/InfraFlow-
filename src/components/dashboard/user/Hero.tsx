'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as any },
    },
  };

  return (
    <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden py-10 bg-white dark:bg-slate-950">
      {/* Background Gradients */}
      <div className="absolute top-0 -left-4 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" />
      <div className="absolute top-0 -right-4 w-72 h-72 bg-emerald-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-700" />
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-1000" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center flex flex-col items-center"
        >
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-sm font-medium mb-6 border border-blue-100 dark:border-blue-800"
          >
            <Sparkles size={16} />
            <span>Innovating the Future of Software</span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-5xl lg:text-9xl font-bold leading-tight mb-6 bg-linear-to-r from-slate-900 via-[#0066FF] to-blue-600 dark:from-white dark:via-blue-400 dark:to-blue-200 bg-clip-text text-transparent"
          >
            Scalable Solutions for <br />
            <span className="text-[#0066FF]">Digital Excellence</span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-lg text-slate-600 dark:text-slate-400 mb-10 max-w-2xl"
          >
            We empower businesses with cutting-edge software engineering, cloud architecture, and premium design that drives high conversion and sustainable growth.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-wrap justify-center gap-4"
          >
            {/* <Button size="lg" className="bg-[#0066FF] hover:bg-blue-700 text-white px-8 rounded-full h-14 text-lg border-none shadow-lg shadow-blue-500/20">
              Get Started <ArrowRight className="ml-2" size={20} />
            </Button> */}
            <Button
              size="lg"
              variant="outline"
              className="border-slate-200 dark:border-slate-700 px-8 rounded-full h-14 text-lg hover:bg-slate-50 dark:hover:bg-slate-900"
            >
              Request a Quote <ArrowRight className="ml-2" size={20} />
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
