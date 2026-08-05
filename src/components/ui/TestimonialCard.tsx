import { Quote, Star } from "lucide-react";

import type { Testimonial } from "@/constants/testimonials";

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export default function TestimonialCard({
  testimonial,
}: Readonly<TestimonialCardProps>) {
  return (
    <article className="group flex h-full flex-col rounded-3xl border border-white/10 bg-zinc-900 p-8 transition-all duration-300 hover:-translate-y-2 hover:border-orange-500/40 hover:shadow-2xl hover:shadow-orange-500/10">
      <Quote className="h-10 w-10 text-orange-500" />

      <div className="mt-6 flex gap-1">
        {Array.from({ length: testimonial.rating }).map((_, index) => (
          <Star
            key={index}
            className="h-5 w-5 fill-orange-500 text-orange-500"
          />
        ))}
      </div>

      <p className="mt-6 flex-1 leading-8 text-zinc-300">
        "{testimonial.review}"
      </p>

      <div className="mt-8 border-t border-white/10 pt-6">
        <h4 className="text-lg font-semibold">{testimonial.name}</h4>

        <p className="mt-1 text-sm text-zinc-400">{testimonial.vehicle}</p>

        <span className="mt-4 inline-flex rounded-full border border-orange-500/30 bg-orange-500/10 px-3 py-1 text-xs font-medium uppercase tracking-wide text-orange-400">
          {testimonial.service}
        </span>
      </div>
    </article>
  );
}
