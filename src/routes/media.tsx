import { createFileRoute } from "@tanstack/react-router";
import { Play, Folder, Search, AlertCircle } from "lucide-react";
import { useState } from "react";
import { useQuery, keepPreviousData } from "@tanstack/react-query";
import thumb from "@/assets/khutbah-thumb.jpg";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { listMedia, type Media } from "@/lib/api";

export const Route = createFileRoute("/media")({
  component: MediaPage,
  head: () => ({
    meta: [
      { title: "Media Library — OMC Portal" },
      { name: "description", content: "Sermons, lectures, and Islamic educational content from Omole Community Mosque." },
    ],
  }),
});

function getYoutubeId(url?: string): string | null {
  if (!url) return null;
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([A-Za-z0-9_-]{11})/,
  ];
  for (const p of patterns) {
    const m = url.match(p);
    if (m) return m[1];
  }
  return null;
}

function thumbFor(url?: string) {
  const id = getYoutubeId(url);
  return id ? `https://img.youtube.com/vi/${id}/hqdefault.jpg` : thumb;
}

function formatDate(d?: string) {
  if (!d) return "";
  const dt = new Date(d);
  if (isNaN(dt.getTime())) return "";
  return dt.toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" });
}

function MediaPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [selected, setSelected] = useState<Media | null>(null);
  const limit = 12;

  const { data, isLoading, isError, error, isFetching } = useQuery({
    queryKey: ["public-media", { page, limit, search }],
    queryFn: () => listMedia({ page, limit, search: search || undefined }),
    placeholderData: keepPreviousData,
  });

  const selectedId = getYoutubeId(selected?.youtubeUrl);

  return (
    <SiteLayout>
      <section className="mx-auto max-w-7xl px-6 py-10">
        <h1 className="font-display text-4xl font-bold text-brand-brown">Media Library</h1>
        <p className="mt-2 text-brand-brown/80">
          Access our collection of sermons, lectures, and Islamic educational content
        </p>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            setPage(1);
            setSearch(searchInput.trim());
          }}
          className="mt-6 flex gap-3 rounded-2xl bg-brand-cream p-3"
        >
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-primary" />
            <Input
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search by title or speaker"
              className="border-0 bg-transparent pl-10"
            />
          </div>
          <Button type="submit">Search</Button>
        </form>

        {isLoading && (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="overflow-hidden rounded-2xl bg-card">
                <Skeleton className="aspect-video w-full" />
                <div className="space-y-2 p-5">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-5 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              </div>
            ))}
          </div>
        )}

        {isError && (
          <div className="mt-8 flex items-center gap-2 rounded-2xl border border-destructive/40 bg-destructive/5 p-6 text-destructive">
            <AlertCircle className="h-5 w-5" />
            <span>{(error as Error)?.message ?? "Failed to load media"}</span>
          </div>
        )}

        {!isLoading && !isError && data && data.items.length === 0 && (
          <div className="mt-8 rounded-2xl bg-card p-10 text-center text-muted-foreground">
            No media found.
          </div>
        )}

        {data && data.items.length > 0 && (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {data.items.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setSelected(m)}
                className="overflow-hidden rounded-2xl bg-card text-left transition hover:shadow-md"
              >
                <div className="relative aspect-video">
                  <img
                    src={thumbFor(m.youtubeUrl)}
                    alt={m.title}
                    loading="lazy"
                    className="h-full w-full object-cover"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src = thumb;
                    }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Play className="h-14 w-14 rounded-full bg-white/90 p-3 text-foreground" />
                  </div>
                </div>
                <div className="p-5">
                  {m.category && (
                    <div className="flex items-center gap-2 text-sm text-primary">
                      <Folder className="h-4 w-4" /> {m.category}
                    </div>
                  )}
                  <h3 className="mt-2 text-base font-bold text-primary">{m.title}</h3>
                  {m.speaker && <p className="mt-2 text-sm font-semibold">{m.speaker}</p>}
                  <p className="text-xs text-muted-foreground">
                    {formatDate(m.createdAt ?? m.created_at)}
                  </p>
                </div>
              </button>
            ))}
          </div>
        )}

        {data && data.totalPages > 1 && (
          <div className="mt-8 flex items-center justify-between">
            <Button
              variant="outline"
              disabled={page <= 1 || isFetching}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            >
              Previous
            </Button>
            <span className="text-sm text-muted-foreground">
              Page {data.page} of {data.totalPages}
            </span>
            <Button
              variant="outline"
              disabled={page >= data.totalPages || isFetching}
              onClick={() => setPage((p) => p + 1)}
            >
              Next
            </Button>
          </div>
        )}
      </section>

      <Dialog open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>{selected?.title}</DialogTitle>
            {selected?.description && (
              <DialogDescription>{selected.description}</DialogDescription>
            )}
          </DialogHeader>
          {selectedId ? (
            <div className="aspect-video w-full overflow-hidden rounded-lg">
              <iframe
                title={selected?.title}
                src={`https://www.youtube.com/embed/${selectedId}`}
                className="h-full w-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          ) : (
            selected && (
              <a href={selected.youtubeUrl} target="_blank" rel="noreferrer" className="text-primary underline">
                Open video
              </a>
            )
          )}
        </DialogContent>
      </Dialog>
    </SiteLayout>
  );
}
