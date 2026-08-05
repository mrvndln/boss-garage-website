import Link from "next/link";

import { Mail, MapPin, Phone } from "lucide-react";
import { FaFacebookF } from "react-icons/fa6";

import Container from "@/components/ui/Container";

import { NAVIGATION } from "@/constants/navigation";
import { SITE } from "@/constants/site";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-black">
      <Container>
        <div className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}

          <div className="lg:col-span-1">
            <Link href="#home">
              <div>
                <h2 className="font-heading text-3xl">{SITE.shortName}</h2>

                <p className="text-sm uppercase tracking-[0.25em] text-orange-500">
                  {SITE.shortNameSubLabel}
                </p>
              </div>
            </Link>

            <p className="mt-5 max-w-sm leading-7 text-zinc-400">
              {SITE.description}
            </p>

            <Link
              href={SITE.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Boss Garage Facebook"
              className="mt-7 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-zinc-900 text-zinc-300 transition hover:border-orange-500 hover:bg-orange-500 hover:text-white"
            >
              <FaFacebookF className="h-5 w-5" />
            </Link>
          </div>

          {/* Navigation */}

          <div>
            <h3 className="font-heading text-xl">Quick Links</h3>

            <ul className="mt-6 space-y-3">
              {NAVIGATION.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-zinc-400 transition hover:text-orange-500"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}

          <div>
            <h3 className="font-heading text-xl">Contact Us</h3>

            <div className="mt-6 space-y-5">
              <div className="flex items-start gap-3">
                <Phone className="mt-1 h-5 w-5 shrink-0 text-orange-500" />

                <div className="space-y-1">
                  {SITE.contact.phones.map((phone) => (
                    <Link
                      key={phone}
                      href={`tel:${phone.replace(/\s+/g, "")}`}
                      className="block text-zinc-400 transition hover:text-white"
                    >
                      {phone}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="mt-1 h-5 w-5 shrink-0 text-orange-500" />

                <Link
                  href={`mailto:${SITE.contact.email}`}
                  className="break-all text-zinc-400 transition hover:text-white"
                >
                  {SITE.contact.email}
                </Link>
              </div>
            </div>
          </div>

          {/* Location */}

          <div>
            <h3 className="font-heading text-xl">Visit Our Shop</h3>

            <div className="mt-6 flex items-start gap-3">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-orange-500" />

              <div>
                <p className="leading-7 text-zinc-400">{SITE.address.full}</p>

                <Link
                  href={SITE.maps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-block text-sm font-semibold text-orange-500 transition hover:text-orange-400"
                >
                  Get Directions →
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}

        <div className="flex flex-col gap-4 border-t border-white/10 py-8 text-sm text-zinc-500 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {SITE.name}. All rights reserved.
          </p>

          <p>
            Designed & Developed by{" "}
            <span className="font-medium text-orange-500">Zentra Systems</span>
          </p>
        </div>
      </Container>
    </footer>
  );
}
