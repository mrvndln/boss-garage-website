import { SITE } from "./site";

export const FLOATING_ACTIONS = [
  {
    id: "call",
    label: "Call",
    href: `tel:${SITE.contact.phones[0].replace(/\s/g, "")}`,
    color: "bg-orange-500 hover:bg-orange-600",
  },
  {
    id: "facebook",
    label: "Facebook",
    href: SITE.social.facebook,
    color: "bg-blue-600 hover:bg-blue-700",
  },
  {
    id: "maps",
    label: "Directions",
    href: SITE.maps,
    color: "bg-green-600 hover:bg-green-700",
  },
] as const;
