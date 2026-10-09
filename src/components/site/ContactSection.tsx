import {
  RiTwitterXLine as Twitter,
  RiFacebookCircleFill as Facebook,
  RiYoutubeFill as Youtube,
} from "@remixicon/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactSchema, type ContactValues } from "@/validations/contact";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { sendMessage } from "@/lib/api";

export function ContactSection() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting: submitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { firstName: "", lastName: "", email: "", phone: "", message: "" },
  });

  async function onSubmit(form: ContactValues) {
    try {
      const { ok, data } = await sendMessage(form);
      const msg = data.message ?? (ok ? "Message sent" : "Failed to send message");
      if (ok) {
        toast.success(msg);
        reset();
      } else {
        toast.error(msg);
      }
    } catch (err) {
      toast.error((err as Error).message ?? "Failed to send message");
    }
  }

  return (
    <section
      id="contact"
      tabIndex={-1}
      aria-labelledby="contact-heading"
      className="mx-auto max-w-7xl scroll-mt-8 px-6 py-12"
    >
      <div className="mb-8">
        <h2 id="contact-heading" className="home-feature-heading font-bold text-brand-brown">
          Get In Touch
        </h2>
        <p className="mt-2 text-brand-brown/80 md:w-1/2">
          Have questions or need assistance? We're here to help. Reach out to us through any of the
          channels below.
        </p>
      </div>

      <div className="rounded-2xl bg-card p-6 md:p-8">
        <p className="text-lg font-bold">Send Us A Message</p>
        <form
          noValidate
          onSubmit={handleSubmit(onSubmit)}
          className="mt-6 grid gap-5 md:grid-cols-2"
        >
          <div>
            <Label htmlFor="contact-firstName">First Name:</Label>
            <Input
              id="contact-firstName"
              required
              {...register("firstName")}
              disabled={submitting}
              aria-invalid={!!errors.firstName}
              aria-describedby={errors.firstName ? "contact-firstName-error" : undefined}
              placeholder="Ahmed"
              className="mt-2 bg-background"
            />
            {errors.firstName && (
              <p
                id="contact-firstName-error"
                role="alert"
                className="mt-1 text-sm text-destructive"
              >
                {errors.firstName.message}
              </p>
            )}
          </div>
          <div>
            <Label htmlFor="contact-lastName">Last Name</Label>
            <Input
              id="contact-lastName"
              required
              {...register("lastName")}
              disabled={submitting}
              aria-invalid={!!errors.lastName}
              aria-describedby={errors.lastName ? "contact-lastName-error" : undefined}
              placeholder="Musa"
              className="mt-2 bg-background"
            />
            {errors.lastName && (
              <p id="contact-lastName-error" role="alert" className="mt-1 text-sm text-destructive">
                {errors.lastName.message}
              </p>
            )}
          </div>
          <div>
            <Label htmlFor="contact-email">Email Address</Label>
            <Input
              type="email"
              id="contact-email"
              required
              {...register("email")}
              disabled={submitting}
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "contact-email-error" : undefined}
              placeholder="musaahmed@gmail.com"
              className="mt-2 bg-background"
            />
            {errors.email && (
              <p id="contact-email-error" role="alert" className="mt-1 text-sm text-destructive">
                {errors.email.message}
              </p>
            )}
          </div>
          <div>
            <Label htmlFor="contact-phone">Phone Number</Label>
            <Input
              type="tel"
              id="contact-phone"
              required
              {...register("phone")}
              disabled={submitting}
              aria-invalid={!!errors.phone}
              aria-describedby={errors.phone ? "contact-phone-error" : undefined}
              placeholder="07023526514"
              className="mt-2 bg-background"
            />
            {errors.phone && (
              <p id="contact-phone-error" role="alert" className="mt-1 text-sm text-destructive">
                {errors.phone.message}
              </p>
            )}
          </div>
          <div className="md:col-span-2">
            <Label htmlFor="contact-message">Your message</Label>
            <Textarea
              id="contact-message"
              required
              {...register("message")}
              disabled={submitting}
              aria-invalid={!!errors.message}
              aria-describedby={errors.message ? "contact-message-error" : undefined}
              placeholder="Start typing ..."
              rows={5}
              className="mt-2 bg-background"
            />
            {errors.message && (
              <p id="contact-message-error" role="alert" className="mt-1 text-sm text-destructive">
                {errors.message.message}
              </p>
            )}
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
            {/* {[Twitter, Facebook, Youtube].map((Icon, i) => ( */}
            {/* <a
              href="https://www.youtube.com/@Omole1MuslimCommunity"
              className="flex h-11 w-11 items-center justify-center rounded-md border text-primary hover:bg-accent"
              target="_blank"
            >
              <Facebook className="h-5 w-5" />
            </a> */}
            <a
              href="https://www.youtube.com/@Omole1MuslimCommunity"
              className="flex h-11 w-11 items-center justify-center rounded-md border text-primary hover:bg-accent"
              target="_blank"
            >
              <Youtube className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl bg-card p-6">
          <h3 className="font-bold">Contact Information.</h3>
          <div className="mt-4 space-y-4 text-sm">
            <div>
              <p className="font-semibold">Physical Address:</p>
              <p className="text-muted-foreground">
                No. 74, Adeyemo Akaopo Street, Omole Estate Phase 1, Ikeja, Lagos.
              </p>
            </div>
            <div>
              <p className="font-semibold">Phone Number:</p>
              <p className="text-muted-foreground">08026661945</p>
            </div>
            <div>
              <p className="font-semibold">Email Address:</p>
              <p className="text-muted-foreground">omuscom2015@gmail.com</p>
            </div>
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
            <p className="font-bold">Visit Us:</p>
            <p className="mt-2 text-sm text-muted-foreground">
              We welcome visitors during our open hours. Join us for prayers, events, or just to
              learn more about our community
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
