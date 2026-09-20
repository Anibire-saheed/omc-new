import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RiLoader4Line as Loader2 } from "@remixicon/react";

export interface MediaFormValues {
  title: string;
  youtubeUrl: string;
  description: string;
}

interface MediaFormProps {
  initialValues?: Partial<MediaFormValues>;
  submitting?: boolean;
  submitLabel?: string;
  onSubmit: (values: MediaFormValues) => void;
  onCancel?: () => void;
}

const YT_REGEX = /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be)\/.+/i;

export function MediaForm({
  initialValues,
  submitting = false,
  submitLabel = "Save",
  onSubmit,
  onCancel,
}: MediaFormProps) {
  const [title, setTitle] = useState(initialValues?.title ?? "");
  const [youtubeUrl, setYoutubeUrl] = useState(initialValues?.youtubeUrl ?? "");
  const [description, setDescription] = useState(initialValues?.description ?? "");
  const [urlError, setUrlError] = useState<string | null>(null);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!title.trim() || !youtubeUrl.trim()) return;
    if (!YT_REGEX.test(youtubeUrl.trim())) {
      setUrlError("Enter a valid YouTube URL");
      return;
    }
    setUrlError(null);
    onSubmit({
      title: title.trim(),
      youtubeUrl: youtubeUrl.trim(),
      description: description.trim(),
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 mt-2">
      <div className="space-y-1.5">
        <Label htmlFor="media-title">Title</Label>
        <Input
          id="media-title"
          placeholder="Media title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          disabled={submitting}
          required
          maxLength={200}
        />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="media-url">YouTube URL</Label>
        <Input
          id="media-url"
          type="url"
          placeholder="https://www.youtube.com/watch?v=…"
          value={youtubeUrl}
          onChange={(e) => {
            setYoutubeUrl(e.target.value);
            if (urlError) setUrlError(null);
          }}
          disabled={submitting}
          required
        />
        {urlError && <p className="text-xs text-destructive">{urlError}</p>}
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="media-desc">Description</Label>
        <Textarea
          id="media-desc"
          placeholder="Short description…"
          rows={4}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          disabled={submitting}
          maxLength={2000}
        />
      </div>
      <div className="flex justify-end gap-2 pt-1">
        {onCancel && (
          <Button type="button" variant="outline" onClick={onCancel} disabled={submitting}>
            Cancel
          </Button>
        )}
        <Button type="submit" disabled={submitting || !title.trim() || !youtubeUrl.trim()}>
          {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
          {submitting ? "Saving…" : submitLabel}
        </Button>
      </div>
    </form>
  );
}
