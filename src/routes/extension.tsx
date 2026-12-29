import { createFileRoute, Link } from "@tanstack/react-router";
import { BrandMark } from "@/components/BrandMark";
import { TopBarControls } from "@/components/TopBarControls";
import { Button } from "@/components/ui/button";
import { extensionDir, extensionWords } from "@/lib/extension";
import { useI18n } from "@/lib/i18n";
import { siteUrl } from "@/lib/site";

const TITLE = "To_olT for Chrome - right-click picture and PDF tools";
const DESCRIPTION =
  "Free Chrome extension. Right-click a picture or PDF to convert it, shrink it, copy its text, remove the background or make an ID photo. Your files never leave your computer.";
const URL = siteUrl("/extension");
const CODE = "https://github.com/SaddexRnx/toolt-extension";

export const Route = createFileRoute("/extension")({
  component: ExtensionPage,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: URL },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: URL }],
  }),
});

function ExtensionPage() {
  const { lang } = useI18n();
  const w = extensionWords(lang);

  return (
    <main dir={extensionDir(lang)} className="min-h-screen bg-background text-foreground">
      <header className="border-b border-foreground/10">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-5">
          <Link to="/" className="flex items-center gap-2">
            <BrandMark />
            <span className="text-sm font-semibold tracking-tight">To_olT</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link
              to="/"
              className="hidden text-sm text-muted-foreground hover:text-foreground sm:block"
            >
              {w.all}
            </Link>
            <TopBarControls />
          </div>
        </div>
      </header>

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-14 lg:grid-cols-[5fr_7fr] lg:py-20">
        <div>
          <h1 className="text-balance text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
            {w.title}
          </h1>
          <p className="mt-5 text-base text-muted-foreground md:text-lg">{w.desc}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button size="lg" asChild>
              <a href="/toolt-extension.zip" download="Toolt-extension.zip">
                {w.download}
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href={CODE} target="_blank" rel="noreferrer">
                {w.code}
              </a>
            </Button>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">{w.size}</p>
          <p className="mt-2 text-sm font-medium md:hidden">{w.phone}</p>
        </div>
        <img
          src="/extension-panel.webp"
          alt={w.altPanel}
          width={1308}
          height={845}
          className="w-full rounded-lg border border-foreground/15"
        />
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-6 pb-16 lg:grid-cols-[7fr_5fr]">
        <img
          src="/extension-menu.webp"
          alt={w.altMenu}
          width={760}
          height={640}
          loading="lazy"
          className="w-full rounded-lg border border-foreground/15"
        />
        <div className="grid content-center gap-8 sm:grid-cols-2 lg:grid-cols-1">
          {[[w.picturesH, w.pictures] as const, [w.pdfH, w.pdf] as const].map(([title, items]) => (
            <div key={title}>
              <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
              <ul className="mt-3 space-y-2 text-muted-foreground">
                {items.map((item) => (
                  <li key={item} className="flex items-baseline gap-3">
                    <span className="brand-dot-sm shrink-0" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-16">
        <img
          src="/extension-tools.webp"
          alt={w.altTools}
          width={1200}
          height={820}
          loading="lazy"
          className="w-full rounded-lg"
        />
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-6 pb-24 lg:grid-cols-[7fr_5fr]">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">{w.installH}</h2>
          <ol className="mt-4 list-decimal space-y-3 ps-5">
            {w.install.map((step) => (
              <li key={step} className="ps-1">
                {step}
              </li>
            ))}
          </ol>
          <p className="mt-5 text-sm text-muted-foreground">{w.note}</p>
        </div>
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">{w.privacyH}</h2>
          <p className="mt-4 text-muted-foreground">{w.privacy}</p>
        </div>
      </section>
    </main>
  );
}
