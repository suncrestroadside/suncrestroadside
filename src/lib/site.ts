export const SITE = {
  name: "Suncrest Roadside Services",
  // TODO: replace with the real dispatch number (set NEXT_PUBLIC_DISPATCH_PHONE)
  phone: process.env.NEXT_PUBLIC_DISPATCH_PHONE ?? "(000) 000-0000",
};

export const telHref = (phone: string) => `tel:+1${phone.replace(/\D/g, "")}`;
