'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

interface ServiceCardProps {
  service: {
    title: string
    description: string
    icon: React.ComponentType<{ className?: string }>
    color: string
    slug: string
  }
}



export default function ServiceCard({ service }: ServiceCardProps) {
  const Icon = service.icon

  return (
    <Link href={`/services/${service.slug}`} className="group block h-full">
      <div className="h-full rounded-xl theme-card theme-border p-6 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">

        <div className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg ${service.color} text-white`}>
          <Icon className="h-6 w-6" />
        </div>

        <h3 className="flex items-center gap-2 text-lg sm:text-xl font-semibold theme-text-primary group-hover:text-blue-600 transition-colors">
          {service.title}
          <ArrowRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
        </h3>

        <p className="mt-2 text-sm sm:text-base theme-text-secondary">
          {service.description}
        </p>

      </div>
    </Link>
  )
}
