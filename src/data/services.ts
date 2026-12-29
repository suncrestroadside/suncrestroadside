export type Service = {
  slug: string;
  name: string;
  description: string;
  image: string;
  imageAlt: string;
  // Fixed price in USD, or null when it depends on the job (see priceNote).
  price: number | null;
  // Shown instead of a price when it varies.
  priceNote?: string;
  brand?: { name: string; logo: string };
};

// Images are placeholders until the owner supplies real employee photos.
export const SERVICES: Service[] = [
  {
    slug: "tire-change",
    name: "Tire change",
    description:
      "Flat tire? We'll put your spare on so you can get going again. Please have a usable spare in the car.",
    image: "/placeholder-service.svg",
    imageAlt: "Technician changing a tire (photo coming soon)",
    price: 75,
  },
  {
    slug: "tire-plug",
    name: "Tire plug service",
    description:
      "Nail or screw in your tire? We can plug many punctures, so you keep your own tire and get back on the road.",
    image: "/placeholder-service.svg",
    imageAlt: "Technician plugging a tire (photo coming soon)",
    price: 89,
  },
  {
    slug: "battery-installation",
    name: "Battery installation",
    description:
      "Dead battery that won't hold a charge? We install a new Deka battery.",
    image: "/placeholder-service.svg",
    imageAlt: "Technician installing a battery (photo coming soon)",
    price: null,
    priceNote: "Price depends on the battery. We'll tell you the exact price on the phone before you pay.",
    brand: { name: "Deka", logo: "/placeholder-deka.svg" },
  },
  {
    slug: "fuel-delivery",
    name: "Fuel delivery",
    description:
      "Out of gas? We'll bring fuel to you, so you don't have to walk to a station.",
    image: "/placeholder-service.svg",
    imageAlt: "Technician delivering fuel (photo coming soon)",
    price: 75,
  },
  {
    slug: "lockout",
    name: "Lockout",
    description:
      "Keys locked in the car? We'll get you back in with care for your vehicle.",
    image: "/placeholder-service.svg",
    imageAlt: "Technician performing a lockout service (photo coming soon)",
    price: 75,
  },
  {
    slug: "jumpstart",
    name: "Jumpstart",
    description:
      "Battery died? We'll jump-start your car right where you are.",
    image: "/placeholder-service.svg",
    imageAlt: "Technician jumpstarting a vehicle (photo coming soon)",
    price: 75,
  },
];
