import { ArrowUpRight, Clock } from "lucide-react";

import type { Article } from "@/data/editorial";

export function NewsCard({ article, index, onOpen }: { article: Article; index: number; onOpen: () => void }) {
  const layout =
    index === 0
      ? "md:col-span-7 md:row-span-2 min-h-[34rem] md:min-h-[42rem]"
      : index === 1 || index === 2
        ? "md:col-span-5 min-h-[20rem] md:min-h-[20.5rem]"
        : "md:col-span-4 min-h-[24rem]";

  return (
    <article className={`group relative col-span-1 overflow-hidden border border-border bg-card animate-copy-enter ${layout}`}>
      <button
        type="button"
        onClick={onOpen}
        className="absolute inset-0 h-full w-full text-left focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-racing"
        aria-label={`Ler matéria: ${article.shortTitle}`}
      >
        <img
          src={article.image}
          alt={article.imageAlt}
          loading={index < 3 ? "eager" : "lazy"}
          className="absolute inset-0 h-full w-full object-cover image-editorial group-hover:scale-[1.045] group-hover:saturate-100"
        />
        <span className="absolute inset-0 bg-gradient-to-t from-background via-background/25 to-background/5" />
        <span className="absolute inset-0 bg-gradient-to-r from-background/40 to-transparent" />

        <span className="absolute inset-x-0 top-0 flex items-center justify-between p-5 sm:p-6">
          <span className="label-tech border border-foreground/25 bg-background/45 px-3 py-2 text-foreground backdrop-blur-md">
            {article.category}
          </span>
          <span className="flex h-10 w-10 items-center justify-center border border-foreground/25 bg-background/35 text-foreground backdrop-blur-md transition-all group-hover:border-racing group-hover:bg-racing">
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </span>

        <span className="absolute inset-x-0 bottom-0 block p-5 sm:p-6">
          <span className="label-tech flex flex-wrap items-center gap-x-4 gap-y-2 text-foreground/65">
            <span>{article.date}</span>
            <span className="flex items-center gap-1.5">
              <Clock className="h-3 w-3" /> {article.readTime}
            </span>
          </span>
          <span
            className={`mt-4 block font-display font-extrabold uppercase leading-[0.98] tracking-[-0.035em] text-foreground ${
              index === 0 ? "max-w-3xl text-3xl sm:text-4xl lg:text-5xl" : "text-2xl sm:text-[1.7rem]"
            }`}
          >
            {article.shortTitle}
          </span>
          <span className="mt-3 line-clamp-2 max-w-2xl text-sm leading-relaxed text-foreground/70">
            {article.excerpt}
          </span>
          <span className="mt-5 flex items-center gap-3 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-foreground">
            <span className="h-px w-7 bg-racing transition-all group-hover:w-12" /> Ler matéria
          </span>
        </span>
      </button>
    </article>
  );
}
