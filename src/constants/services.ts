import {
  CarFront,
  Camera,
  Radio,
  Speaker,
  Lightbulb,
  Sparkles,
} from "lucide-react";

export const SERVICES = [
  {
    id: 1,

    title: "Android Head Units",

    description:
      "Upgrade your driving experience with premium Android head units featuring Apple CarPlay, Android Auto, GPS navigation, Bluetooth connectivity, and multimedia entertainment.",

    icon: Radio,

    image: "/images/services/head-unit.webp",

    features: ["Apple CarPlay", "Android Auto", "GPS Navigation"],
  },

  {
    id: 2,

    title: "Premium Coating Services",

    description:
      "Protect your vehicle with advanced coating technologies that provide exceptional gloss, hydrophobic protection, and long-lasting paint preservation.",

    icon: Sparkles,

    image: "/images/services/coating.webp",

    features: ["Ceramic Coating", "Diamond Coating", "Graphene Coating"],
  },

  {
    id: 3,

    title: "Safety & Security",

    description:
      "Enhance your safety and driving confidence with reverse cameras, dash cameras, parking sensors, and other smart safety accessories.",

    icon: Camera,

    image: "/images/services/reverse-camera.webp",

    features: ["Reverse Camera", "Dash Camera", "Parking Sensors"],
  },

  {
    id: 4,

    title: "Lighting Upgrades",

    description:
      "Upgrade your vehicle's appearance and visibility with premium LED lighting solutions for both interior and exterior applications.",

    icon: Lightbulb,

    image: "/images/services/lighting.webp",

    features: ["LED Headlights", "Fog Lamps", "Interior Lighting"],
  },

  {
    id: 5,

    title: "Automotive Accessories",

    description:
      "Complete your vehicle with high-quality automotive accessories professionally installed for style, comfort, and convenience.",

    icon: CarFront,

    image: "/images/services/accessories.webp",

    features: [
      "Interior Accessories",
      "Exterior Accessories",
      "Custom Installations",
    ],
  },
  {
    id: 6,

    title: "Premium Audio Systems",

    description:
      "Experience crystal-clear sound with professionally installed speakers, amplifiers, subwoofers, and complete car audio upgrades.",

    icon: Speaker,

    image: "/images/services/audio.webp",

    features: ["Speakers", "Amplifiers", "Subwoofers"],
  },
] as const;
