export type Service = {
  slug: string;
  name: string;
  description: string;
  image: string;
  imageAlt: string;
  // Fixed price in USD. null until the owner supplies the price list (T13).
  price: number | null;
  brand?: { name: string; logo: string };
};

// Images are placeholders until the owner supplies real employee photos.
export const SERVICES: Service[] = [
  {
    slug: "tire-change",
    name: "Tire change",
    description:
      "Flat tire? We'll swap it for your spare so you can get back on the road safely.",
    image: "/placeholder-service.svg",
    imageAlt: "Technician changing a tire (photo coming soon)",
    price: null,
  },
  {
    slug: "battery-installation",
    name: "Battery installation",
    description:
      "Dead battery that won't hold a charge? We install a new Deka battery on the spot.",
    image: "/placeholder-service.svg",
    imageAlt: "Technician installing a battery (photo coming soon)",
    price: null,
    brand: { name: "Deka", logo: "/placeholder-deka.svg" },
  },
  {
    slug: "fuel-delivery",
    name: "Fuel delivery",
    description:
      "Out of gas? We bring fuel to you at the roadside, so you don't have to walk.",
    image: "/placeholder-service.svg",
    imageAlt: "Technician delivering fuel (photo coming soon)",
    price: null,
  },
  {
    slug: "lockout",
    name: "Lockout",
    description:
      "Locked your keys in the car? We get you back in without damaging your vehicle.",
    image: "/placeholder-service.svg",
    imageAlt: "Technician performing a lockout service (photo coming soon)",
    price: null,
  },
  {
    slug: "jumpstart",
    name: "Jumpstart",
    description:
      "Battery died? We'll jumpstart your vehicle and get the engine running again.",
    image: "/placeholder-service.svg",
    imageAlt: "Technician jumpstarting a vehicle (photo coming soon)",
    price: null,
  },
];
