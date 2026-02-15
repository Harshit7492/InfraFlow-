'use client'

import { MessageSquare, Radio, Phone, MessageCircle, Globe, Bot } from 'lucide-react'
import ServiceCard from './common/ServicesCard'

const services = [
  {
    icon: MessageSquare,
    title: 'WhatsApp Business API',
    description: 'Automate customer engagement with verified WhatsApp Business integration.',
    slug: 'whatsapp-business-api',
    color: 'bg-green-500',
  },
  {
    icon: Radio,
    title: 'Google RCS',
    description: 'Rich messaging with interactive buttons, carousels, and media support.',
    slug: 'google-rcs',
    color: 'bg-blue-500',
  },
  {
    icon: Phone,
    title: 'IVR/Voice',
    description: 'Intelligent voice response systems for seamless customer interactions.',
    slug: 'ivr-voice',
    color: 'bg-purple-500',
  },
  {
    icon: MessageCircle,
    title: 'Bulk SMS',
    description: 'Reliable SMS delivery at scale with real-time tracking and analytics.',
    slug: 'bulk-sms',
    color: 'bg-orange-500',
  },
  {
    icon: Globe,
    title: 'Web Development',
    description: 'Modern, responsive web applications built with cutting-edge technologies.',
    slug: 'web-development',
    color: 'bg-cyan-500',
  },
  {
    icon: Bot,
    title: 'AI Chatbots',
    description: 'Intelligent conversational AI powered by advanced machine learning.',
    slug: 'ai-chatbots',
    color: 'bg-pink-500',
  },
  {
    icon: Bot,
    title: 'App Development',
    description: 'Custom mobile applications for iOS and Android platforms.',
    slug: 'app-development',
    color: 'bg-purple-500',
  },
]

export function ServicesGrid() {
  return (
    <section className="relative py-16 sm:py-20 lg:py-24 theme-bg-secondary">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">

        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold sm:text-4xl lg:text-5xl theme-text-primary">
            Our Services
          </h2>
          <p className="mt-4 theme-text-secondary sm:text-lg">
            Comprehensive solutions to power your digital transformation
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>

      </div>
    </section>
  )
}
