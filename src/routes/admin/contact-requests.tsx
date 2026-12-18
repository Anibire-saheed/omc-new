import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useQuery, useMutation, useQueryClient, keepPreviousData } from "@tanstack/react-query";
import {
  RiEyeLine as Eye,
  RiDeleteBinLine as Trash2,
  RiLoader4Line as Loader2,
  RiSearchLine as Search,
  RiMailLine as Mail,
  RiErrorWarningLine as AlertCircle,
} from "@remixicon/react";
import { toast } from "sonner";
import { z } from "zod";
import { AdminLayout } from "@/components/site/AdminLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { Skeleton } from "@/components/ui/skeleton";
import { deleteMessage, getMessage, listMessages, markMessageRead, type Message } from "@/lib/api";

const searchSchema = z.object({
  page: z.coerce.number().int().min(1).catch(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).catch(10).default(10),
  search: z.string().catch("").default(""),
  tab: z.enum(["all", "unread"]).catch("all").default("all"),
});

export const Route = createFileRoute("/admin/contact-requests")({
  validateSearch: searchSchema,
  component: AdminContactRequestsPage,
  head: () => ({ meta: [{ title: "Contact Requests — Admin Portal" }] }),
});

function formatDate(value?: string) {
  if (!value) return "—";
  const d = new Date(value);
  if (isNaN(d.getTime())) return value;
  return d.toLocaleString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function getName(m: Message) {
  return m.name ?? m.fullName ?? "Unknown";
}
function getPhone(m: Message) {
  return m.phone ?? m.phoneNumber ?? "—";
}
function getBody(m: Message) {
  return m.message ?? m.content ?? "";
}
function isUnread(m: Message) {
  return !(m.isRead ?? m.read);
}

function AdminContactRequestsPage() {
  const { page, limit, search, tab } = Route.useSearch();
  const navigate = useNavigate({ from: Route.fullPath });
  const queryClient = useQueryClient();

  const [searchInput, setSearchInput] = useState(search);
  const [viewingId, setViewingId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useEffect(() => {
    const t = setTimeout(() => {
      if (searchInput !== search) {
        navigate({
          search: (prev: {
            page: number;
            limit: number;
            search: string;
            tab: "all" | "unread";
          }) => ({ ...prev, search: searchInput, page: 1 }),
        });
      }
    }, 350);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchInput]);

  const isReadFilter = tab === "unread" ? false : undefined;

  const listQuery = useQuery({
    queryKey: ["messages", { page, limit, search, tab }],
    queryFn: () => listMessages({ page, limit, search, isRead: isReadFilter }),
    placeholderData: keepPreviousData,
  });

  const viewQuery = useQuery({
    queryKey: ["message", viewingId],
    queryFn: () =>
      getMessage(viewingId!).then((r) => {
        if (!r.ok) throw new Error(r.data.message ?? "Failed to load message");
        return r.data.data!;
      }),
    enabled: !!viewingId,
  });

  const markReadMutation = useMutation({
    mutationFn: (id: string) => markMessageRead(id),
    onSuccess: (res) => {
      if (!res.ok) {
        toast.error(res.data.message ?? "Failed to mark as read");
        return;
      }
      queryClient.invalidateQueries({ queryKey: ["messages"] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => deleteMessage(id),
    onSuccess: (res) => {
      if (!res.ok) {
        toast.error(res.data.message ?? "Failed to delete message");
        return;
      }
      toast.success(res.data.message ?? "Message deleted");
      setDeletingId(null);
      queryClient.invalidateQueries({ queryKey: ["messages"] });
    },
    onError: (err: Error) => toast.error(err.message),
  });

  function openView(m: Message) {
    setViewingId(m.id);
    if (isUnread(m)) markReadMutation.mutate(m.id);
  }

  const items = listQuery.data?.items ?? [];
  const totalPages = listQuery.data?.totalPages ?? 1;
  const total = listQuery.data?.total ?? 0;

  const viewing = viewQuery.data;

  return (
    <AdminLayout title="Contact Requests">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm text-primary font-medium">{total} contact messages</p>
        </div>
        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Search messages…"
            className="pl-9"
          />
        </div>
      </div>

      <div className="mt-4 flex gap-2">
        {(["all", "unread"] as const).map((t) => (
          <button
            key={t}
            onClick={() =>
              navigate({
                search: (prev: {
                  page: number;
                  limit: number;
                  search: string;
                  tab: "all" | "unread";
                }) => ({ ...prev, tab: t, page: 1 }),
              })
            }
            className={`rounded-sm border px-3 py-2 text-[14px] font-semi-bold transition-colors ${
              tab === t
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-background text-foreground hover:bg-muted"
            }`}
          >
            {t === "all" ? "All Messages" : "Unread"}
          </button>
        ))}
      </div>

      <div className="mt-4 rounded-xl border bg-card overflow-hidden">
        {listQuery.isLoading ? (
          <div className="divide-y">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="p-5 space-y-2">
                <Skeleton className="h-4 w-1/3" />
                <Skeleton className="h-3 w-1/2" />
              </div>
            ))}
          </div>
        ) : listQuery.isError ? (
          <div className="flex flex-col items-center justify-center gap-2 py-16 text-center">
            <AlertCircle className="h-8 w-8 text-destructive" />
            <p className="text-sm text-destructive">
              {(listQuery.error as Error)?.message ?? "Failed to load messages"}
            </p>
            <Button size="sm" variant="outline" onClick={() => listQuery.refetch()}>
              Retry
            </Button>
          </div>
        ) : items.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-2 py-16 text-center">
            <Mail className="h-8 w-8 text-muted-foreground" />
            <p className="text-sm text-muted-foreground">No messages found</p>
          </div>
        ) : (
          <div className="divide-y">
            {items.map((msg) => (
              <div key={msg.id} className="flex items-start justify-between gap-2">
                <button
                  type="button"
                  onClick={() => openView(msg)}
                  className="min-w-0 flex-1 cursor-pointer px-5 py-4 text-left transition-colors hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
                  aria-label={`Read message from ${getName(msg)}`}
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <p
                      className={`truncate text-sm ${isUnread(msg) ? "font-semibold" : "font-medium"}`}
                    >
                      {getName(msg)}
                    </p>
                    {isUnread(msg) && (
                      <Badge variant="secondary" className="text-[10px]">
                        New
                      </Badge>
                    )}
                    <span className="text-xs text-muted-foreground">
                      • {formatDate(msg.createdAt ?? msg.created_at)}
                    </span>
                  </div>
                  {msg.subject && (
                    <p className="mt-1 truncate text-sm text-foreground/80">{msg.subject}</p>
                  )}
                  <p className="mt-0.5 truncate text-xs text-muted-foreground">
                    {msg.email ?? getPhone(msg)}
                  </p>
                  <p className="mt-2 line-clamp-2 break-words text-sm leading-relaxed text-foreground/80">
                    {getBody(msg)}
                  </p>
                  <span className="mt-2 inline-block text-xs font-medium text-primary">
                    Read message
                  </span>
                </button>
                <div className="flex flex-shrink-0 gap-1 pr-3 pt-3">
                  <Button size="icon" variant="ghost" onClick={() => openView(msg)} title="View">
                    <Eye className="h-4 w-4" />
                  </Button>
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => setDeletingId(msg.id)}
                    title="Delete"
                  >
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {totalPages > 1 && (
        <Pagination className="mt-4">
          <PaginationContent className="flex-wrap justify-center">
            <PaginationItem>
              <PaginationPrevious
                onClick={(e) => {
                  e.preventDefault();
                  if (page > 1)
                    navigate({
                      search: (prev: {
                        page: number;
                        limit: number;
                        search: string;
                        tab: "all" | "unread";
                      }) => ({ ...prev, page: page - 1 }),
                    });
                }}
                className={page <= 1 ? "pointer-events-none opacity-50" : "cursor-pointer"}
              />
            </PaginationItem>
            {Array.from({ length: totalPages })
              .slice(0, 5)
              .map((_, i) => {
                const p = i + 1;
                return (
                  <PaginationItem key={p}>
                    <PaginationLink
                      isActive={p === page}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate({
                          search: (prev: {
                            page: number;
                            limit: number;
                            search: string;
                            tab: "all" | "unread";
                          }) => ({ ...prev, page: p }),
                        });
                      }}
                      className="cursor-pointer"
                    >
                      {p}
                    </PaginationLink>
                  </PaginationItem>
                );
              })}
            <PaginationItem>
              <PaginationNext
                onClick={(e) => {
                  e.preventDefault();
                  if (page < totalPages)
                    navigate({
                      search: (prev: {
                        page: number;
                        limit: number;
                        search: string;
                        tab: "all" | "unread";
                      }) => ({ ...prev, page: page + 1 }),
                    });
                }}
                className={page >= totalPages ? "pointer-events-none opacity-50" : "cursor-pointer"}
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      )}

      {/* View dialog */}
      <Dialog open={!!viewingId} onOpenChange={(open) => !open && setViewingId(null)}>
        <DialogContent className="max-h-[85dvh] max-w-lg overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Message</DialogTitle>
            <DialogDescription>Contact request details</DialogDescription>
          </DialogHeader>
          {viewQuery.isLoading ? (
            <div className="space-y-3">
              <Skeleton className="h-4 w-1/2" />
              <Skeleton className="h-4 w-1/3" />
              <Skeleton className="h-24 w-full" />
            </div>
          ) : viewQuery.isError ? (
            <p className="text-sm text-destructive">{(viewQuery.error as Error)?.message}</p>
          ) : viewing ? (
            <div className="space-y-4 text-sm">
              <div className="grid grid-cols-1 gap-4 break-words sm:grid-cols-2">
                <div>
                  <p className="text-xs font-medium text-muted-foreground">Name</p>
                  <p>{getName(viewing)}</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-foreground">Received</p>
                  <p>{formatDate(viewing.createdAt ?? viewing.created_at)}</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-foreground">Email</p>
                  <p className="break-all">{viewing.email ?? "—"}</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-foreground">Phone</p>
                  <p>{getPhone(viewing)}</p>
                </div>
                {viewing.subject && (
                  <div className="sm:col-span-2">
                    <p className="text-xs font-medium text-muted-foreground">Subject</p>
                    <p>{viewing.subject}</p>
                  </div>
                )}
              </div>
              <div>
                <p className="text-xs font-medium text-muted-foreground">Message</p>
                <p className="mt-2 whitespace-pre-wrap break-words rounded-md border bg-muted/30 p-4 text-base leading-relaxed">
                  {getBody(viewing)}
                </p>
              </div>
            </div>
          ) : null}
        </DialogContent>
      </Dialog>

      {/* Delete confirmation */}
      <AlertDialog open={!!deletingId} onOpenChange={(open) => !open && setDeletingId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete message?</AlertDialogTitle>
            <AlertDialogDescription>This action cannot be undone.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={deleteMutation.isPending}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={(e) => {
                e.preventDefault();
                if (deletingId) deleteMutation.mutate(deletingId);
              }}
              disabled={deleteMutation.isPending}
            >
              {deleteMutation.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Deleting…
                </>
              ) : (
                "Delete"
              )}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </AdminLayout>
  );
}
