import Image from "next/image";
import FloatingAction from "./floating-action";
import TeamProfiles from "./team-profiles";
import { content } from "./content";
import { siteUrl } from "./site-url";
import { Action, Brand, Feature } from "./ui";

export default function Home() {
  const { hero, stats, benefits, process, company, faq, closing } = content;
  const organizationId = siteUrl ? new URL("/#organizacion", siteUrl).href : "#organizacion";
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId,
        name: "Qisa",
        ...(siteUrl && { url: siteUrl.href, logo: new URL("/qisa-logo.png", siteUrl).href }),
      },
      {
        "@type": "Service",
        name: "Salud mental materna y retorno del postnatal para empresas",
        description: content.description,
        provider: { "@id": organizationId },
        areaServed: { "@type": "Country", name: "Chile" },
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <a className="skip-link" href="#contenido">Ir al contenido</a>
      <header className="site-header" id="inicio">
        <div className="wrap header-inner">
          <Brand href="#inicio" />
          <nav aria-label="Navegación principal">
            {content.navigation.map(({ id, label }) => <a key={id} href={`#${id}`}>{label}</a>)}
          </nav>
          <Action placement="header" />
        </div>
      </header>
      <main id="contenido">
        <section className="hero wrap" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">{hero.label}</p>
            <h1 id="hero-title"><span>{hero.heading}</span> <em>{hero.emphasis}</em></h1>
            <p className="lede">{hero.description}</p>
            <div className="actions">
              <Action placement="hero" />
              <Action placement="hero" action="learn" secondary />
            </div>
          </div>
          <div className="hero-image">
            <Image src="/qisa-maternidad.png" alt={hero.alt} fill preload sizes="(max-width: 760px) 92vw, (max-width: 1280px) 47vw, 588px" />
          </div>
        </section>
        <section className="stats" aria-labelledby="stats-title">
          <div className="wrap stats-inner">
            <h2 id="stats-title">{stats.heading}</h2>
            <p className="stats-intro">{stats.intro}</p>
            <ul className="challenges">
              {stats.challenges.map(({ title, text }) => (
                <li key={title}><h3>{title}</h3><p>{text}</p></li>
              ))}
            </ul>
            <h3 className="stats-context">{stats.context}</h3>
            <ul className="figures">
              {stats.items.map(({ value, text }) => (
                <li key={value}><strong>{value}</strong><p>{text}</p></li>
              ))}
            </ul>
            <a className="stats-link" href="#como-funciona">{stats.link} <span aria-hidden="true">↓</span></a>
          </div>
        </section>
        <section className="wrap section" id="beneficios" aria-labelledby="benefits-title">
          <h2 id="benefits-title">{benefits.heading}</h2>
          <ul className="features">
            {benefits.items.map(item => <li key={item.title}><Feature item={item} /></li>)}
          </ul>
          <Action placement="benefits" />
        </section>
        <section className="process" id="como-funciona" aria-labelledby="process-title">
          <div className="process-image" aria-hidden="true">
            <Image src="/qisa-retorno-laboral.png" alt="" fill sizes="100vw" />
          </div>
          <div className="wrap section">
            <p className="eyebrow">{process.label}</p>
            <h2 id="process-title">{process.heading}</h2>
            <p className="lede process-example">{process.example}</p>
            <ol className="features steps">
              {process.items.map((item, index) => (
                <li key={item.title}><span className="step-number" aria-hidden="true">0{index + 1}</span><Feature item={item} /></li>
              ))}
            </ol>
          </div>
        </section>
        <section className="wrap section trust" id="para-tu-empresa" aria-labelledby="company-title">
          <div>
            <h2 id="company-title">{company.heading}</h2>
            <p className="lede">{company.description}</p>
          </div>
          <ul className="trust-items">
            {company.items.map(item => <li key={item.title}><Feature item={item} /></li>)}
          </ul>
          <div className="trust-team" id="nosotros">
            <p>{company.teamDescription}</p>
            <TeamProfiles team={company.team} />
          </div>
        </section>
        <section className="wrap section faq" aria-labelledby="faq-title">
          <h2 id="faq-title">Preguntas frecuentes para equipos de Personas</h2>
          <div className="faq-items">
            {faq.map(([question, answer]) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>
        <section className="closing" aria-labelledby="closing-title">
          <div className="wrap section">
            <h2 id="closing-title">{closing.heading}</h2>
            <p className="lede">{closing.description}</p>
            <div className="actions">
              <Action placement="closing" />
            </div>
          </div>
        </section>
      </main>
      <footer className="wrap footer-inner landing-footer">
        <Brand href="#inicio" />
        <small>© {new Date().getUTCFullYear()} {content.name}. {content.copyright}</small>
        <a href="/privacidad">{content.privacy.heading}</a>
      </footer>
      <FloatingAction><Action placement="floating" /></FloatingAction>
    </>
  );
}
