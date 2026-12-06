export const siteConfig = {
  name: "Vardyn Labs",
  tagline: "Engineered for What's Next.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://127.0.0.1:3000",
  // Populate only after the business owner verifies these values.
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || "",
  address: "",
  social: [] as { label: string; url: string }[],
};
