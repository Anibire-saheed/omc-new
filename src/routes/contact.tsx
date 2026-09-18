import { createFileRoute } from "@tanstack/react-router";
import { Send, Twitter, Facebook, Youtube } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { PageBanner, SiteLayout } from "@/components/site/SiteLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { sendMessage } from "@/lib/api";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () => ({
    meta: [
      { title: "Contact Us — OMC Portal" },
      { name: "description", content: "Get in touch with Omole Community Mosque." },
    ],
  }),
});

function ContactPage() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const update = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.firstName || !form.lastName || !form.email || !form.phone || !form.message) {
      toast.error("Please fill in all fields");
      return;
    }
    setSubmitting(true);
    try {
      const { ok, data } = await sendMessage(form);
      const msg = data.message ?? (ok ? "Message sent" : "Failed to send message");
      if (ok) {
        toast.success(msg);
        setForm({ firstName: "", lastName: "", email: "", phone: "", message: "" });
      } else {
        toast.error(msg);
      }
    } catch (err) {
      toast.error((err as Error).message ?? "Failed to send message");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <SiteLayout>
      <section className="mx-auto max-w-5xl px-6 py-12">
        <div className="mb-8">
        <h1 className="font-display text-4xl font-bold text-brand-brown">Get In Touch</h1>
        <p className="mt-2 text-brand-brown/80 md:w-1/2">
          Have questions or need assistance? We're here to help. Reach out to us through any of the channels below.
        </p>
        </div>

        <div className="rounded-2xl bg-card p-6 md:p-8">
          <p className="text-lg font-bold">Send Us A Message</p>
          <form onSubmit={onSubmit} className="mt-6 grid gap-5 md:grid-cols-2">
            <div>
              <Label>First Name:</Label>
              <Input value={form.firstName} onChange={update("firstName")} placeholder="Ahmed" className="mt-2 bg-background" />
            </div>
            <div>
              <Label>Last Name</Label>
              <Input value={form.lastName} onChange={update("lastName")} placeholder="Musa" className="mt-2 bg-background" />
            </div>
            <div>
              <Label>Email Address</Label>
              <Input type="email" value={form.email} onChange={update("email")} placeholder="musaahmed@gmail.com" className="mt-2 bg-background" />
            </div>
            <div>
              <Label>Phone Number</Label>
              <Input value={form.phone} onChange={update("phone")} placeholder="07023526514" className="mt-2 bg-background" />
            </div>
            <div className="md:col-span-2">
              <Label>Your message</Label>
              <Textarea value={form.message} onChange={update("message")} placeholder="Start typing ..." rows={5} className="mt-2 bg-background" />
            </div>
            <div className="md:col-span-2">
              <Button type="submit" disabled={submitting}>
                {submitting ? "Sending..." : "Send Message"}
              </Button>
            </div>
          </form>
          <div className="mt-8">
            <h3 className="font-bold">Connect With Us</h3>
            <div className="mt-3 flex gap-3">
              {[Twitter, Facebook, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="flex h-11 w-11 items-center justify-center rounded-md border text-primary hover:bg-accent">
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl bg-card p-6">
            <h3 className="font-bold">Contact Information</h3>
            <div className="mt-4 space-y-4 text-sm">
              <div><p className="font-semibold">Physical Address</p><p className="text-muted-foreground">123 Omole Phase 1, Ikeja, Lagos</p></div>
              <div><p className="font-semibold">Phone Number</p><p className="text-muted-foreground">+234 803 456 7890, +234 805 123 4567</p></div>
              <div><p className="font-semibold">Email Address</p><p className="text-muted-foreground">info@omolemasjid.org, admin@omolemasjid.org</p></div>
            </div>
          </div>
          <div className="overflow-hidden rounded-2xl bg-card">
            <iframe
              title="Mosque location"
              src="https://www.google.com/maps?q=Omole+Phase+1+Ikeja+Lagos&output=embed"
              className="h-56 w-full border-0"
              loading="lazy"
            />
            <div className="p-6">
              <p className="font-bold">Visit Us</p>
              <p className="mt-2 text-sm text-muted-foreground">
                We welcome visitors during our open hours. Join us for prayers, events, or just to learn more about our community
              </p>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
