export const SITE = {
  name: "Suncrest Roadside Services",
  // TODO: replace with the real dispatch number (set NEXT_PUBLIC_DISPATCH_PHONE)
  phone: process.env.NEXT_PUBLIC_DISPATCH_PHONE ?? "(000) 000-0000",
  serviceArea: process.env.NEXT_PUBLIC_SERVICE_AREA ?? "Lynchburg, Forest and Roanoke, VA",
};

export const telHref = (phone: string) => {
  const d = phone.replace(/\D/g, "");
  return `tel:+${d.length === 10 ? "1" : ""}${d}`;
};
