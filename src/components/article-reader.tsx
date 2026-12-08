import { ArrowLeft, ArrowUpRight, Clock, Gauge, X } from "lucide-react";

import type { Article } from "@/data/editorial";
import { articles } from "@/data/editorial";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";

export function ArticleReader({
  article,
  onClose,
  onArticle,
}: {
  article: Article | null;
  onClose: () => void;
  onArticle: (article: Article) => void;
}) {
  if (!article) return null;

  const related = articles.filter((item) => item.id !== article.id && item.category === article.category).slice(0, 2);
  const fallbackRelated = related.length
    ? related
    : articles.filter((item) => item.id !== article.id).slice(0, 2);

  return (
    <Dialog open={Boolean(article)} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="dialog-scroll inset-0 left-0 top-0 block h-dvh w-full max-w-none translate-x-0 translate-y-0 overflow-y-auto rounded-none border-0 bg-background p-0 text-foreground shadow-none sm:rounded-none [&>button]:hidden">
        <DialogTitle className="sr-only">{article.shortTitle}</DialogTitle>
        <DialogDescription className="sr-only">{article.dek}</DialogDescription>

        <div className="fixed inset-x-0 top-0 z-20 border-b border-foreground/15 glass-panel">
          <div className="container-editorial flex h-16 items-center justify-between">
            <button type="button" onClick={onClose} className="button-outline min-h-9 px-3 py-2">
              <ArrowLeft className="h-4 w-4" /> Voltar à capa
            </button>
            <span className="hidden font-display text-xl font-black tracking-tighter sm:block">
              REDLINE<span className="text-racing">.</span>
            </span>
            <button
              type="button"
              onClick={onClose}
              className="flex h-9 w-9 items-center justify-center border border-border hover:border-racing hover:text-racing"
              aria-label="Fechar matéria"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <article>
          <header className="relative flex min-h-[78vh] items-end overflow-hidden border-b border-border">
            <img
              src={article.image}
              alt={article.imageAlt}
              className="absolute inset-0 h-full w-full object-cover image-editorial animate-hero-enter"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-background/10" />
            <div className="absolute inset-0 bg-gradient-to-r from-background/55 to-transparent" />
            <div className="container-editorial relative z-10 pb-14 pt-32 sm:pb-20">
              <div className="max-w-5xl animate-copy-enter">
                <p className="label-tech text-racing">{article.category} <span className="mx-2 text-muted-foreground">/</span> {article.date}</p>
                <h1 className="text-editorial mt-5 text-4xl sm:text-6xl lg:text-[5.6rem]">{article.shortTitle}</h1>
                <p className="mt-6 max-w-3xl text-base leading-relaxed text-foreground/75 sm:text-xl">{article.dek}</p>
                <div className="mt-7 flex flex-wrap items-center gap-5 font-mono text-[0.65rem] uppercase tracking-wider text-muted-foreground">
                  <span>Por Redação REDLINE</span>
                  <span className="flex items-center gap-2"><Clock className="h-3.5 w-3.5" /> Leitura de {article.readTime}</span>
                  <span>Foto: {article.credit}</span>
                </div>
              </div>
            </div>
          </header>

          <div className="container-editorial grid gap-12 py-14 sm:py-20 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7 lg:col-start-2">
              {article.body.map((paragraph, index) => (
                <div key={paragraph}>
                  <p className={`text-[1.05rem] leading-[1.9] text-foreground/80 sm:text-lg ${index > 0 ? "mt-7" : "first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-7xl first-letter:font-black first-letter:leading-[0.8] first-letter:text-racing"}`}>
                    {paragraph}
                  </p>
                  {index === 0 && (
                    <aside className="my-10 border-l-2 border-racing bg-card px-6 py-8 sm:px-8">
                      <Gauge className="mb-5 h-5 w-5 text-amber" />
                      <blockquote className="font-display text-2xl font-bold leading-tight tracking-tight text-foreground sm:text-3xl">
                        “{article.quote}”
                      </blockquote>
                    </aside>
                  )}
                </div>
              ))}

              <div className="mt-12 grid grid-cols-2 gap-px border border-border bg-border">
                {article.gallery.slice(1).map((photo) => (
                  <figure key={photo.src} className="group relative aspect-[4/3] overflow-hidden bg-card">
                    <img src={photo.src} alt={photo.alt} loading="lazy" className="h-full w-full object-cover image-editorial group-hover:scale-105" />
                    <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background to-transparent p-4 pt-10 font-mono text-[0.58rem] uppercase tracking-wider text-foreground/70">
                      {photo.title}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>

            <aside className="lg:col-span-3">
              <div className="border-t-2 border-racing bg-card p-6 lg:sticky lg:top-24">
                <p className="label-tech text-racing">Ficha técnica rápida</p>
                <h2 className="mt-3 font-display text-2xl font-bold uppercase tracking-tight">Sob a pele</h2>
                <dl className="mt-6">
                  {article.specs.map((spec) => (
                    <div key={spec.label} className="border-t border-border py-4 first:border-t-0 first:pt-0">
                      <dt className="font-mono text-[0.62rem] uppercase tracking-wider text-muted-foreground">{spec.label}</dt>
                      <dd className="mt-1 font-mono text-lg font-medium text-foreground">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-4 border-t border-border pt-4 text-xs leading-relaxed text-muted-foreground">
                  Dados de fábrica. Medições podem variar conforme pneus, combustível e condições da pista.
                </p>
              </div>
            </aside>
          </div>

          <section className="border-t border-border bg-card py-14 sm:py-20">
            <div className="container-editorial">
              <p className="label-tech text-racing">Continue acelerando</p>
              <h2 className="text-editorial mt-3 text-3xl sm:text-4xl">Leia a seguir</h2>
              <div className="mt-8 grid gap-5 md:grid-cols-2">
                {fallbackRelated.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onArticle(item);
                      document.querySelector('[role="dialog"]')?.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="group flex items-center gap-5 border border-border bg-background p-4 text-left transition-colors hover:border-racing"
                  >
                    <img src={item.image} alt="" className="h-24 w-32 object-cover image-editorial sm:w-40" />
                    <span className="flex-1">
                      <span className="label-tech text-racing">{item.category}</span>
                      <span className="mt-2 block font-display text-lg font-bold leading-tight sm:text-xl">{item.shortTitle}</span>
                    </span>
                    <ArrowUpRight className="h-5 w-5 shrink-0 text-muted-foreground group-hover:text-racing" />
                  </button>
                ))}
              </div>
            </div>
          </section>
        </article>
      </DialogContent>
    </Dialog>
  );
}
