import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useQuery, useMutation, useQueryClient, keepPreviousData } from "@tanstack/react-query";
import {
  RiEyeLine as Eye,
  RiEditLine as Pencil,
  RiDeleteBinLine as Trash2,
  RiLoader4Line as Loader2,
  RiSearchLine as Search,
  RiMegaphoneLine as Megaphone,
  RiErrorWarningLine as AlertCircle,
} from "@remixicon/react";
import { toast } from "sonner";
import { z } from "zod";
import { AdminLayout } from "@/components/site/AdminLayout";
import { AnnouncementForm, type AnnouncementFormValues } from "@/components/site/AnnouncementForm";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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
import {
  createAnnouncement,
  deleteAnnouncement,
  getAnnouncement,
  listAnnouncements,
  updateAnnouncement,
  type Announcement,
} from "@/lib/api";

const searchSchema = z.object({
  page: z.coerce.number().int().min(1).catch(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).catch(10).default(10),
  search: z.string().catch("").default(""),
});

export const Route = createFileRoute("/admin/announcements")({
  validateSearch: searchSchema,
  component: AdminAnnouncementsPage,
  head: () => ({ meta: [{ title: "Announcements — Admin Portal" }] }),
});

function formatDate(value?: string) {
  if (!value) return "—";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
}

function AdminAnnouncementsPage() {
  const { page, limit, search } = Route.useSearch();
  const navigate = useNavigate({ from: "/admin/announcements" });
  const queryClient = useQueryClient();

  // Debounced search input
  const [searchInput, setSearchInput] = useState(search);
  useEffect(() => setSearchInput(search), [search]);
  useEffect(() => {
    const t = setTimeout(() => {
      if (searchInput !== search) {
        navigate({
          search: (prev: { page: number; limit: number; search: string }) => ({
            ...prev,
            search: searchInput,
            page: 1,
          }),
        });
      }
    }, 350);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchInput]);

  const listQuery = useQuery({
    queryKey: ["announcements", { page, limit, search }],
    queryFn: () => listAnnouncements({ page, limit, search: search || undefined }),
    placeholderData: keepPreviousData,
  });

  // Modal state
  const [createOpen, setCreateOpen] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [viewId, setViewId] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Announcement | null>(null);

  function refresh() {
    queryClient.invalidateQueries({ queryKey: ["announcements"] });
  }

  const createMutation = useMutation({
    mutationFn: (values: AnnouncementFormValues) =>
      createAnnouncement(values.title, values.content),
    onSuccess: ({ ok, data }) => {
      if (ok) {
        toast.success(data.message ?? "Announcement created");
        setCreateOpen(false);
        refresh();
      } else {
        toast.error(data.message ?? "Failed to create announcement");
      }
    },
    onError: () => toast.error("Unable to connect to the server."),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, values }: { id: string; values: AnnouncementFormValues }) =>
      updateAnnouncement(id, values),
    onSuccess: ({ ok, data }) => {
      if (ok) {
        toast.success(data.message ?? "Announcement updated");
        setEditId(null);
        refresh();
      } else {
        toast.error(data.message ?? "Failed to update announcement");
      }
    },
    onError: () => toast.error("Unable to connect to the server."),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => deleteAnnouncement(id),
    onSuccess: ({ ok, data }) => {
      if (ok) {
        toast.success(data.message ?? "Announcement deleted");
        setDeleteTarget(null);
        refresh();
      } else {
        toast.error(data.message ?? "Failed to delete announcement");
      }
    },
    onError: () => toast.error("Unable to connect to the server."),
  });

  const items = listQuery.data?.items ?? [];
  const totalPages = listQuery.data?.totalPages ?? 1;
  const total = listQuery.data?.total ?? 0;

  return (
    <AdminLayout title="Announcements">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex min-w-0 flex-1 basis-full flex-wrap items-center gap-3 xl:basis-auto">
          <div className="relative w-full min-w-0 sm:w-64">
            <Search className="absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search announcements…"
              className="w-full pl-8"
            />
          </div>
          {listQuery.isFetching && !listQuery.isLoading && (
            <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
          )}
          <p className="text-sm text-primary font-medium">
            {listQuery.isLoading ? "Loading…" : `${total} announcement${total === 1 ? "" : "s"}`}
          </p>
        </div>
        <Button size="sm" className="w-full sm:w-auto" onClick={() => setCreateOpen(true)}>
          Create New Announcement
        </Button>
      </div>

      <div
        className="mt-4 w-full min-w-0 overflow-x-auto rounded-xl border bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        role="region"
        aria-label="Announcements table — scroll horizontally to see all columns"
        tabIndex={0}
      >
        <table className="w-full min-w-[720px] text-sm [&_th]:whitespace-nowrap [&_td]:break-words">
          <thead>
            <tr className="border-b bg-muted/30">
              <th className="px-4 py-3 text-left font-semibold text-foreground/70 w-12">SN</th>
              <th className="px-4 py-3 text-left font-semibold text-foreground/70">Title</th>
              <th className="px-4 py-3 text-left font-semibold text-foreground/70">Content</th>
              <th className="px-4 py-3 text-left font-semibold text-foreground/70 w-40">Date</th>
              <th className="px-4 py-3 text-left font-semibold text-foreground/70 w-32">Actions</th>
            </tr>
          </thead>
          <tbody>
            {listQuery.isLoading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <tr key={i} className="border-b last:border-0">
                  <td className="px-4 py-3">
                    <Skeleton className="h-4 w-6" />
                  </td>
                  <td className="px-4 py-3">
                    <Skeleton className="h-4 w-48" />
                  </td>
                  <td className="px-4 py-3">
                    <Skeleton className="h-4 w-full" />
                  </td>
                  <td className="px-4 py-3">
                    <Skeleton className="h-4 w-24" />
                  </td>
                  <td className="px-4 py-3">
                    <Skeleton className="h-4 w-20" />
                  </td>
                </tr>
              ))
            ) : listQuery.isError ? (
              <tr>
                <td colSpan={5} className="px-4 py-12 text-center">
                  <div className="mx-auto flex max-w-sm flex-col items-center gap-3">
                    <AlertCircle className="h-8 w-8 text-destructive" />
                    <p className="text-sm text-destructive">
                      {(listQuery.error as Error)?.message ?? "Failed to load announcements"}
                    </p>
                    <Button size="sm" variant="outline" onClick={() => listQuery.refetch()}>
                      Retry
                    </Button>
                  </div>
                </td>
              </tr>
            ) : items.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-12 text-center">
                  <div className="mx-auto flex max-w-sm flex-col items-center gap-2 text-muted-foreground">
                    <Megaphone className="h-8 w-8" />
                    <p className="text-sm">
                      {search ? `No results for "${search}"` : "No announcements yet."}
                    </p>
                  </div>
                </td>
              </tr>
            ) : (
              items.map((item, i) => (
                <tr key={item.id} className="border-b last:border-0 hover:bg-muted/20">
                  <td className="px-4 py-3 text-muted-foreground">{(page - 1) * limit + i + 1}</td>
                  <td className="px-4 py-3 font-medium">{item.title}</td>
                  <td className="px-4 py-3 text-muted-foreground max-w-md">
                    <p className="line-clamp-2" title={item.content}>
                      {item.content}
                    </p>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {formatDate(item.createdAt ?? item.created_at)}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setViewId(item.id)}
                        className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"
                        title="View"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => setEditId(item.id)}
                        className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"
                        title="Edit"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => setDeleteTarget(item)}
                        className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md text-destructive hover:bg-muted hover:text-destructive/80"
                        title="Delete"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="mt-4">
          <Pagination>
            <PaginationContent className="flex-wrap justify-center">
              <PaginationItem>
                <PaginationPrevious
                  onClick={(e) => {
                    e.preventDefault();
                    if (page > 1)
                      navigate({
                        search: (p: { page: number; limit: number; search: string }) => ({
                          ...p,
                          page: page - 1,
                        }),
                      });
                  }}
                  className={page <= 1 ? "pointer-events-none opacity-50" : "cursor-pointer"}
                />
              </PaginationItem>
              {Array.from({ length: totalPages }).map((_, i) => {
                const n = i + 1;
                return (
                  <PaginationItem key={n}>
                    <PaginationLink
                      isActive={n === page}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate({
                          search: (p: { page: number; limit: number; search: string }) => ({
                            ...p,
                            page: n,
                          }),
                        });
                      }}
                      className="cursor-pointer"
                    >
                      {n}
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
                        search: (p: { page: number; limit: number; search: string }) => ({
                          ...p,
                          page: page + 1,
                        }),
                      });
                  }}
                  className={
                    page >= totalPages ? "pointer-events-none opacity-50" : "cursor-pointer"
                  }
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      )}

      {/* Create modal */}
      <Dialog open={createOpen} onOpenChange={(o) => !createMutation.isPending && setCreateOpen(o)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Create New Announcement</DialogTitle>
          </DialogHeader>
          <AnnouncementForm
            submitting={createMutation.isPending}
            submitLabel="Publish"
            onSubmit={(values) => createMutation.mutate(values)}
            onCancel={() => setCreateOpen(false)}
          />
        </DialogContent>
      </Dialog>

      {/* Edit modal */}
      <EditAnnouncementDialog
        id={editId}
        submitting={updateMutation.isPending}
        onClose={() => !updateMutation.isPending && setEditId(null)}
        onSubmit={(values) => editId && updateMutation.mutate({ id: editId, values })}
      />

      {/* View modal */}
      <ViewAnnouncementDialog id={viewId} onClose={() => setViewId(null)} />

      {/* Delete confirmation */}
      <AlertDialog
        open={!!deleteTarget}
        onOpenChange={(o) => !deleteMutation.isPending && !o && setDeleteTarget(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this announcement?</AlertDialogTitle>
            <AlertDialogDescription>
              "{deleteTarget?.title}" will be permanently removed. This cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={deleteMutation.isPending}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              disabled={deleteMutation.isPending}
              onClick={(e) => {
                e.preventDefault();
                if (deleteTarget) deleteMutation.mutate(deleteTarget.id);
              }}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {deleteMutation.isPending && <Loader2 className="h-4 w-4 animate-spin mr-2" />}
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </AdminLayout>
  );
}

// ── View dialog ──────────────────────────────────────────────────────────────

function ViewAnnouncementDialog({ id, onClose }: { id: string | null; onClose: () => void }) {
  const query = useQuery({
    queryKey: ["announcement", id],
    queryFn: () => getAnnouncement(id!),
    enabled: !!id,
  });

  const item = query.data?.ok ? (query.data.data.data as Announcement | undefined) : undefined;
  const errorMsg = query.data && !query.data.ok ? query.data.data.message : undefined;

  return (
    <Dialog open={!!id} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{item?.title ?? "Announcement"}</DialogTitle>
          {item && (
            <DialogDescription>{formatDate(item.createdAt ?? item.created_at)}</DialogDescription>
          )}
        </DialogHeader>
        {query.isLoading ? (
          <div className="flex items-center justify-center py-8">
            <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
          </div>
        ) : query.isError || errorMsg ? (
          <div className="flex flex-col items-center gap-2 py-6 text-center">
            <AlertCircle className="h-6 w-6 text-destructive" />
            <p className="text-sm text-destructive">
              {errorMsg ?? (query.error as Error)?.message ?? "Failed to load announcement"}
            </p>
          </div>
        ) : item ? (
          <div className="whitespace-pre-wrap text-sm text-foreground/85 max-h-[60vh] overflow-y-auto">
            {item.content}
          </div>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}

// ── Edit dialog ──────────────────────────────────────────────────────────────

function EditAnnouncementDialog({
  id,
  submitting,
  onClose,
  onSubmit,
}: {
  id: string | null;
  submitting: boolean;
  onClose: () => void;
  onSubmit: (values: AnnouncementFormValues) => void;
}) {
  const query = useQuery({
    queryKey: ["announcement", id],
    queryFn: () => getAnnouncement(id!),
    enabled: !!id,
  });

  const item = query.data?.ok ? (query.data.data.data as Announcement | undefined) : undefined;
  const errorMsg = query.data && !query.data.ok ? query.data.data.message : undefined;

  return (
    <Dialog open={!!id} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Edit Announcement</DialogTitle>
        </DialogHeader>
        {query.isLoading ? (
          <div className="flex items-center justify-center py-8">
            <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
          </div>
        ) : query.isError || errorMsg ? (
          <div className="flex flex-col items-center gap-2 py-6 text-center">
            <AlertCircle className="h-6 w-6 text-destructive" />
            <p className="text-sm text-destructive">
              {errorMsg ?? (query.error as Error)?.message ?? "Failed to load announcement"}
            </p>
          </div>
        ) : item ? (
          <AnnouncementForm
            initialValues={{ title: item.title, content: item.content }}
            submitting={submitting}
            submitLabel="Save changes"
            onSubmit={onSubmit}
            onCancel={onClose}
          />
        ) : null}
      </DialogContent>
    </Dialog>
  );
}
