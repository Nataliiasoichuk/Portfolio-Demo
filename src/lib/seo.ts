// One share picture for the whole site (public/og-default.jpg, 1200×630).
// A page that sets its own `openGraph` must repeat it: Next.js replaces the whole
// `openGraph` object of the layout, not field by field.
export const defaultShareImage = {
  url: "/og-default.jpg",
  width: 1200,
  height: 630,
  alt: "Nataliia Soichuk — UX/UI Designer",
};
