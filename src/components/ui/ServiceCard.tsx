import Image from "next/image";
import Link from "next/link";

import { ArrowRight, Check } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface ServiceCardProps {
  title: string;
  description: string;
  image: string;
  icon: LucideIcon;
  features?: readonly string[];
}

export default function ServiceCard({
  title,
  description,
  image,
  icon: Icon,
  features = [],
}: Readonly<ServiceCardProps>) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-zinc-900 transition-all duration-500 hover:-translate-y-2 hover:border-orange-500/40 hover:shadow-2xl hover:shadow-orange-500/10">
      {/* Image */}

      <div className="relative h-64 overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          sizes="(max-width:768px) 100vw, (max-width:1280px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />

        <div className="absolute inset-0 bg-linear-to-t from-black via-black/30 to-transparent" />

        <div className="absolute left-6 top-6 rounded-2xl bg-orange-500 p-3 shadow-xl transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
          <Icon className="h-6 w-6 text-white" />
        </div>
      </div>

      {/* Content */}

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-heading text-3xl">{title}</h3>

        <p className="mt-4 line-clamp-3 leading-7 text-zinc-400">
          {description}
        </p>

        {features.length > 0 && (
          <ul className="mt-6 space-y-2">
            {features.slice(0, 3).map((feature) => (
              <li
                key={feature}
                className="flex items-center gap-2 text-sm text-zinc-300"
              >
                <Check className="h-4 w-4 shrink-0 text-orange-500" />

                <span>{feature}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto pt-8">
          <Link
            href="#contact"
            className="inline-flex items-center gap-2 font-medium text-orange-500 transition-all duration-300 hover:gap-3 hover:text-orange-400"
          >
            Book Installation
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </article>
  );
}
