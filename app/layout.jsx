import "./globals.css";
import { content } from "./content";

import { siteUrl } from "./site-url";

export const metadata = {
  ...(siteUrl && {
    metadataBase: siteUrl,
    alternates: { canonical: "/" },
  }),
  robots: { index: false },
  title: content.title,
  description: content.description,
  openGraph: {
    type: "website",
    locale: "es_CL",
    siteName: content.name,
    title: content.title,
    description: content.description,
    ...(siteUrl && { url: "/", images: [{ url: "/qisa-maternidad.png", width: 1536, height: 1024, alt: content.hero.alt }] }),
  },
};

export default function RootLayout({ children }) {
  return <html lang="es-CL"><body>{children}</body></html>;
}
