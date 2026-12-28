'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import AnnouncementBar from '@/components/AnnouncementBar';
import ChandanCursorAndSound from '@/components/ChandanCursorAndSound';

export default function StorefrontChrome({
  children,
  categories,
}: {
  children: React.ReactNode;
  categories: { name: string; slug: string }[];
}) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith('/admin');

  if (isAdmin) {
    return (
      <div className="min-h-screen bg-[#f7f2e8] text-[#16271b] flex flex-col">
        <main className="flex-1">{children}</main>
      </div>
    );
  }

  return (
    <>
      <AnnouncementBar />
      <Navbar categories={categories} />
      <CartDrawer />
      <ChandanCursorAndSound />
      <main className="flex-1">{children}</main>
      <Footer categories={categories} />
    </>
  );
}
