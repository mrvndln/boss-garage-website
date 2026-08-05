import Image from "next/image";

import { Eye } from "lucide-react";

import type { GalleryItem as GalleryItemType } from "@/types/gallery";

interface GalleryItemProps {
  item: GalleryItemType;
}

export default function GalleryItem({ item }: Readonly<GalleryItemProps>) {
  return (
    <article className="group overflow-hidden rounded-3xl border border-white/10 bg-zinc-900">
      <div className="relative aspect-4/5 overflow-hidden">
        <Image
          src={item.image}
          alt={item.title}
          fill
          sizes="(max-width:768px) 100vw, (max-width:1280px) 50vw, 25vw"
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />

        <div className="absolute inset-0 bg-linear-to-t from-black via-black/20 to-transparent" />

        <div className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-black/50 opacity-0 backdrop-blur transition-all duration-300 group-hover:opacity-100">
          <Eye className="h-5 w-5 text-white" />
        </div>

        <div className="absolute inset-x-0 bottom-0 p-6">
          <span className="text-sm font-medium uppercase tracking-[0.2em] text-orange-500">
            {item.vehicle}
          </span>

          <h3 className="mt-2 font-heading text-3xl">{item.title}</h3>
        </div>
      </div>
    </article>
  );
}
