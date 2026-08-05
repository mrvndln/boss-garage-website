"use client";

import Link from "next/link";
import { X } from "lucide-react";

import { NAVIGATION } from "@/constants/navigation";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

export default function MobileMenu({
  open,
  onClose,
}: Readonly<MobileMenuProps>) {
  if (!open) return null;

  return (
    <>
      <div
        className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />

      <aside className="fixed right-0 top-0 z-50 flex h-screen w-80 flex-col bg-zinc-950 shadow-2xl">
        <div className="flex items-center justify-between border-b border-zinc-800 p-6">
          <span className="font-heading text-3xl text-white">Menu</span>

          <button onClick={onClose}>
            <X className="h-6 w-6" />
          </button>
        </div>

        <nav className="flex flex-1 flex-col p-6">
          {NAVIGATION.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className="border-b border-zinc-800 py-5 text-lg transition hover:text-orange-500"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>
    </>
  );
}
