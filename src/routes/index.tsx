import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ArrowDown,
  Mouse,
  Play,
  Pause,
  Banknote,
  Send,
  ReceiptText,
  ShieldCheck,
  Sparkles,
  Circle,
  Plus,
} from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { business, faq, features, fees, footer, links, steps } from "@/lib/content";
import { AppleLogo, ExplorerLogo, PlayLogo } from "@/components/store-icons";
import { Loader, useMotion } from "@/components/motion";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Wave — Votre allié mobile money" },
      {
        name: "description",
        content:
          "Dépôts et retraits gratuits, transferts à 1 %, paiement de factures gratuit : découvrez Wave.",
      },
      { property: "og:title", content: "Wave — Votre allié mobile money" },
      { property: "og:description", content: "Envoyez, payez et retirez, tout simplement." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

function Logo() {
  return (
    <img className="brand-logo" src="/images/wave-logo.png" alt="Wave" width={230} height={101} />
  );
}

function External({
  href,
  className,
  label,
  children,
}: {
  href: string;
  className?: string;
  label?: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      className={className}
      aria-label={label}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
    </a>
  );
}

function Home() {
  useMotion();
  const [active, setActive] = useState<string | null>(null);
  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const feature = features.find((item) => item.id === active);
  function scrollTo(id: string) {
    setActive(null);
    // Wait for the dialog to close and release the page scroll lock.
    setTimeout(
      () => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" }),
      250,
    );
  }
  return (
    <main className="site-shell">
      <Loader />
      <div className="scroll-progress" aria-hidden="true" />
      <section className="opening" aria-label="Bienvenue chez Wave">
        <img
          className="sky-photo"
          src="/images/sky.webp"
          alt="Un homme tenant un téléphone et une branche de mimosa sous un ciel bleu"
          fetchPriority="high"
        />
        <div className="photo-side">
          <nav className="photo-nav" aria-label="Accès rapides">
            <div className="account-buttons">
              <button onClick={() => setActive("download")}>Télécharger</button>
              <External href={links.business}>Entreprises</External>
            </div>
            <div className="social-buttons">
              <External href={links.playStore} label="Wave sur Google Play">
                <PlayLogo />
              </External>
              <External href={links.appStore} label="Wave sur l’App Store">
                <AppleLogo />
              </External>
              <External href={links.english} label="English version">
                <ExplorerLogo />
              </External>
            </div>
          </nav>
          <div className="conversation">
            <div className="message first-message">
              <p>
                Salut ! 👋 Je viens de t’envoyer
                <br className="desktop-break" /> de l’argent avec Wave 🙌
              </p>
              <span className="message-time">9:37</span>
              <span className="reactions">❤️ 🙌 💙</span>
            </div>
            <div className={`voice-message ${playing ? "is-playing" : ""}`}>
              <button
                aria-label={playing ? "Masquer le message" : "Lire le message"}
                onClick={() => setPlaying(!playing)}
              >
                {playing ? <Pause fill="currentColor" /> : <Play fill="currentColor" />}
              </button>
              <div className="waveform" aria-hidden="true">
                {Array.from({ length: 39 }, (_, i) => (
                  <i
                    key={i}
                    style={{
                      height: `${5 + ((i * 17 + 9) % 29)}px`,
                      animationDelay: `${i * 0.045}s`,
                    }}
                  />
                ))}
              </div>
              <span className="voice-duration">{playing ? "Lecture" : "Lire"}</span>
              <img src="/images/sky.webp" alt="" />
            </div>
            {playing && (
              <div className="story-transcript" role="status">
                « Dépôt gratuit, et seulement 1 % pour t’envoyer l’argent. »
              </div>
            )}
            <div className="message thanks-message">
              <p>Bien reçu, merci ! 🙌</p>
              <span className="message-time">9:42</span>
            </div>
            <div className="shared-photo">
              <img src="/images/community.webp" alt="" />
              <span className="reactions">❤️ 🙌 🔥</span>
            </div>
          </div>
        </div>
        <div className="intro-panel">
          <header className="brand-nav">
            <div className="brand">
              <Logo />
            </div>
            <button className="menu-button" onClick={() => setActive("menu")}>
              <svg className="menu-flag" viewBox="0 0 30 20" aria-hidden="true">
                <path fill="#00853f" d="M0 0h10v20H0z" />
                <path fill="#fdef42" d="M10 0h10v20H10z" />
                <path fill="#e31b23" d="M20 0h10v20H20z" />
                <polygon
                  fill="#00853f"
                  points="15.00,6.40 15.82,8.87 18.42,8.89 16.33,10.43 17.12,12.91 15.00,11.40 12.88,12.91 13.67,10.43 11.58,8.89 14.18,8.87"
                />
              </svg>
              <span>Menu</span>
            </button>
          </header>
          <div className="intro-content">
            <h1>
              <span className="headline-row">
                <span>Envoyez.</span>
                <span>Payez.</span>
                <button aria-label="Découvrir Wave" onClick={() => scrollTo("services")}>
                  <ArrowRight />
                </button>
              </span>
              <span className="headline-row">
                <span>Tout</span>
                <span>simplement.</span>
              </span>
            </h1>
            <div className="intro-description">
              <p>
                <Circle size={15} fill="currentColor" /> Wave, votre allié mobile money{" "}
                <ArrowRight size={18} />
              </p>
              <p>
                <ArrowDown size={17} /> Dépôts et retraits gratuits
              </p>
              <p>
                &amp; transferts à 1 % <ArrowUpRight size={18} />
              </p>
            </div>
            <div className="intro-actions">
              <button className="pill-button join-button" onClick={() => setActive("download")}>
                Télécharger l’appli <span className="accent-dot" />
              </button>
              <button className="text-button" onClick={() => scrollTo("about")}>
                En savoir plus <ArrowRight size={20} />
              </button>
            </div>
          </div>
          <div className="collaboration">
            <div className="collaboration-icons">
              <span>
                <Banknote />
              </span>
              <span>
                <Send />
              </span>
              <span>
                <ReceiptText />
              </span>
            </div>
            <p>L’argent, sans complications //</p>
          </div>
        </div>
        <button
          className="scroll-button"
          aria-label="Voir les services"
          onClick={() => scrollTo("services")}
        >
          <Mouse size={18} />
        </button>
      </section>

      <section className="projects-section" id="services">
        <svg className="card-blobs" aria-hidden="true">
          <defs>
            <clipPath id="blob-money" clipPathUnits="objectBoundingBox">
              <path d="M.49 0H1V.57C.89 .66 .72 .65 .55 .59C.38 .54 .28 .49 .31 .38C.35 .24 .56 .2 .49 0Z M0 .65C.2 .59 .45 .61 .56 .67C.66 .74 .42 .81 .41 1H0Z" />
            </clipPath>
            <clipPath id="blob-transfer" clipPathUnits="objectBoundingBox">
              <path d="M0 0H.46C.5 .2 .76 .29 .73 .45C.69 .59 .42 .62 .19 .63C.07 .64 0 .61 0 .57Z M.5 .66C.66 .61 .85 .67 1 .64V1H.34C.36 .87 .27 .73 .5 .66Z" />
            </clipPath>
            <clipPath id="blob-bills" clipPathUnits="objectBoundingBox">
              <path d="M.37 0H1V.3C.8 .39 .42 .38 .35 .27C.3 .17 .4 .1 .37 0Z M0 .38C.2 .35 .35 .37 .48 .45C.63 .53 .9 .44 .94 .61C.98 .8 .72 .84 .77 1H0Z" />
            </clipPath>
          </defs>
        </svg>
        <div className="section-heading">
          <h2>
            Wave aide les <span className="outline-word">particuliers</span> &amp;
            <br />
            <span className="blue-word">entreprises</span> à gérer leur{" "}
            <span className="outline-word">argent</span>
          </h2>
          <button className="pill-button" onClick={() => scrollTo("fees")}>
            Voir les tarifs <span className="accent-dot" />
          </button>
        </div>
        <div className="feature-grid">
          {features.map((item) => (
            <article key={item.id} className={`feature-card ${item.id}`}>
              <img src={item.image} alt={item.alt} loading="lazy" />
              <div className="card-tint" />
              <span className="card-tag">{item.tag}</span>
              <button
                className="round-button card-arrow"
                aria-label={`En savoir plus : ${item.title.join(" ")}`}
                onClick={() => setActive(item.id)}
              >
                <ArrowUpRight />
              </button>
              <div className="card-content">
                <h3>
                  {item.number}/ {item.title[0]}
                  <br />
                  {item.title[1]}
                </h3>
                <button className="pill-button explore-button" onClick={() => setActive(item.id)}>
                  Découvrir <span className="accent-dot" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="page-section" id="fees">
        <h2>
          Des tarifs <span className="outline-word">clairs</span>
        </h2>
        <dl className="fee-grid">
          {fees.map((fee) => (
            <div key={fee.label}>
              <dt>{fee.label}</dt>
              <dd>{fee.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="page-section tinted" id="how">
        <h2>
          Comment <span className="blue-word">ça marche</span>
        </h2>
        <ol className="card-grid three">
          {steps.map((step, i) => (
            <li key={step.title}>
              <span className="step-number">{i + 1}</span>
              <h4>{step.title}</h4>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="page-section" id="business">
        <div className="section-heading">
          <h2>
            Wave pour les <span className="outline-word">entreprises</span>
          </h2>
          <External className="pill-button" href={links.business}>
            Wave Business <span className="accent-dot" />
          </External>
        </div>
        <ul className="card-grid two">
          {business.map((item) => (
            <li key={item.title}>
              <h4>{item.title}</h4>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="page-section about-section" id="about">
        <img src="/images/impact.webp" alt="" loading="lazy" />
        <div>
          <h2>
            Une Afrique <span className="blue-word">sans cash</span>
          </h2>
          <p>
            Plus de la moitié de la population africaine n’a pas de compte bancaire. Wave veut faire
            de l’Afrique le premier continent sans cash, avec un service financier sans frais de
            tenue de compte, accessible à tous.
          </p>
          <p className="security-note">
            <ShieldCheck size={20} /> Une sécurité conçue selon les standards internationaux.
          </p>
          <External className="pill-button" href={links.about}>
            Notre mission <span className="accent-dot" />
          </External>
        </div>
      </section>

      <section className="page-section" id="faq">
        <h2>
          Questions <span className="outline-word">fréquentes</span>
        </h2>
        <div className="faq-list">
          {faq.map((item) => (
            <details key={item.q}>
              <summary>
                {item.q}
                <Plus size={18} />
              </summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="page-section cta-grid" aria-label="Télécharger Wave et carrières">
        <div className="cta-card">
          <h2>Essayez Wave</h2>
          <p>L’application est disponible sur Android et iPhone.</p>
          <div className="store-buttons">
            <External className="pill-button" href={links.playStore}>
              <PlayLogo size={16} /> Google Play
            </External>
            <External className="pill-button" href={links.appStore}>
              <AppleLogo size={16} /> App Store
            </External>
          </div>
        </div>
        <div className="cta-card dark-card">
          <h2>Rejoignez Wave</h2>
          <p>Envie de construire avec nous ? Découvrez les postes ouverts.</p>
          <External className="pill-button" href={links.careers}>
            Voir les offres <ArrowUpRight size={16} />
          </External>
        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-brand">
          <Logo />
          <p>Votre allié mobile money.</p>
        </div>
        {footer.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <h4>{column.title}</h4>
            <ul>
              {column.items.map(([label, href]) => (
                <li key={label}>
                  <External href={href}>{label}</External>
                </li>
              ))}
            </ul>
          </nav>
        ))}
        <p className="footer-bottom">© {new Date().getFullYear()} Wave</p>
      </footer>

      <Dialog
        open={active !== null}
        onOpenChange={(open) => {
          if (!open) setActive(null);
        }}
      >
        <DialogContent className="wave-dialog">
          <DialogTitle>
            {feature ? feature.title.join(" ") : active === "menu" ? "Menu" : "Téléchargez Wave"}
          </DialogTitle>
          <DialogDescription>
            {feature
              ? feature.description
              : active === "menu"
                ? "Explorez Wave."
                : "Choisissez votre boutique d’applications."}
          </DialogDescription>
          {active === "menu" ? (
            <nav className="dialog-menu" aria-label="Sections">
              {[
                ["services", "Services"],
                ["fees", "Tarifs"],
                ["how", "Comment ça marche"],
                ["business", "Entreprises"],
                ["about", "À propos"],
                ["faq", "Questions fréquentes"],
              ].map(([id, label]) => (
                <button key={id} onClick={() => scrollTo(id!)}>
                  {label}
                  <ArrowUpRight />
                </button>
              ))}
            </nav>
          ) : feature ? (
            <>
              <img className="detail-image" src={feature.image} alt={feature.alt} />
              <p className="dialog-body">{feature.body}</p>
              <ul className="detail-points">
                {feature.points.map((point) => (
                  <li key={point}>
                    <Sparkles size={16} />
                    {point}
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <div className="join-options">
              <External href={links.playStore}>
                Google Play <PlayLogo size={19} />
              </External>
              <External href={links.appStore}>
                App Store <AppleLogo size={19} />
              </External>
            </div>
          )}
        </DialogContent>
      </Dialog>
      {ready && (
        <span className="sr-only" data-testid="page-ready">
          Wave est prêt
        </span>
      )}
    </main>
  );
}
