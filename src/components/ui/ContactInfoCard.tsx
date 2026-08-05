import Link from "next/link";
import { Clock3, Mail, MapPin, Phone } from "lucide-react";
import { FaFacebookF } from "react-icons/fa6";

import { SITE } from "@/constants/site";

export default function ContactInfoCard() {
  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-3xl font-heading">Contact Information</h3>

        <p className="mt-4 text-zinc-400">
          We'd love to help you upgrade your vehicle. Reach out through any of
          the channels below.
        </p>
      </div>

      <div className="space-y-6">
        <div className="flex gap-4">
          <MapPin className="text-orange-500" />

          <div>
            <h4 className="font-semibold">Address</h4>

            <p className="text-zinc-400">{SITE.address.full}</p>
          </div>
        </div>

        <div className="flex gap-4">
          <Phone className="text-orange-500" />

          <div>
            <h4 className="font-semibold">Phone</h4>

            {SITE.contact.phones.map((phone) => (
              <p key={phone} className="text-zinc-400">
                {phone}
              </p>
            ))}
          </div>
        </div>

        <div className="flex gap-4">
          <Mail className="text-orange-500" />

          <div>
            <h4>Email</h4>

            <p className="text-zinc-400">{SITE.contact.email}</p>
          </div>
        </div>

        <div className="flex gap-4">
          <Clock3 className="text-orange-500" />

          <div>
            <h4>Business Hours</h4>

            <p className="text-zinc-400">Monday - Saturday</p>

            <p className="text-zinc-400">8:00 AM - 6:00 PM</p>
          </div>
        </div>
      </div>

      <div className="flex gap-4">
        <Link href={SITE.social.facebook} target="_blank">
          <FaFacebookF className="h-5 w-5" />
        </Link>

        <Link href={SITE.maps} target="_blank">
          <MapPin />
        </Link>
      </div>
    </div>
  );
}
