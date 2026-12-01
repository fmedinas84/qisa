import { content } from "../content";
import { Brand } from "../ui";

export const metadata = {
  title: `${content.privacy.heading} | ${content.name}`,
  alternates: { canonical: "/privacidad" },
  openGraph: { title: `${content.privacy.heading} | ${content.name}`, description: content.privacy.description },
};

export default function Privacy() {
  return (
    <>
      <header className="site-header"><div className="wrap header-inner"><Brand href="/" /><a href="/">Volver al inicio</a></div></header>
      <main className="wrap section privacy">
        <h1>{content.privacy.heading}</h1>
        <p className="lede">{content.privacy.description}</p>
        <p>{content.privacy.external}</p>
      </main>
    </>
  );
}
