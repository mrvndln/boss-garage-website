"use client";

import Link from "next/link";

import { Phone, MapPinned } from "lucide-react";

import { FaFacebookMessenger } from "react-icons/fa6";

import { FLOATING_ACTIONS } from "@/constants/floating-actions";

export default function FloatingActions() {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-4">
      {/* Call */}

      <Link
        href={FLOATING_ACTIONS[0].href}
        className={`${FLOATING_ACTIONS[0].color} flex h-14 w-14 items-center justify-center rounded-full shadow-xl transition hover:scale-110`}
      >
        <Phone className="h-6 w-6 text-white" />
      </Link>

      {/* Messenger */}

      <Link
        href={FLOATING_ACTIONS[1].href}
        target="_blank"
        className={`${FLOATING_ACTIONS[1].color} flex h-14 w-14 items-center justify-center rounded-full shadow-xl transition hover:scale-110`}
      >
        <FaFacebookMessenger className="h-6 w-6 text-white" />
      </Link>

      {/* Maps */}

      <Link
        href={FLOATING_ACTIONS[2].href}
        target="_blank"
        className={`${FLOATING_ACTIONS[2].color} flex h-14 w-14 items-center justify-center rounded-full shadow-xl transition hover:scale-110`}
      >
        <MapPinned className="h-6 w-6 text-white" />
      </Link>
    </div>
  );
}
