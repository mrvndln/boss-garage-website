import Link from "next/link";

import { MapPin } from "lucide-react";

import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import Button from "@/components/ui/Button";

import { MAP } from "@/constants/map";

export default function MapSection() {
  return (
    <section
      id="location"
      className="py-32 bg-zinc-950"
    >
      <Container>
        <SectionTitle
          badge={MAP.badge}
          title={MAP.title}
          description={MAP.description}
          align="center"
        />

        <div className="mt-16 overflow-hidden rounded-3xl border border-white/10 shadow-2xl">
          <iframe
            src={MAP.embed}
            width="100%"
            height="550"
            loading="lazy"
            className="border-0"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        <div className="mt-10 flex justify-center">
          <Button
            asChild
            size="lg"
          >
            <Link
              href={MAP.directions}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MapPin className="mr-2 h-5 w-5" />

              Open in Google Maps
            </Link>
          </Button>
        </div>
      </Container>
    </section>
  );
}