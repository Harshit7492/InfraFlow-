// components/Footer.jsx
'use client';
import Link from 'next/link';
import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerSections = [
    {
      title: 'Services',
      links: [
        { label: 'WhatsApp API', path: '/#services' },
        { label: 'Google RCS', path: '/#services' },
        { label: 'IVR Solutions', path: '/#services' },
        { label: 'Web Development', path: '/#services' },
      ],
    },
    {
      title: 'Company',
      links: [
        { label: 'About Us', path: '/about' },
        { label: 'Contact', path: '/contact' },
        { label: 'Privacy Policy', path: '/privacy' },
        { label: 'Terms & Conditions', path: '/terms' },
      ],
    },
  ];

  const socialLinks = [
    {
      icon: 'fa-brands fa-whatsapp',
      url: 'https://wa.me/919792039231?text=Hello%20I%20am%20interested%20in%20your%20services',
      label: 'WhatsApp',
    },
    {
      icon: 'fa-brands fa-linkedin-in',
      url: 'https://www.linkedin.com/in/technicaljitendra/',
      label: 'LinkedIn',
    },
    {
      icon: 'fa-brands fa-instagram',
      url: 'https://www.instagram.com/jitendra_technical_/',
      label: 'Instagram',
    },
  ];

  const contactInfo = [
    { icon: 'fa-solid fa-envelope', text: 'support@pingvia.com', href: 'mailto:support@pingvia.com' },
    { icon: 'fa-solid fa-phone', text: '+91 98765 43210', href: 'tel:+919876543210' },
    { icon: 'fa-solid fa-location-dot', text: 'Lucknow, India' },
  ];

  return (
      <footer className="py-20 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-2">
              <div className="text-2xl font-bold bg-[#0066FF] bg-clip-text text-transparent mb-6">
                Tech<span className="text-slate-900 dark:text-white">Flow</span>
              </div>
              <p className="text-slate-500 dark:text-slate-400 max-w-sm mb-8">
                Smart business communication for the modern age. Automate, engage, and scale your brand globally.
                Engineering high-performance software and cloud solutions for enterprises worldwide. We turn complex requirements into scalable digital products.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-slate-900 dark:text-white mb-6 uppercase tracking-widest text-xs">Navigation</h4>
              <ul className="space-y-4 text-sm text-slate-500 dark:text-slate-400">
                <li><a href="#services" className="hover:text-[#0066FF] transition-colors">Services</a></li>
                <li><a href="#portfolio" className="hover:text-[#0066FF] transition-colors">Portfolio</a></li>
                <li><a href="#workflow" className="hover:text-[#0066FF] transition-colors">Workflow</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-slate-900 dark:text-white mb-6 uppercase tracking-widest text-xs">Legal</h4>
              <ul className="space-y-4 text-sm text-slate-500 dark:text-slate-400">
                <li><Link href="/user/terms" className="hover:text-[#0066FF] transition-colors">Terms of Service</Link></li>
                <li><Link href="/user/privacy" className="hover:text-[#0066FF] transition-colors">Privacy Policy</Link></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-100 dark:border-slate-900 text-center">
            <p className="text-slate-500 dark:text-slate-500 text-xs">
              © 2026 TechFlow IT Services. All rights reserved. Scalable Solutions for Digital Excellence.
            </p>
          </div>
        </div>
      </footer>
  );
};

export default Footer;