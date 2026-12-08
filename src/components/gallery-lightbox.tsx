import { useCallback, useEffect } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";

import type { Photo } from "@/data/editorial";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";

export function GalleryLightbox({
  photos,
  index,
  onIndex,
  onClose,
}: {
  photos: Photo[];
  index: number | null;
  onIndex: (index: number) => void;
  onClose: () => void;
}) {
  const previous = useCallback(() => {
    if (index !== null) onIndex((index - 1 + photos.length) % photos.length);
  }, [index, onIndex, photos.length]);
  const next = useCallback(() => {
    if (index !== null) onIndex((index + 1) % photos.length);
  }, [index, onIndex, photos.length]);

  useEffect(() => {
    if (index === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") previous();
      if (event.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [index, next, previous]);

  if (index === null) return null;
  const photo = photos[index]!;

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="inset-0 left-0 top-0 flex h-dvh w-full max-w-none translate-x-0 translate-y-0 flex-col rounded-none border-0 bg-background p-0 text-foreground sm:rounded-none [&>button]:hidden">
        <DialogTitle className="sr-only">{photo.title}</DialogTitle>
        <DialogDescription className="sr-only">{photo.caption}</DialogDescription>
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-border px-4 sm:px-8">
          <div className="flex items-center gap-3">
            <Expand className="h-4 w-4 text-racing" />
            <span className="label-tech">Galeria em alta <span className="mx-2 text-muted-foreground">/</span> {String(index + 1).padStart(2, "0")} — {String(photos.length).padStart(2, "0")}</span>
          </div>
          <button type="button" onClick={onClose} className="flex h-10 w-10 items-center justify-center border border-border hover:border-racing hover:text-racing" aria-label="Fechar galeria">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="relative min-h-0 flex-1 bg-carbon">
          <img key={photo.src} src={photo.src} alt={photo.alt} className="h-full w-full object-contain animate-copy-enter" />
          <button type="button" onClick={previous} className="absolute left-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center border border-foreground/25 bg-background/60 text-foreground backdrop-blur-md transition-colors hover:border-racing hover:bg-racing sm:left-8 sm:h-14 sm:w-14" aria-label="Fotografia anterior">
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button type="button" onClick={next} className="absolute right-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center border border-foreground/25 bg-background/60 text-foreground backdrop-blur-md transition-colors hover:border-racing hover:bg-racing sm:right-8 sm:h-14 sm:w-14" aria-label="Próxima fotografia">
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>

        <div className="shrink-0 border-t border-border bg-card">
          <div className="container-editorial grid gap-5 py-5 sm:py-6 md:grid-cols-12 md:items-end">
            <div className="md:col-span-6">
              <p className="label-tech text-racing">{photo.car}</p>
              <h2 className="mt-2 font-display text-2xl font-bold uppercase tracking-tight sm:text-3xl">{photo.title}</h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">{photo.caption}</p>
            </div>
            <div className="flex items-center justify-between gap-4 md:col-span-5 md:col-start-8">
              <span className="font-mono text-[0.65rem] uppercase tracking-wider text-amber">{photo.detail}</span>
              <span className="hidden font-mono text-[0.58rem] uppercase tracking-wider text-muted-foreground lg:block">Use ← → para navegar</span>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
