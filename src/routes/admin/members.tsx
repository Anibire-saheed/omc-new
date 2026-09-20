import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useQuery, keepPreviousData } from "@tanstack/react-query";
import {
  RiEyeLine as Eye,
  RiSearchLine as Search,
  RiGroupLine as Users,
  RiErrorWarningLine as AlertCircle,
  RiLoader4Line as Loader2,
} from "@remixicon/react";
import { z } from "zod";
import { AdminLayout } from "@/components/site/AdminLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { getMember, listMembers, type Member } from "@/lib/api";

const searchSchema = z.object({
  page: z.coerce.number().int().min(1).catch(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).catch(10).default(10),
  search: z.string().catch("").default(""),
});

type SearchState = { page: number; limit: number; search: string };

export const Route = createFileRoute("/admin/members")({
  validateSearch: searchSchema,
  component: AdminMembersPage,
  head: () => ({ meta: [{ title: "Members — Admin Portal" }] }),
});

function formatDate(value?: string) {
  if (!value) return "—";
  const d = new Date(value);
  if (isNaN(d.getTime())) return value;
  return d.toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" });
}

function AdminMembersPage() {
  const { page, limit, search } = Route.useSearch();
  const navigate = useNavigate({ from: Route.fullPath });

  const [searchInput, setSearchInput] = useState(search);
  const [viewingId, setViewingId] = useState<string | null>(null);

  useEffect(() => {
    const t = setTimeout(() => {
      if (searchInput !== search) {
        navigate({ search: (prev: SearchState) => ({ ...prev, search: searchInput, page: 1 }) });
      }
    }, 350);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchInput]);

  const listQuery = useQuery({
    queryKey: ["members", { page, limit, search }],
    queryFn: () => listMembers({ page, limit, search }),
    placeholderData: keepPreviousData,
  });

  const viewQuery = useQuery({
    queryKey: ["member", viewingId],
    queryFn: () =>
      getMember(viewingId!).then((r) => {
        if (!r.ok) throw new Error(r.data.message ?? "Failed to load member");
        return r.data.data!;
      }),
    enabled: !!viewingId,
  });

  const items = listQuery.data?.items ?? [];
  const totalPages = listQuery.data?.totalPages ?? 1;
  const total = listQuery.data?.total ?? 0;
  const viewing = viewQuery.data;

  return (
    <AdminLayout title="Members">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-primary font-medium">
          {listQuery.isLoading
            ? "Loading members…"
            : `${total} registered member${total === 1 ? "" : "s"}`}
        </p>
        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Search members…"
            className="pl-9"
          />
        </div>
      </div>

      <div
        className="mt-4 w-full min-w-0 overflow-x-auto rounded-xl border bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        role="region"
        aria-label="Members table — scroll horizontally to see all columns"
        tabIndex={0}
      >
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
              {(listQuery.error as Error)?.message ?? "Failed to load members"}
            </p>
            <Button size="sm" variant="outline" onClick={() => listQuery.refetch()}>
              Retry
            </Button>
          </div>
        ) : items.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-2 py-16 text-center">
            <Users className="h-8 w-8 text-muted-foreground" />
            <p className="text-sm text-muted-foreground">No members found</p>
          </div>
        ) : (
          <table className="w-full min-w-[960px] text-sm [&_th]:whitespace-nowrap [&_td]:break-words">
            <thead>
              <tr className="border-b bg-muted/30">
                <th className="px-4 py-3 text-left font-semibold text-foreground/70 w-12">SN</th>
                <th className="px-4 py-3 text-left font-semibold text-foreground/70">Full Name</th>
                <th className="px-4 py-3 text-left font-semibold text-foreground/70">Member ID</th>
                <th className="px-4 py-3 text-left font-semibold text-foreground/70">Joined</th>
                <th className="px-4 py-3 text-left font-semibold text-foreground/70">
                  Phone Number
                </th>
                <th className="px-4 py-3 text-left font-semibold text-foreground/70">
                  Email Address
                </th>
                <th className="px-4 py-3 text-left font-semibold text-foreground/70">Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map((m, i) => (
                <tr key={m.id} className="border-b last:border-0 hover:bg-muted/20">
                  <td className="px-4 py-3 text-muted-foreground">{(page - 1) * limit + i + 1}</td>
                  <td className="px-4 py-3">{m.fullName}</td>
                  <td className="px-4 py-3 text-muted-foreground">{m.memberId ?? m.id}</td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {formatDate(m.createdAt ?? m.created_at)}
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">{m.phoneNumber ?? "—"}</td>
                  <td className="px-4 py-3 text-muted-foreground">{m.emailAddress ?? "—"}</td>
                  <td className="px-4 py-3">
                    <button
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"
                      onClick={() => setViewingId(m.id)}
                      title="View"
                    >
                      <Eye className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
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
                    navigate({ search: (prev: SearchState) => ({ ...prev, page: page - 1 }) });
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
                        navigate({ search: (prev: SearchState) => ({ ...prev, page: p }) });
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
                    navigate({ search: (prev: SearchState) => ({ ...prev, page: page + 1 }) });
                }}
                className={page >= totalPages ? "pointer-events-none opacity-50" : "cursor-pointer"}
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      )}

      <Dialog open={!!viewingId} onOpenChange={(open) => !open && setViewingId(null)}>
        <DialogContent className="max-w-2xl h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Member Details</DialogTitle>
            <DialogDescription>Full profile information</DialogDescription>
          </DialogHeader>
          {viewQuery.isLoading ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
            </div>
          ) : viewQuery.isError ? (
            <p className="text-sm text-destructive">{(viewQuery.error as Error)?.message}</p>
          ) : viewing ? (
            <div className="space-y-6 text-sm">
              <section>
                <h4 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Personal
                </h4>
                <div className="mt-3 grid grid-cols-2 gap-4">
                  <Field label="Full Name" value={viewing.fullName} />
                  <Field label="Member ID" value={viewing.memberId ?? viewing.id} />
                  <Field label="Gender" value={viewing.gender} />
                  <Field label="Date of Birth" value={formatDate(viewing.dateOfBirth)} />
                  <Field label="Marital Status" value={viewing.maritalStatus} />
                  <Field label="Occupation" value={viewing.occupation} />
                  <Field
                    label="Highest Qualification"
                    value={viewing.highestEducationalQualification}
                    className="col-span-2"
                  />
                </div>
              </section>
              <section>
                <h4 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Contact
                </h4>
                <div className="mt-3 grid grid-cols-2 gap-4">
                  <Field label="Phone Number" value={viewing.phoneNumber} />
                  <Field label="Email Address" value={viewing.emailAddress} />
                  <Field
                    label="Residential Address"
                    value={viewing.residentialAddress}
                    className="col-span-2"
                  />
                </div>
              </section>
              <section>
                <h4 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Emergency Contact
                </h4>
                <div className="mt-3 grid grid-cols-2 gap-4">
                  <Field label="Full Name" value={viewing.emergencyContactFullName} />
                  <Field label="Relationship" value={viewing.emergencyContactRelationship} />
                  <Field
                    label="Phone Number"
                    value={viewing.emergencyContactPhoneNumber}
                    className="col-span-2"
                  />
                </div>
              </section>
              <p className="text-xs text-muted-foreground">
                Joined {formatDate(viewing.createdAt ?? viewing.created_at)}
              </p>
            </div>
          ) : null}
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
}

function Field({
  label,
  value,
  className = "",
}: {
  label: string;
  value?: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <p className="text-xs font-medium text-muted-foreground">{label}</p>
      <p className="mt-0.5 break-words">{value || "—"}</p>
    </div>
  );
}
