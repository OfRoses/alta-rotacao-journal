import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Camera,
  Check,
  ChevronRight,
  Clock,
  Mail,
  MoveRight,
} from "lucide-react";

import { ArticleReader } from "@/components/article-reader";
import { GalleryLightbox } from "@/components/gallery-lightbox";
import { NewsCard } from "@/components/news-card";
import { Brand, SiteHeader } from "@/components/site-header";
import {
  articles,
  categories,
  galleryPhotos,
  getHeroSocialImage,
  heroArticles,
  type Article,
  type ArticleCategory,
  type Category,
} from "@/data/editorial";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "REDLINE — Cultura de Alta Performance" },
      {
        name: "description",
        content:
          "Supercarros, testes de pista, motorsport e clássicos. A REDLINE é a revista digital brasileira para quem vive a cultura de alta performance.",
      },
      { property: "og:title", content: "REDLINE — Cultura de Alta Performance" },
      {
        property: "og:description",
        content: "Notícias, ensaios fotográficos e matérias sobre os carros que movem nossa obsessão.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: getHeroSocialImage() },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: getHeroSocialImage() },
    ],
  }),
  component: Index,
});

function Index() {
  const [heroIndex, setHeroIndex] = useState(0);
  const [activeCategory, setActiveCategory] = useState<Category>("Todas");
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [galleryIndex, setGalleryIndex] = useState<number | null>(null);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const hero = heroArticles[heroIndex]!;
  const filteredArticles =
    activeCategory === "Todas" ? articles : articles.filter((article) => article.category === activeCategory);

  useEffect(() => {
    if (selectedArticle || galleryIndex !== null) return;
    const timer = window.setInterval(() => {
      setHeroIndex((current) => (current + 1) % heroArticles.length);
    }, 8000);
    return () => window.clearInterval(timer);
  }, [selectedArticle, galleryIndex]);

  useEffect(() => {
    setSubscribed(window.localStorage.getItem("redline-newsletter") === "confirmed");
  }, []);

  const scrollTo = (id: string) => {
    window.requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const handleCategory = (category: ArticleCategory | "Galerias") => {
    if (category === "Galerias") {
      scrollTo("galerias");
      return;
    }
    setActiveCategory(category);
    scrollTo("noticias");
  };

  const handleNewsletter = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email.trim()) return;
    window.localStorage.setItem("redline-newsletter", "confirmed");
    setSubscribed(true);
  };

  return (
    <main className="min-h-screen overflow-hidden bg-background">
      <SiteHeader onCategory={handleCategory} onArticle={setSelectedArticle} />

      <section className="relative flex h-[100svh] min-h-[48rem] items-end overflow-hidden" aria-label="Principais matérias">
        <img
          key={hero.id}
          src={heroIndex === 0 ? getHeroSocialImage() : hero.image}
          alt={hero.imageAlt}
          className="absolute inset-0 h-full w-full object-cover image-editorial animate-hero-enter"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-background/10" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/85 via-background/20 to-background/10" />
        <div className="absolute inset-y-0 left-0 hidden w-24 border-r border-foreground/10 lg:block" />
        <div className="absolute left-11 top-1/2 hidden -translate-y-1/2 -rotate-90 lg:block">
          <span className="label-tech whitespace-nowrap text-foreground/40">Edição 042 — Dezembro 2026</span>
        </div>

        <div className="container-editorial relative z-10 pb-64 pt-32 sm:pb-64 lg:pb-52 xl:pl-32">
          <div key={hero.id} className="max-w-5xl animate-copy-enter">
            <div className="flex items-center gap-4">
              <span className="label-tech bg-racing px-3 py-2 text-racing-foreground">{hero.category}</span>
              <span className="label-tech flex items-center gap-2 text-foreground/65">
                <Clock className="h-3 w-3" /> {hero.readTime} de leitura
              </span>
            </div>
            <h1 className="text-editorial mt-6 max-w-5xl text-[2.75rem] sm:text-6xl lg:text-7xl xl:text-[5.4rem]">
              {hero.title}
            </h1>
            <p className="mt-6 max-w-2xl text-sm leading-relaxed text-foreground/75 sm:text-lg">{hero.dek}</p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <button type="button" onClick={() => setSelectedArticle(hero)} className="button-racing">
                Ler matéria completa <ArrowUpRight className="h-4 w-4" />
              </button>
              <span className="hidden font-mono text-[0.6rem] uppercase tracking-[0.16em] text-foreground/50 sm:block">
                {hero.date}
              </span>
            </div>
          </div>
        </div>

        <div className="container-editorial absolute inset-x-0 bottom-8 z-20 xl:pl-32">
          <div className="flex items-end justify-between gap-6">
            <div className="hidden shrink-0 items-center gap-3 lg:flex">
              <button
                type="button"
                onClick={() => setHeroIndex((heroIndex - 1 + heroArticles.length) % heroArticles.length)}
                className="flex h-11 w-11 items-center justify-center border border-foreground/25 text-foreground transition-colors hover:border-racing hover:bg-racing"
                aria-label="Destaque anterior"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setHeroIndex((heroIndex + 1) % heroArticles.length)}
                className="flex h-11 w-11 items-center justify-center border border-foreground/25 text-foreground transition-colors hover:border-racing hover:bg-racing"
                aria-label="Próximo destaque"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
              <span className="ml-2 font-mono text-xs tracking-widest text-foreground/70">
                <span className="text-racing">0{heroIndex + 1}</span> / 0{heroArticles.length}
              </span>
            </div>

            <div className="grid w-full grid-cols-3 border border-foreground/15 glass-panel lg:max-w-[39rem]">
              {heroArticles.map((article, index) => (
                <button
                  key={article.id}
                  type="button"
                  onClick={() => setHeroIndex(index)}
                  className={`group relative flex min-w-0 items-center gap-3 border-r border-foreground/15 p-2 text-left last:border-r-0 sm:p-3 ${
                    index === heroIndex ? "bg-accent/70" : "hover:bg-accent/40"
                  }`}
                  aria-label={`Ver destaque: ${article.shortTitle}`}
                  aria-current={index === heroIndex ? "true" : undefined}
                >
                  {index === heroIndex && <span className="absolute inset-x-0 top-0 h-0.5 bg-racing" />}
                  <img src={article.image} alt="" className="h-14 w-16 shrink-0 object-cover image-editorial sm:h-16 sm:w-24" />
                  <span className="hidden min-w-0 sm:block">
                    <span className="font-mono text-[0.54rem] uppercase tracking-wider text-racing">0{index + 1} — {article.category}</span>
                    <span className="mt-1 line-clamp-2 font-display text-xs font-bold leading-tight text-foreground">{article.shortTitle}</span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => scrollTo("noticias")}
          className="absolute bottom-40 right-5 hidden h-11 w-11 items-center justify-center border border-foreground/20 text-foreground/60 hover:border-racing hover:text-racing xl:flex"
          aria-label="Ir para as últimas notícias"
        >
          <ArrowDown className="h-4 w-4" />
        </button>
      </section>

      <div className="border-y border-border bg-card">
        <div className="container-editorial grid grid-cols-2 divide-x divide-border md:grid-cols-4">
          {[
            ["1.015", "cv · Revuelto"],
            ["9.500", "rpm · V12 aspirado"],
            ["2,5 s", "0–100 km/h"],
            ["24 h", "a prova definitiva"],
          ].map(([value, label]) => (
            <div key={label} className="px-4 py-5 first:pl-0 sm:px-7 sm:py-6">
              <span className="font-mono text-xl font-medium tracking-tight text-foreground sm:text-2xl">{value}</span>
              <span className="mt-1 block font-mono text-[0.56rem] uppercase tracking-[0.12em] text-muted-foreground">{label}</span>
            </div>
          ))}
        </div>
      </div>

      <section id="noticias" className="scroll-mt-20 py-20 sm:py-28">
        <div className="container-editorial">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="label-tech flex items-center gap-3 text-racing"><span className="h-px w-8 bg-racing" /> O pulso da alta performance</p>
              <h2 className="text-editorial mt-5 text-5xl sm:text-7xl lg:text-[5.6rem]">Agora na<br /><span className="text-muted-foreground">Redline.</span></h2>
            </div>
            <div className="lg:col-span-4 lg:pb-2">
              <p className="max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
                Máquinas extraordinárias, histórias de quem as constrói e a sensação de estar no banco do motorista.
              </p>
              <p className="label-tech mt-4 text-foreground/50">{filteredArticles.length} matérias nesta seleção</p>
            </div>
          </div>

          <div className="mt-10 flex gap-2 overflow-x-auto border-y border-border py-4 sm:mt-12" role="group" aria-label="Filtrar notícias por categoria">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`shrink-0 border px-4 py-3 font-mono text-[0.63rem] uppercase tracking-[0.1em] transition-colors focus-visible:outline-2 focus-visible:outline-racing ${
                  activeCategory === category
                    ? "border-racing bg-racing text-racing-foreground"
                    : "border-border bg-transparent text-muted-foreground hover:border-foreground/40 hover:text-foreground"
                }`}
                aria-pressed={activeCategory === category}
              >
                {category}
              </button>
            ))}
          </div>

          <div key={activeCategory} className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-12 md:auto-rows-[20.5rem]">
            {filteredArticles.map((article, index) => (
              <NewsCard key={article.id} article={article} index={index} onOpen={() => setSelectedArticle(article)} />
            ))}
          </div>
        </div>
      </section>

      <section id="galerias" className="scroll-mt-20 border-y border-border bg-card py-20 sm:py-28">
        <div className="container-editorial">
          <div className="flex flex-col justify-between gap-7 sm:flex-row sm:items-end">
            <div>
              <p className="label-tech flex items-center gap-3 text-amber"><Camera className="h-4 w-4" /> Ensaios em grande formato</p>
              <h2 className="text-editorial mt-5 text-5xl sm:text-7xl">Galeria<br />em alta<span className="text-racing">.</span></h2>
            </div>
            <div className="max-w-sm sm:text-right">
              <p className="text-sm leading-relaxed text-muted-foreground">
                Luz, metal e movimento. Clique para explorar cada imagem em tela cheia.
              </p>
              <p className="label-tech mt-4 text-foreground/50">08 fotografias · Curadoria REDLINE</p>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-12 md:auto-rows-[10rem] lg:auto-rows-[12rem]">
            {galleryPhotos.map((photo, index) => {
              const layouts = [
                "md:col-span-7 md:row-span-2",
                "md:col-span-5",
                "md:col-span-5",
                "md:col-span-4 md:row-span-2",
                "md:col-span-4",
                "md:col-span-4",
                "md:col-span-8",
                "md:col-span-12",
              ];
              return (
                <button
                  key={`${photo.src}-${index}`}
                  type="button"
                  onClick={() => setGalleryIndex(index)}
                  className={`group relative min-h-[19rem] overflow-hidden border border-border bg-background text-left sm:min-h-[22rem] md:min-h-0 ${layouts[index]}`}
                  aria-label={`Ampliar foto: ${photo.title}`}
                >
                  <img src={photo.src} alt={photo.alt} loading="lazy" className="absolute inset-0 h-full w-full object-cover image-editorial group-hover:scale-105 group-hover:saturate-100" />
                  <span className="absolute inset-0 bg-gradient-to-t from-background/95 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-100" />
                  <span className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center border border-foreground/25 bg-background/40 text-foreground opacity-0 backdrop-blur-md transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                  <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
                    <span>
                      <span className="label-tech text-amber">{photo.car}</span>
                      <span className="mt-2 block font-display text-xl font-bold uppercase tracking-tight text-foreground sm:text-2xl">{photo.title}</span>
                    </span>
                    <span className="font-mono text-[0.58rem] tracking-widest text-foreground/50">{String(index + 1).padStart(2, "0")}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="relative border-b border-border py-16 sm:py-24">
        <div className="container-editorial grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="label-tech text-racing">Newsletter semanal · Toda sexta, 07h00</p>
            <h2 className="text-editorial mt-5 text-4xl sm:text-6xl">Receba o grid<br />da semana<span className="text-racing">.</span></h2>
          </div>
          <div className="lg:col-span-5">
            <p className="mb-6 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
              As cinco melhores histórias, um ensaio fotográfico e os números que importam. Direto, sem spam.
            </p>
            {subscribed ? (
              <div className="border border-racing bg-card p-6 cut-corner" role="status" aria-live="polite">
                <div className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-racing text-racing-foreground"><Check className="h-5 w-5" /></span>
                  <div>
                    <p className="font-display text-xl font-bold uppercase">Você está no grid.</p>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Inscrição registrada neste dispositivo. Nos vemos na próxima edição.</p>
                    <button type="button" onClick={() => { setSubscribed(false); setEmail(""); window.localStorage.removeItem("redline-newsletter"); }} className="mt-4 font-mono text-[0.6rem] uppercase tracking-wider text-racing hover:text-foreground">
                      Usar outro e-mail
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleNewsletter} className="flex flex-col gap-3 sm:flex-row">
                <label className="flex min-h-14 flex-1 items-center gap-3 border border-border bg-card px-4 focus-within:border-racing">
                  <Mail className="h-4 w-4 shrink-0 text-muted-foreground" />
                  <span className="sr-only">Seu melhor e-mail</span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="seu@email.com"
                    className="min-w-0 flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
                  />
                </label>
                <button type="submit" className="button-racing shrink-0">Entrar no grid <MoveRight className="h-4 w-4" /></button>
              </form>
            )}
          </div>
        </div>
      </section>

      <footer className="bg-background">
        <div className="container-editorial grid gap-12 py-14 md:grid-cols-12 sm:py-20">
          <div className="md:col-span-5">
            <Brand onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Jornalismo automotivo independente para quem entende que um carro pode ser muito mais que um meio de transporte.
            </p>
          </div>
          <div className="md:col-span-3 md:col-start-7">
            <p className="label-tech text-foreground">Editorias</p>
            <div className="mt-5 flex flex-col items-start gap-3">
              {(["Lançamentos", "Testes de Pista", "Motorsport", "Clássicos", "Galerias"] as const).map((category) => (
                <button key={category} type="button" onClick={() => handleCategory(category)} className="group flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
                  <ChevronRight className="h-3 w-3 text-racing transition-transform group-hover:translate-x-1" /> {category}
                </button>
              ))}
            </div>
          </div>
          <div className="md:col-span-3">
            <p className="label-tech text-foreground">Nossa pista</p>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">São Paulo — Brasil<br />Para o mundo, em português.</p>
            <a href="https://unsplash.com" target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 font-mono text-[0.6rem] uppercase tracking-wider text-foreground hover:text-racing">
              Fotografias no Unsplash <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
        <div className="border-t border-border">
          <div className="container-editorial flex flex-col gap-3 py-6 font-mono text-[0.56rem] uppercase tracking-[0.12em] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 REDLINE. Todos os direitos reservados.</p>
            <p>Sem filtro. Com tração.</p>
          </div>
        </div>
      </footer>

      <ArticleReader article={selectedArticle} onClose={() => setSelectedArticle(null)} onArticle={setSelectedArticle} />
      <GalleryLightbox photos={galleryPhotos} index={galleryIndex} onIndex={setGalleryIndex} onClose={() => setGalleryIndex(null)} />
    </main>
  );
}
