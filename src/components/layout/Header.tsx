"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, PhoneCall } from "lucide-react";

import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";

import MobileMenu from "./MobileMenu";

import { NAVIGATION } from "@/constants/navigation";
import { SITE } from "@/constants/site";
import Image from "next/image";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "border-b border-white/10 bg-black/80 backdrop-blur-xl"
            : "bg-transparent"
        }`}
      >
        <Container className="flex h-20 items-center justify-between">
          {/* Logo */}

          <Link href="/" className="flex shrink-0 items-center">
            <Image
              src="/logo/logo.png"
              alt={SITE.name}
              width={260}
              height={130}
              priority
              sizes="340px"
              className="h-28 pt-2 w-auto object-contain transition-all duration-300 lg:h-40"
            />
          </Link>

          {/* Desktop Navigation */}

          <nav className="hidden items-center gap-10 lg:flex">
            {NAVIGATION.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="relative text-sm font-medium text-zinc-300 transition hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* CTA */}

          <div className="hidden lg:flex">
            <Button asChild className="gap-2">
              <Link href="#contact">
                <PhoneCall className="h-4 w-4" />
                Book Installation
              </Link>
            </Button>
          </div>

          {/* Mobile */}

          <button
            onClick={() => setMenuOpen(true)}
            className="rounded-lg p-2 transition hover:bg-white/10 lg:hidden"
          >
            <Menu className="h-6 w-6" />
          </button>
        </Container>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
