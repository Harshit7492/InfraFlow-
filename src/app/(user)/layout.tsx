'use client';

import React from 'react';
import { JsonLd } from '@/utils/seo';
import Header from '@/components/dashboard/user/main/Header';
import Footer from '@/components/dashboard/user/main/Footer';
import SmoothScroll from '@/components/dashboard/user/common/SmoothScroll';

export default function UserLayout({
  children,
  modal
}: {
  children: React.ReactNode,
  modal: React.ReactNode
}) {
  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-slate-950">
      
      <main className="flex-grow pt-20">
        {children}
        {modal}
      </main>
    </div>
  );
}