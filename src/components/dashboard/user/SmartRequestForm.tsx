// 'use client';

// import React, { useState } from 'react';
// import { motion } from 'framer-motion';
// import {
//     CheckCircle2,
//     Send,
//     User,
//     Mail,
//     Phone,
//     MessageSquare,
//     Building
// } from 'lucide-react';

// export function SmartRequestForm() {
//     const [formData, setFormData] = useState({
//         name: '',
//         email: '',
//         phone: '',
//         company: '',
//         message: '',
//     });
//     const [isSubmitting, setIsSubmitting] = useState(false);
//     const [isSubmitted, setIsSubmitted] = useState(false);

//     const updateFormData = (field: string, value: string) => {
//         setFormData(prev => ({ ...prev, [field]: value }));
//     };

//     const handleSubmit = async (e: React.FormEvent) => {
//         e.preventDefault();
//         setIsSubmitting(true);

//         // Simulate API call
//         setTimeout(() => {
//             setIsSubmitting(false);
//             setIsSubmitted(true);
//         }, 1500);
//     };

//     if (isSubmitted) {
//         return (
//             <section className="py-24 bg-slate-50 dark:bg-slate-900/50" id="contact">
//                 <div className="container mx-auto px-4">
//                     <div className="max-w-2xl mx-auto text-center">
//                         <motion.div
//                             initial={{ scale: 0 }}
//                             animate={{ scale: 1 }}
//                             transition={{ type: 'spring', damping: 12, stiffness: 200 }}
//                             className="w-24 h-24 bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-emerald-500/20"
//                         >
//                             <CheckCircle2 size={48} />
//                         </motion.div>

//                         <motion.h2
//                             initial={{ opacity: 0, y: 10 }}
//                             animate={{ opacity: 1, y: 0 }}
//                             transition={{ delay: 0.2 }}
//                             className="text-3xl font-bold text-slate-900 dark:text-white mb-4"
//                         >
//                             Message Sent Successfully!
//                         </motion.h2>

//                         <motion.p
//                             initial={{ opacity: 0, y: 10 }}
//                             animate={{ opacity: 1, y: 0 }}
//                             transition={{ delay: 0.3 }}
//                             className="text-slate-600 dark:text-slate-400 mb-10"
//                         >
//                             Thank you for reaching out. We'll get back to you within 24 hours.
//                         </motion.p>

//                         <motion.button
//                             initial={{ opacity: 0 }}
//                             animate={{ opacity: 1 }}
//                             transition={{ delay: 0.5 }}
//                             onClick={() => {
//                                 setIsSubmitted(false);
//                                 setFormData({ name: '', email: '', phone: '', company: '', message: '' });
//                             }}
//                             className="px-8 py-3 bg-[#0066FF] text-white rounded-full font-semibold hover:bg-blue-700 transition-all hover:scale-105 shadow-lg shadow-blue-500/20"
//                         >
//                             Send Another Message
//                         </motion.button>
//                     </div>
//                 </div>
//             </section>
//         );
//     }

//     return (
//         <section className="py-24 bg-slate-50 dark:bg-slate-900/50" id="contact">
//             <div className="container mx-auto px-4">
//                 <div className="max-w-4xl mx-auto">
//                     {/* Header */}
//                     <motion.div
//                         initial={{ opacity: 0, y: 20 }}
//                         animate={{ opacity: 1, y: 0 }}
//                         className="text-center mb-16"
//                     >
//                         <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
//                             Get in <span className="text-[#0066FF]">Touch</span>
//                         </h2>
//                         <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
//                             Have a project in mind? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
//                         </p>
//                     </motion.div>

//                     {/* Form Card */}
//                     <motion.div
//                         initial={{ opacity: 0, y: 30 }}
//                         animate={{ opacity: 1, y: 0 }}
//                         transition={{ delay: 0.2 }}
//                         className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden p-8 md:p-12"
//                     >
//                         <form onSubmit={handleSubmit} className="space-y-6">
//                             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                                 {/* Name Field */}
//                                 <div>
//                                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3 flex items-center gap-2">
//                                         <User size={16} className="text-[#0066FF]" />
//                                         Full Name
//                                         <span className="text-red-500">*</span>
//                                     </label>
//                                     <input
//                                         required
//                                         type="text"
//                                         placeholder="John Doe"
//                                         className="w-full p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-[#0066FF] focus:bg-white dark:focus:bg-slate-900 transition-all outline-none text-slate-900 dark:text-white placeholder:text-slate-400"
//                                         value={formData.name}
//                                         onChange={(e) => updateFormData('name', e.target.value)}
//                                     />
//                                 </div>

//                                 {/* Email Field */}
//                                 <div>
//                                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3 flex items-center gap-2">
//                                         <Mail size={16} className="text-[#0066FF]" />
//                                         Email Address
//                                         <span className="text-red-500">*</span>
//                                     </label>
//                                     <input
//                                         required
//                                         type="email"
//                                         placeholder="john@company.com"
//                                         className="w-full p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-[#0066FF] focus:bg-white dark:focus:bg-slate-900 transition-all outline-none text-slate-900 dark:text-white placeholder:text-slate-400"
//                                         value={formData.email}
//                                         onChange={(e) => updateFormData('email', e.target.value)}
//                                     />
//                                 </div>

//                                 {/* Phone Field */}
//                                 <div>
//                                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3 flex items-center gap-2">
//                                         <Phone size={16} className="text-[#0066FF]" />
//                                         Phone Number
//                                     </label>
//                                     <input
//                                         type="tel"
//                                         placeholder="+1 (555) 000-0000"
//                                         className="w-full p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-[#0066FF] focus:bg-white dark:focus:bg-slate-900 transition-all outline-none text-slate-900 dark:text-white placeholder:text-slate-400"
//                                         value={formData.phone}
//                                         onChange={(e) => updateFormData('phone', e.target.value)}
//                                     />
//                                 </div>

//                                 {/* Company Field */}
//                                 <div>
//                                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3 flex items-center gap-2">
//                                         <Building size={16} className="text-[#0066FF]" />
//                                         Company Name
//                                     </label>
//                                     <input
//                                         type="text"
//                                         placeholder="Your Company"
//                                         className="w-full p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-[#0066FF] focus:bg-white dark:focus:bg-slate-900 transition-all outline-none text-slate-900 dark:text-white placeholder:text-slate-400"
//                                         value={formData.company}
//                                         onChange={(e) => updateFormData('company', e.target.value)}
//                                     />
//                                 </div>
//                             </div>

//                             {/* Message Field */}
//                             <div>
//                                 <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3 flex items-center gap-2">
//                                     <MessageSquare size={16} className="text-[#0066FF]" />
//                                     Your Message
//                                     <span className="text-red-500">*</span>
//                                 </label>
//                                 <textarea
//                                     required
//                                     rows={6}
//                                     placeholder="Tell us about your project, ideas, or how we can help you..."
//                                     className="w-full p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-[#0066FF] focus:bg-white dark:focus:bg-slate-900 transition-all outline-none resize-none text-slate-900 dark:text-white placeholder:text-slate-400"
//                                     value={formData.message}
//                                     onChange={(e) => updateFormData('message', e.target.value)}
//                                 />
//                             </div>

//                             {/* Submit Button */}
//                             <div className="pt-4">
//                                 <button
//                                     type="submit"
//                                     disabled={isSubmitting}
//                                     className="w-full md:w-auto flex items-center justify-center gap-3 px-10 py-4 bg-[#0066FF] text-white rounded-full font-semibold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:scale-105 shadow-lg shadow-blue-500/20"
//                                 >
//                                     {isSubmitting ? (
//                                         <>
//                                             <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
//                                             Sending...
//                                         </>
//                                     ) : (
//                                         <>
//                                             Send Message
//                                             <Send size={20} />
//                                         </>
//                                     )}
//                                 </button>
//                             </div>

//                             <p className="text-xs text-slate-500 dark:text-slate-400 mt-4">
//                                 By submitting this form, you agree to our privacy policy and terms of service.
//                             </p>
//                         </form>
//                     </motion.div>

//                     {/* Contact Info Cards */}
//                     <motion.div
//                         initial={{ opacity: 0, y: 20 }}
//                         animate={{ opacity: 1, y: 0 }}
//                         transition={{ delay: 0.4 }}
//                         className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12"
//                     >
//                         <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 text-center">
//                             <div className="w-12 h-12 bg-blue-100 dark:bg-blue-950 text-[#0066FF] rounded-full flex items-center justify-center mx-auto mb-4">
//                                 <Mail size={24} />
//                             </div>
//                             <h3 className="font-semibold text-slate-900 dark:text-white mb-2">Email Us</h3>
//                             <p className="text-sm text-slate-600 dark:text-slate-400">hello@yourcompany.com</p>
//                         </div>

//                         <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 text-center">
//                             <div className="w-12 h-12 bg-blue-100 dark:bg-blue-950 text-[#0066FF] rounded-full flex items-center justify-center mx-auto mb-4">
//                                 <Phone size={24} />
//                             </div>
//                             <h3 className="font-semibold text-slate-900 dark:text-white mb-2">Call Us</h3>
//                             <p className="text-sm text-slate-600 dark:text-slate-400">+1 (555) 123-4567</p>
//                         </div>

//                         <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 text-center">
//                             <div className="w-12 h-12 bg-blue-100 dark:bg-blue-950 text-[#0066FF] rounded-full flex items-center justify-center mx-auto mb-4">
//                                 <Building size={24} />
//                             </div>
//                             <h3 className="font-semibold text-slate-900 dark:text-white mb-2">Visit Us</h3>
//                             <p className="text-sm text-slate-600 dark:text-slate-400">123 Business St, Suite 100</p>
//                         </div>
//                     </motion.div>
//                 </div>
//             </div>
//         </section>
//     );
// }


'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Send, User, Mail, Phone, MessageSquare, Building } from 'lucide-react';

export function SmartRequestForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');

  const updateFormData = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    try {
      // Replace with your Google Apps Script Web App URL
      const GOOGLE_SCRIPT_URL = 'YOUR_GOOGLE_APPS_SCRIPT_URL_HERE';

      const response = await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors', // Important for Google Apps Script
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          company: formData.company,
          message: formData.message,
          timestamp: new Date().toISOString(),
        }),
      });

      // With no-cors mode, we can't read the response, so we assume success
      setIsSubmitting(false);
      setIsSubmitted(true);

    } catch (err) {
      console.error('Error submitting form:', err);
      setError('Failed to submit form. Please try again.');
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <section className="py-20 px-4 bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-950 dark:to-slate-900 min-h-screen flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-md"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="w-20 h-20 bg-green-100 dark:bg-green-950 text-green-600 dark:text-green-400 rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <CheckCircle2 size={40} />
          </motion.div>

          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
            Message Sent Successfully!
          </h2>

          <p className="text-slate-600 dark:text-slate-400 mb-8">
            Thank you for reaching out. We'll get back to you within 24 hours.
          </p>

          <button
            onClick={() => {
              setIsSubmitted(false);
              setFormData({ name: '', email: '', phone: '', company: '', message: '' });
            }}
            className="px-8 py-3 bg-[#0066FF] text-white rounded-full font-semibold hover:bg-blue-700 transition-all hover:scale-105 shadow-lg shadow-blue-500/20"
          >
            Send Another Message
          </button>
        </motion.div>
      </section>
    );
  }

  return (
    <section className="py-20 px-4 bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-950 dark:to-slate-900 min-h-screen">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            Get in Touch
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Have a project in mind? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>
        </motion.div>

        {/* Form Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 p-8 md:p-12"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Error Message */}
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 rounded-xl text-red-600 dark:text-red-400"
              >
                {error}
              </motion.div>
            )}

            {/* Name Field */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                Full Name <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <User size={20} className="text-slate-400" />
                </div>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => updateFormData('name', e.target.value)}
                  className="w-full pl-12 pr-4 py-3.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-slate-900 dark:text-white"
                  placeholder="John Doe"
                />
              </div>
            </div>

            {/* Email Field */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                Email Address <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Mail size={20} className="text-slate-400" />
                </div>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => updateFormData('email', e.target.value)}
                  className="w-full pl-12 pr-4 py-3.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-slate-900 dark:text-white"
                  placeholder="john@example.com"
                />
              </div>
            </div>

            {/* Phone Field */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                Phone Number
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Phone size={20} className="text-slate-400" />
                </div>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => updateFormData('phone', e.target.value)}
                  className="w-full pl-12 pr-4 py-3.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-slate-900 dark:text-white"
                  placeholder="+1 (555) 123-4567"
                />
              </div>
            </div>

            {/* Company Field */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                Company Name
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Building size={20} className="text-slate-400" />
                </div>
                <input
                  type="text"
                  value={formData.company}
                  onChange={(e) => updateFormData('company', e.target.value)}
                  className="w-full pl-12 pr-4 py-3.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-slate-900 dark:text-white"
                  placeholder="Acme Inc."
                />
              </div>
            </div>

            {/* Message Field */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                Your Message <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <div className="absolute top-3.5 left-0 pl-4 pointer-events-none">
                  <MessageSquare size={20} className="text-slate-400" />
                </div>
                <textarea
                  required
                  value={formData.message}
                  onChange={(e) => updateFormData('message', e.target.value)}
                  rows={5}
                  className="w-full pl-12 pr-4 py-3.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-slate-900 dark:text-white resize-none"
                  placeholder="Tell us about your project..."
                />
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full md:w-auto flex items-center justify-center gap-3 px-10 py-4 bg-[#0066FF] text-white rounded-full font-semibold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:scale-105 shadow-lg shadow-blue-500/20"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message
                    <Send size={20} />
                  </>
                )}
              </button>
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-400 mt-4">
              By submitting this form, you agree to our privacy policy and terms of service.
            </p>
          </form>
        </motion.div>

        {/* Contact Info Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12"
        >
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 text-center">
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-950 text-[#0066FF] rounded-full flex items-center justify-center mx-auto mb-4">
              <Mail size={24} />
            </div>
            <h3 className="font-semibold text-slate-900 dark:text-white mb-2">Email Us</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">hello@yourcompany.com</p>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 text-center">
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-950 text-[#0066FF] rounded-full flex items-center justify-center mx-auto mb-4">
              <Phone size={24} />
            </div>
            <h3 className="font-semibold text-slate-900 dark:text-white mb-2">Call Us</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">+1 (555) 123-4567</p>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 text-center">
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-950 text-[#0066FF] rounded-full flex items-center justify-center mx-auto mb-4">
              <Building size={24} />
            </div>
            <h3 className="font-semibold text-slate-900 dark:text-white mb-2">Visit Us</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">123 Business St, Suite 100</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}