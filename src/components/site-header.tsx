import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, Search, X } from "lucide-react";

import type { Article, ArticleCategory } from "@/data/editorial";
import { articles } from "@/data/editorial";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";

export function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex items-center gap-3 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-racing"
      aria-label="REDLINE — voltar ao início"
    >
      <span className="relative flex h-8 w-8 items-center justify-center overflow-hidden border border-racing bg-racing cut-corner">
        <span className="font-display text-lg font-black italic text-racing-foreground">R</span>
      </span>
      <span className="flex flex-col">
        <span className="font-display text-[1.55rem] font-black leading-none tracking-[-0.055em] text-foreground">
          REDLINE<span className="text-racing">.</span>
        </span>
        <span className="mt-1 font-mono text-[0.48rem] uppercase tracking-[0.24em] text-muted-foreground">
          Cultura de alta performance
        </span>
      </span>
    </button>
  );
}

type HeaderProps = {
  onCategory: (category: ArticleCategory | "Galerias") => void;
  onArticle: (article: Article) => void;
};

export function SiteHeader({ onCategory, onArticle }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const results = query.trim()
    ? articles.filter((article) =>
        `${article.title} ${article.category} ${article.excerpt}`
          .toLocaleLowerCase("pt-BR")
          .includes(query.trim().toLocaleLowerCase("pt-BR")),
      )
    : articles.slice(0, 4);

  const navigate = (category: ArticleCategory | "Galerias") => {
    setMenuOpen(false);
    onCategory(category);
  };

  const links: { label: ArticleCategory | "Galerias" }[] = [
    { label: "Lançamentos" },
    { label: "Testes de Pista" },
    { label: "Motorsport" },
    { label: "Clássicos" },
    { label: "Galerias" },
  ];

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 border-b transition-all duration-300 ${
          scrolled ? "glass-panel border-border" : "border-transparent bg-gradient-to-b from-background/80 to-transparent"
        }`}
      >
        <div className="container-editorial flex h-[5.25rem] items-center justify-between gap-6">
          <Brand onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} />

          <nav className="hidden items-center gap-6 xl:flex" aria-label="Navegação principal">
            {links.map(({ label }) => (
              <button
                key={label}
                type="button"
                onClick={() => navigate(label)}
                className="group relative py-3 font-mono text-[0.64rem] uppercase tracking-[0.1em] text-foreground/80 transition-colors hover:text-foreground focus-visible:outline-none focus-visible:text-racing"
              >
                {label}
                <span className="absolute inset-x-0 bottom-1 h-px origin-left scale-x-0 bg-racing transition-transform duration-300 group-hover:scale-x-100" />
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="button-outline min-h-10 gap-2 px-3 py-2 sm:px-4"
              aria-label="Abrir busca de matérias"
            >
              <Search className="h-4 w-4" />
              <span className="hidden sm:inline">Buscar</span>
              <kbd className="hidden border-l border-border pl-3 font-mono text-[0.58rem] text-muted-foreground lg:inline">
                ⌘ K
              </kbd>
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen((value) => !value)}
              className="flex h-10 w-10 items-center justify-center border border-border text-foreground xl:hidden"
              aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav className="glass-panel border-t border-border px-4 py-6 xl:hidden" aria-label="Navegação móvel">
            <div className="container-editorial flex flex-col">
              {links.map(({ label }, index) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => navigate(label)}
                  className="flex items-center justify-between border-b border-border py-4 text-left font-display text-2xl font-bold uppercase tracking-tight text-foreground last:border-0"
                >
                  <span>{label}</span>
                  <span className="font-mono text-xs text-racing">0{index + 1}</span>
                </button>
              ))}
            </div>
          </nav>
        )}
      </header>

      <Dialog open={searchOpen} onOpenChange={setSearchOpen}>
        <DialogContent className="top-[12%] flex max-h-[76vh] w-[calc(100%-2rem)] max-w-3xl translate-y-0 flex-col gap-0 overflow-hidden rounded-none border-border bg-popover p-0 text-popover-foreground shadow-2xl sm:rounded-none [&>button]:hidden">
          <div className="flex items-center gap-4 border-b border-border p-5 sm:p-6">
            <Search className="h-5 w-5 shrink-0 text-racing" />
            <DialogTitle className="sr-only">Buscar matérias na REDLINE</DialogTitle>
            <DialogDescription className="sr-only">
              Digite um modelo, categoria ou assunto para encontrar matérias.
            </DialogDescription>
            <input
              autoFocus
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Porsche, Ferrari, pista..."
              className="min-w-0 flex-1 bg-transparent font-display text-xl font-semibold text-foreground outline-none placeholder:text-muted-foreground sm:text-2xl"
              aria-label="Termo da busca"
            />
            <button
              type="button"
              onClick={() => setSearchOpen(false)}
              className="font-mono text-[0.6rem] uppercase tracking-widest text-muted-foreground hover:text-foreground"
            >
              Esc
            </button>
          </div>
          <div className="dialog-scroll overflow-y-auto p-3 sm:p-4">
            <p className="label-tech px-3 py-3 text-muted-foreground">
              {query ? `${results.length} resultado${results.length === 1 ? "" : "s"}` : "Mais lidas agora"}
            </p>
            {results.length > 0 ? (
              results.map((article) => (
                <button
                  key={article.id}
                  type="button"
                  onClick={() => {
                    setSearchOpen(false);
                    setQuery("");
                    onArticle(article);
                  }}
                  className="group flex w-full items-center gap-4 border-t border-border p-3 text-left transition-colors hover:bg-accent"
                >
                  <img
                    src={article.image}
                    alt=""
                    className="h-16 w-24 shrink-0 object-cover image-editorial sm:h-20 sm:w-32"
                  />
                  <span className="min-w-0 flex-1">
                    <span className="label-tech text-racing">{article.category}</span>
                    <span className="mt-2 block font-display text-base font-bold leading-tight text-foreground sm:text-lg">
                      {article.shortTitle}
                    </span>
                  </span>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-muted-foreground transition-colors group-hover:text-racing" />
                </button>
              ))
            ) : (
              <div className="px-4 py-12 text-center">
                <p className="font-display text-2xl font-bold">Nenhuma matéria encontrada.</p>
                <p className="mt-2 text-sm text-muted-foreground">Tente buscar por uma marca ou categoria.</p>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
