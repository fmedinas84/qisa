import "./globals.css";
import { content } from "./content";

const { VERCEL_PROJECT_PRODUCTION_URL: productionHost, VERCEL_URL: deploymentHost } = process.env;
const publicHost = productionHost || deploymentHost;

export const metadata = {
  ...(publicHost && {
    metadataBase: new URL(`https://${publicHost}`),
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
    ...(publicHost && { url: "/", images: [{ url: "/qisa-maternidad.png", width: 1536, height: 1024, alt: content.hero.alt }] }),
  },
};

export default function RootLayout({ children }) {
  return <html lang="es-CL"><body>{children}</body></html>;
}
