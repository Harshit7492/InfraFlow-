'use client'

import { Check } from 'lucide-react'
import { useState } from 'react'
import Link from 'next/link'

const pricingData = [
  {
    id: 'html',
    title: 'HTML/CSS',
    subtitle: 'Basic',
    desc: 'Perfect for simple static websites',
    price: { USD: 180, EUR: 165, INR: 15000 },
    features: [
      'Up to 5 static pages (HTML, CSS, JS)',
      'Fully responsive design',
      'Basic SEO setup (meta tags, sitemap)',
      'Fast-loading lightweight site',
      'Contact form with email integration',
      '1 round of revisions included',
      'Email support (Mon–Fri)',
    ],
    cta: 'Contact Us',
    popular: false,
  },
  {
    id: 'wordpress',
    title: 'WordPress',
    subtitle: 'Standard',
    desc: 'Flexible CMS for blogs, business, and e-commerce',
    price: { USD: 300, EUR: 275, INR: 25000 },
    features: [
      'Custom WordPress theme design & setup',
      'Up to 10 pages with CMS editing',
      'E-commerce support (WooCommerce)',
      'SEO plugins & optimization',
      'Blog setup with categories & tags',
      'Plugin integration (forms, sliders, galleries)',
      '2 rounds of revisions included',
      'Email & chat support',
    ],
    cta: 'Contact Us',
    popular: true,
  },
  {
    id: 'mern',
    title: 'MERN Stack',
    subtitle: 'Most Popular',
    desc: 'Best for startups & businesses scaling fast',
    price: { USD: 1800, EUR: 1650, INR: 150000 },
    features: [
      'Full-stack app (MongoDB, Express, React, Node.js)',
      'Dynamic pages with CMS or admin panel',
      'User authentication & roles',
      'E-commerce functionality',
      'API integrations',
      'Advanced SEO + analytics',
      '3 rounds of revisions included',
      'Priority email & chat support',
    ],
    cta: 'Get Premium Quote',
    popular: true,
  },
  {
    id: 'laravel',
    title: 'Laravel Advanced',
    subtitle: 'Enterprise',
    desc: 'Enterprise-grade solution with PHP & Laravel',
    price: { USD: 600, EUR: 550, INR: 50000 },
    features: [
      'Custom Laravel backend',
      'Advanced e-commerce (multi-vendor, subscriptions)',
      'REST APIs / GraphQL',
      'CRM / ERP integration',
      'Advanced security (JWT, OAuth, 2FA)',
      'Performance optimization & caching',
      'Dedicated project manager',
      'Ongoing maintenance & updates',
      '24/7 premium support',
    ],
    cta: 'Contact Enterprise Team',
    popular: false,
  },
]

export default function Pricing() {
  const [currency, setCurrency] = useState('USD')

  return (
    <section className="py-20 theme-bg-secondary">
      <div className="container mx-auto px-4">

        {/* Header */}
        <div className="mb-10 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold theme-text-primary">
            Transparent, Affordable Pricing
          </h2>
          <p className="mt-3 theme-text-secondary">
            Choose the perfect plan for your project. All prices include design, development, and initial support.
          </p>

          {/* Currency Toggle */}
          <div className="mt-6 flex justify-center gap-3">
            {['USD', 'EUR', 'INR'].map((cur) => (
              <button
                key={cur}
                onClick={() => setCurrency(cur)}
                className={`rounded-full px-4 py-1 text-sm font-medium border transition
                  ${currency === cur
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'theme-border theme-text-secondary hover:bg-gray-100 dark:hover:bg-neutral-800'
                  }`}
              >
                {cur}
              </button>
            ))}
          </div>
        </div>

        {/* Pricing Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pricingData.map((plan) => (
            <div
              key={plan.id}
              className={`relative rounded-xl p-6 theme-card theme-border transition hover:shadow-xl
                ${plan.popular ? 'ring-2 ring-blue-500 scale-[1.02]' : ''}`}
            >
              {plan.popular && (
                <span className="absolute -top-3 right-4 rounded-full bg-blue-600 px-3 py-1 text-xs font-semibold text-white">
                  Popular
                </span>
              )}

              <h3 className="text-lg font-semibold theme-text-primary">
                {plan.title}
              </h3>

              <p className="text-sm theme-text-secondary">
                {plan.subtitle}
              </p>

              <p className="mt-2 text-xs theme-text-secondary">
                {plan.desc}
              </p>

              <div className="my-4 text-3xl font-bold theme-text-primary">
                {currency === 'USD' && '$'}
                {currency === 'EUR' && '€'}
                {currency === 'INR' && '₹'}
                {/* {plan.price[currency]} */}
              </div>

              <ul className="space-y-2 text-sm theme-text-secondary">
                {plan.features.map((f) => (
                  <li key={f} className="flex gap-2">
                    <Check className="h-4 w-4 text-green-500 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <Link
                href="/contact"
                className={`mt-6 inline-block w-full rounded-lg px-4 py-2 text-center text-sm font-semibold transition
                  ${plan.popular
                    ? 'bg-blue-600 text-white hover:bg-blue-700'
                    : 'border theme-border theme-text-primary hover:bg-gray-100 dark:hover:bg-neutral-800'
                  }`}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
