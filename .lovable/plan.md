# Announcements Management Module

Wire the admin Announcements page to the live `omc.msgly.ng/api/v1/announcements` API with full CRUD, search, and server-side pagination. All requests reuse the existing JWT bearer flow from `src/lib/auth.ts` + `src/lib/api.ts`.

## 1. API layer (`src/lib/api.ts`)

Extend the existing `authFetch` helper with typed announcement calls:

- `listAnnouncements({ page, limit, search })` → `GET /announcements?page=&limit=&search=`
- `getAnnouncement(id)` → `GET /announcements/{id}`
- `updateAnnouncement(id, { title, content })` → `PATCH /announcements/{id}`
- `deleteAnnouncement(id)` → `DELETE /announcements/{id}`
- Keep existing `createAnnouncement(title, content)`.

Each returns `{ ok, status, data }` so callers can surface `data.message` verbatim in toasts (success and error).

Add a shared `Announcement` type: `{ id, title, content, createdAt? }` plus a paginated response shape (`items`/`data` + `total`/`totalPages`/`page`/`limit` — tolerant of common backend shapes).

## 2. Reusable form component

`src/components/site/AnnouncementForm.tsx` — a single form used by both Create and Edit:

- Props: `initialValues?`, `onSubmit(values)`, `submitting`, `submitLabel`.
- Fields: Title (`Input`), Content (`Textarea`), client-side required validation.
- Rendered inside the existing `Dialog` in both create and edit flows.

## 3. Admin Announcements page (`src/routes/admin/announcements.tsx`)

Replace the current hard-coded list with live data using TanStack Query.

### URL-driven state (search params)
- `page` (default 1), `limit` (default 10), `search` (default "") via `validateSearch` + `Route.useSearch()`.
- Search input is debounced (~350ms) and writes to the `search` param, resetting `page` to 1.

### Query
- `queryOptions(["announcements", { page, limit, search }])` calling `listAnnouncements`.
- `useQuery` with `keepPreviousData` for smooth pagination.
- Loading → skeleton rows in the table.
- Error → inline error card with the exact API `message` and a Retry button (`refetch`).
- Empty (no items) → empty-state row with icon + message; if `search` is set, message reflects "No results for …".

### Table (reuses existing table markup styling)
Columns: SN · Title · Content (truncated with `line-clamp-2` and title tooltip) · Created Date (formatted if present, "—" otherwise) · Actions.

Actions per row: View (eye), Edit (pencil), Delete (trash).

### Pagination
Use existing `@/components/ui/pagination`. Previous / numbered pages / Next, driven by API `totalPages` (fallback to computed from `total`/`limit`). Disabled states while fetching.

### Create flow
"Create New Announcement" button opens the Dialog with `AnnouncementForm` (empty). On submit → `createAnnouncement` mutation → toast `data.message` (verbatim) on both success and error → on success invalidate `["announcements"]` and close modal.

### Edit flow
Clicking Edit opens the same Dialog in edit mode. Fetch fresh detail via `getAnnouncement(id)` (spinner inside dialog) then render form. Submit → `updateAnnouncement` mutation → toast `data.message` → invalidate list → close.

### View flow
Clicking View opens a read-only Dialog: fetches `getAnnouncement(id)`, shows title, created date, and full content. Loading spinner + error state with API message.

### Delete flow
Uses `AlertDialog` for confirmation ("Delete this announcement? This cannot be undone."). Confirm → `deleteAnnouncement` mutation with row-level loading state on the trash icon → toast `data.message` → invalidate list.

### Shared behavior
- All mutations use `useMutation`; buttons disabled + spinner while `isPending`.
- All success/error toasts show the exact `data.message` from the API; fallback string only if the backend omits it.
- 401 responses clear the token and redirect to `/sign-in` (guard inside `authFetch` or per-call handling).

## 4. Files touched
- `src/lib/api.ts` — add list/get/update/delete + types.
- `src/components/site/AnnouncementForm.tsx` — new reusable form.
- `src/routes/admin/announcements.tsx` — rewrite to use live data, search, pagination, view/edit/delete dialogs.

No other admin routes, styling tokens, or layout components change.
