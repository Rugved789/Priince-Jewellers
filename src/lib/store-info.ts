export const STORE = {
  name: "Priince Jewellers",
  unit: "A Unit Of SBSKK",
  whatsappNumber: "919651804444",
  whatsappDisplay: "+91 96518 04444",
  phone: "+91 96518 04444",
  phoneHref: "tel:+919651804444",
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
