import { Quote, Star } from "lucide-react";

import type { Testimonial } from "@/constants/testimonials";

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export default function TestimonialCard({
  testimonial,
}: Readonly<TestimonialCardProps>) {
  return (
    <article className="flex h-full flex-col rounded-3xl border border-white/10 bg-zinc-900 p-8">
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
        <h4 className="font-semibold">{testimonial.name}</h4>

        <p className="text-sm text-zinc-400">{testimonial.vehicle}</p>
      </div>
    </article>
  );
}
