import { notFound } from 'next/navigation'
import { MessageSquare, CheckCircle, TrendingUp, Users, Zap, Shield } from 'lucide-react'

const serviceData: Record<string, any> = {
  'whatsapp-business-api': {
    title: 'WhatsApp Business API',
    icon: MessageSquare,
    color: 'bg-green-500',
    description: 'Transform customer engagement with official WhatsApp Business API integration',
    benefits: [
      { icon: Users, title: 'Reach 2B+ Users', desc: 'Connect with customers on the world\'s most popular messaging platform' },
      { icon: Zap, title: 'Instant Automation', desc: 'Automate responses, notifications, and customer support 24/7' },
      { icon: TrendingUp, title: 'Boost Sales', desc: 'Increase conversion rates by 40% with personalized messaging' },
      { icon: Shield, title: 'Verified Badge', desc: 'Build trust with official green checkmark verification' },
    ],
    features: [
      'Automated customer support chatbots',
      'Bulk messaging campaigns',
      'Rich media support (images, videos, documents)',
      'Interactive buttons and quick replies',
      'Order notifications and updates',
      'Payment integration',
      'Analytics and reporting dashboard',
      'Multi-agent support',
    ],
    useCases: [
      { title: 'E-Commerce', desc: 'Send order confirmations, shipping updates, and promotional offers' },
      { title: 'Healthcare', desc: 'Appointment reminders, test results, and health tips' },
      { title: 'Banking', desc: 'Transaction alerts, account updates, and customer support' },
      { title: 'Education', desc: 'Class schedules, exam notifications, and student engagement' },
    ],
    pricing: {
      starter: { price: '$99', features: ['1,000 conversations/month', 'Basic automation', 'Email support'] },
      business: { price: '$299', features: ['10,000 conversations/month', 'Advanced automation', 'Priority support', 'Analytics'] },
      enterprise: { price: 'Custom', features: ['Unlimited conversations', 'Custom integrations', 'Dedicated account manager', 'SLA guarantee'] },
    },
  },
}

export default function ServiceDetailPage({ params }: { params: { slug: string } }) {
  const service = serviceData[params.slug]
  
  if (!service) {
    notFound()
  }

  const Icon = service.icon

  return (
    <div className="min-h-screen theme-bg-primary">
      {/* Hero Section */}
      <section className="relative py-20 theme-bg-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <div className={`inline-flex items-center justify-center w-20 h-20 rounded-2xl ${service.color} text-white mb-6`}>
              <Icon className="w-10 h-10" />
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 theme-text-primary">
              {service.title}
            </h1>
            <p className="text-xl theme-text-secondary max-w-2xl mx-auto">
              {service.description}
            </p>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12 theme-text-primary">
            Why Choose {service.title}?
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {service.benefits.map((benefit: any, i: number) => {
              const BenefitIcon = benefit.icon
              return (
                <div key={i} className="theme-card theme-border rounded-xl p-6 text-center">
                  <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg ${service.color} text-white mb-4`}>
                    <BenefitIcon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2 theme-text-primary">{benefit.title}</h3>
                  <p className="text-sm theme-text-secondary">{benefit.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 theme-bg-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-12 theme-text-primary">Key Features</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {service.features.map((feature: string, i: number) => (
                <div key={i} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" />
                  <span className="theme-text-secondary">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12 theme-text-primary">Use Cases</h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {service.useCases.map((useCase: any, i: number) => (
              <div key={i} className="theme-card theme-border rounded-xl p-6">
                <h3 className="text-xl font-semibold mb-3 theme-text-primary">{useCase.title}</h3>
                <p className="theme-text-secondary">{useCase.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 theme-bg-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12 theme-text-primary">Pricing Plans</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {Object.entries(service.pricing).map(([key, plan]: [string, any]) => (
              <div key={key} className="theme-card theme-border rounded-xl p-8">
                <h3 className="text-xl font-semibold mb-4 theme-text-primary capitalize">{key}</h3>
                <div className="text-4xl font-bold mb-6 theme-text-primary">{plan.price}</div>
                <ul className="space-y-3">
                  {plan.features.map((feature: string, i: number) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-sm theme-text-secondary">{feature}</span>
                    </li>
                  ))}
                </ul>
                <button className={`w-full mt-8 py-3 rounded-lg ${service.color} text-white font-semibold hover:opacity-90 transition-opacity`}>
                  Get Started
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}