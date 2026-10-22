export const SITE = {
  name: "Suncrest Roadside Services",
  // TODO: replace with the real dispatch number (set NEXT_PUBLIC_DISPATCH_PHONE)
  phone: process.env.NEXT_PUBLIC_DISPATCH_PHONE ?? "(000) 000-0000",
  // TODO: owner to supply the real coverage area (cities/counties/ZIPs)
  serviceArea: process.env.NEXT_PUBLIC_SERVICE_AREA ?? "our local area",
};

export const telHref = (phone: string) => `tel:+1${phone.replace(/\D/g, "")}`;
