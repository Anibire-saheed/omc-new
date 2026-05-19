import { createFileRoute, Link } from "@tanstack/react-router";
import { PageBanner, SiteLayout } from "@/components/site/SiteLayout";
import { Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/membership")({
  component: MembershipPage,
  head: () => ({ meta: [{ title: "Become a Member — OMC Portal" }] }),
});

function MembershipPage() {
  return (
    <SiteLayout>
      <PageBanner icon={<Users className="h-6 w-6" />} title="Become a Member" subtitle="Join the Omole Community Mosque family and support our shared mission." />
      <section className="mx-auto max-w-2xl px-6 py-12">
        <form className="space-y-5 rounded-2xl bg-brand-cream p-6 md:p-8">
          <div className="grid gap-5 md:grid-cols-2">
            <div><Label>First Name</Label><Input className="mt-2 bg-background" /></div>
            <div><Label>Last Name</Label><Input className="mt-2 bg-background" /></div>
          </div>
          <div><Label>Email</Label><Input type="email" className="mt-2 bg-background" /></div>
          <div><Label>Phone</Label><Input className="mt-2 bg-background" /></div>
          <Button className="w-full">Submit application</Button>
          <p className="text-center text-xs text-muted-foreground">
            Already a member? <Link to="/donate" hash="membership" className="text-primary underline">Pay your dues</Link>.
          </p>
        </form>
      </section>
    </SiteLayout>
  );
}
