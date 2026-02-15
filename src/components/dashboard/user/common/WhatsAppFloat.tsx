'use client'

import Image from 'next/image'
import Link from 'next/link'

export default function WhatsAppFloat() {
  const phoneNumber = '+918081662584' // 👉 your WhatsApp number (with country code)
  const message = encodeURIComponent(
    "Hi, I'm interested in your services. My name is: \nMy project details are:"
  )

  return (
    <Link
      href={`https://wa.me/${phoneNumber}?text=${message}`}
      target="_blank"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-green-500 px-4 py-3 text-white shadow-lg hover:bg-green-600 transition-all"
    >
      <Image
        src="/whatsapp.png"
        alt="WhatsApp"
        width={24}
        height={24}
      />
  
    </Link>
  )
}
