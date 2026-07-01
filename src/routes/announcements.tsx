import { createFileRoute } from "@tanstack/react-router";
import { Megaphone, Calendar, AlertCircle } from "lucide-react";
import { useState } from "react";
import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { PageBanner, SiteLayout } from "@/components/site/SiteLayout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { listAnnouncements } from "@/lib/api";

export const Route = createFileRoute("/announcements")({
  component: AnnouncementsPage,
  head: () => ({
    meta: [
      { title: "Announcements — OMC Portal" },
      { name: "description", content: "Latest news, notices, and updates from Omole Community Mosque." },
    ],
  }),
});

function formatDate(d?: string) {
  if (!d) return "";
  const dt = new Date(d);
  if (isNaN(dt.getTime())) return "";
  return dt.toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" });
}

function AnnouncementsPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const limit = 10;

  const { data, isLoading, isError, error, isFetching } = useQuery({
    queryKey: ["public-announcements", { page, limit, search }],
    queryFn: () => listAnnouncements({ page, limit, search: search || undefined }),
    placeholderData: keepPreviousData,
  });

  return (
    <SiteLayout>
      <PageBanner
        icon={<Megaphone className="h-6 w-6" />}
        title="Announcements"
        subtitle="Stay informed with the latest news, notices, and updates from Omole Community Mosque."
      />
      <section className="mx-auto max-w-3xl space-y-5 px-6 py-12">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setPage(1);
            setSearch(searchInput.trim());
          }}
          className="flex gap-2"
        >
          <Input
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Search announcements..."
            className="bg-background"
          />
          <Button type="submit" variant="outline">Search</Button>
        </form>

        {isLoading && (
          <div className="space-y-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="rounded-2xl bg-card p-6">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="mt-3 h-6 w-3/4" />
                <Skeleton className="mt-3 h-16 w-full" />
              </div>
            ))}
          </div>
        )}

        {isError && (
          <div className="flex items-center gap-2 rounded-2xl border border-destructive/40 bg-destructive/5 p-6 text-destructive">
            <AlertCircle className="h-5 w-5" />
            <span>{(error as Error)?.message ?? "Failed to load announcements"}</span>
          </div>
        )}

        {!isLoading && !isError && data && data.items.length === 0 && (
          <div className="rounded-2xl bg-card p-10 text-center text-muted-foreground">
            No announcements found.
          </div>
        )}

        {data?.items.map((it, i) => (
          <article
            key={it.id}
            className={`rounded-2xl bg-card p-6 ${i === 0 && page === 1 ? "border-b-4 border-primary" : ""}`}
          >
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Calendar className="h-4 w-4" /> {formatDate(it.createdAt ?? it.created_at)}
            </div>
            <h3 className="mt-2 text-lg font-bold">{it.title}</h3>
            <p className="mt-2 whitespace-pre-line text-sm text-foreground/85">{it.content}</p>
          </article>
        ))}

        {data && data.totalPages > 1 && (
          <div className="flex items-center justify-between pt-2">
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
    </SiteLayout>
  );
}
