export const company = {
  name: "Mister Mellow",
  legalName: "Mister Mellow ApS",
  cvr: "46798163",
  vat: "DK46798163",
  /** As registered in CVR */
  address: ["Tullinsgade 10, 3. th.", "1618 København V", "Danmark"],
  /** Customer service email, used everywhere on the site */
  serviceEmail: "M@mistermellow.dk",
  phone: "+45 71 85 83 60",
  phoneHref: "tel:+4571858360",
  instagram: "@mistermellow.dk",
  instagramUrl: "https://instagram.com/mistermellow.dk",
  carriers: ["DAO", "PostNord", "GLS", "Bring"],
  /** Countries we ship to (ISO codes). Order doesn't matter, the pages put Denmark first and sort the rest by name. */
  shippingCountries: ["DK", "BE", "DE", "FR", "NL", "ES", "PT"],
  /** Business days from order to delivery */
  deliveryDays: "1–2",
  withdrawalDays: 14,
};
