import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RiLoader4Line as Loader2 } from "@remixicon/react";

export interface AnnouncementFormValues {
  title: string;
  content: string;
}

interface AnnouncementFormProps {
  initialValues?: Partial<AnnouncementFormValues>;
  submitting?: boolean;
  submitLabel?: string;
  onSubmit: (values: AnnouncementFormValues) => void;
  onCancel?: () => void;
}

export function AnnouncementForm({
  initialValues,
  submitting = false,
  submitLabel = "Save",
  onSubmit,
  onCancel,
}: AnnouncementFormProps) {
  const [title, setTitle] = useState(initialValues?.title ?? "");
  const [content, setContent] = useState(initialValues?.content ?? "");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    onSubmit({ title: title.trim(), content: content.trim() });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 mt-2">
      <div className="space-y-1.5">
        <Label htmlFor="ann-title">Title</Label>
        <Input
          id="ann-title"
          placeholder="Announcement title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          disabled={submitting}
          required
          maxLength={200}
        />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="ann-content">Content</Label>
        <Textarea
          id="ann-content"
          placeholder="Write your announcement here…"
          rows={6}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          disabled={submitting}
          required
          maxLength={5000}
        />
      </div>
      <div className="flex justify-end gap-2 pt-1">
        {onCancel && (
          <Button type="button" variant="outline" onClick={onCancel} disabled={submitting}>
            Cancel
          </Button>
        )}
        <Button type="submit" disabled={submitting || !title.trim() || !content.trim()}>
          {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
          {submitting ? "Saving…" : submitLabel}
        </Button>
      </div>
    </form>
  );
}
