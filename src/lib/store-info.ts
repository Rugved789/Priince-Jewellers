export const STORE = {
  name: "Priince Jewellers",
  unit: "A Unit Of SBSKK",
  whatsappNumber: "917709154907",
  whatsappDisplay: "+91 7709 154 907",
  phone: "+91 98765 43210",
  phoneHref: "tel:+919876543210",
  email: "hello@priincejewellers.example",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=Jewellery+Store+Varanasi",
  instagram: "https://www.instagram.com/",
  facebook: "https://www.facebook.com/",
  chatMessage: "Hi Priince Jewellers I Have Some Queries!",
};

export function whatsappLink(message: string, number: string = STORE.whatsappNumber) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function formatPrice(value: number) {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(value);
}
