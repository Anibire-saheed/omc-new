import { createFileRoute } from "@tanstack/react-router";
import { Send, Twitter, Facebook, Youtube } from "lucide-react";
import { PageBanner, SiteLayout } from "@/components/site/SiteLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () => ({ meta: [{ title: "Contact Us — OMC Portal" }, { name: "description", content: "Get in touch with Omole Community Mosque." }] }),
});

function ContactPage() {
  return (
    <SiteLayout>
      <PageBanner
        icon={<Send className="h-6 w-6" />}
        title="Get In Touch"
        subtitle="Have questions or need assistance? We're here to help. Reach out to us through any of the channels below."
      />
      <section className="mx-auto max-w-4xl px-6 py-12">
        <div className="rounded-2xl bg-card p-6 md:p-8">
          <h2 className="text-lg font-bold">Send Us A Message</h2>
          <form className="mt-6 grid gap-5 md:grid-cols-2">
            <div><Label>First Name:</Label><Input placeholder="Ahmed" className="mt-2 bg-background" /></div>
            <div><Label>Last Name</Label><Input placeholder="Musa" className="mt-2 bg-background" /></div>
            <div><Label>Email Address</Label><Input type="email" placeholder="musaahmed@gmail.com" className="mt-2 bg-background" /></div>
            <div><Label>Phone Number</Label><Input placeholder="07023526514" className="mt-2 bg-background" /></div>
            <div className="md:col-span-2"><Label>Your message</Label><Textarea placeholder="Start typing ..." rows={5} className="mt-2 bg-background" /></div>
            <div className="md:col-span-2"><Button>Send Message</Button></div>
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
