import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  RiLoader4Line as Loader2,
  RiGroupLine as Users,
  RiCheckboxCircleLine as CheckCircle2,
  RiErrorWarningLine as AlertCircle,
} from "@remixicon/react";
import { PageBanner, SiteLayout } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { registerMember, type RegisterMemberPayload } from "@/lib/api";

export const Route = createFileRoute("/membership")({
  component: MembershipPage,
  head: () => ({ meta: [{ title: "Become a Member — OMC Portal" }] }),
});

type FormState = RegisterMemberPayload;

const initialForm: FormState = {
  fullName: "",
  gender: "",
  dateOfBirth: "",
  maritalStatus: "",
  phoneNumber: "",
  emailAddress: "",
  residentialAddress: "",
  occupation: "",
  highestEducationalQualification: "",
  emergencyContactFullName: "",
  emergencyContactRelationship: "",
  emergencyContactPhoneNumber: "",
};

function MembershipPage() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{ success: boolean; message: string } | null>(null);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const required: (keyof FormState)[] = [
      "fullName",
      "gender",
      "dateOfBirth",
      "maritalStatus",
      "phoneNumber",
      "emailAddress",
      "residentialAddress",
      "occupation",
      "highestEducationalQualification",
      "emergencyContactFullName",
      "emergencyContactRelationship",
      "emergencyContactPhoneNumber",
    ];
    for (const k of required) {
      if (!String(form[k]).trim()) {
        setResult({ success: false, message: "Please fill in all required fields." });
        return;
      }
    }

    setSubmitting(true);
    try {
      const res = await registerMember(form);
      const message =
        res.data?.message ??
        (res.ok ? "Registration submitted successfully." : "Registration failed.");
      setResult({ success: res.ok, message });
      if (res.ok) setForm(initialForm);
    } catch (err) {
      setResult({ success: false, message: (err as Error).message ?? "Something went wrong." });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <SiteLayout>
      <PageBanner
        icon={<Users className="h-6 w-6" />}
        title="Become a Member"
        subtitle="Join the Omole Community Mosque family and support our shared mission."
      />
      <section className="mx-auto max-w-3xl px-6 py-12">
        <form onSubmit={handleSubmit} className="space-y-6 rounded-2xl bg-brand-cream p-6 md:p-8">
          <div>
            <h3 className="text-sm font-semibold text-brand-brown">Personal Information</h3>
            <div className="mt-4 grid gap-5 md:grid-cols-2">
              <div className="md:col-span-2">
                <Label>Full Name</Label>
                <Input
                  className="mt-2 bg-background"
                  value={form.fullName}
                  onChange={(e) => update("fullName", e.target.value)}
                />
              </div>
              <div>
                <Label>Gender</Label>
                <Select value={form.gender} onValueChange={(v) => update("gender", v)}>
                  <SelectTrigger className="mt-2 bg-background">
                    <SelectValue placeholder="Select gender" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Male">Male</SelectItem>
                    <SelectItem value="Female">Female</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Date of Birth</Label>
                <Input
                  type="date"
                  className="mt-2 bg-background"
                  value={form.dateOfBirth}
                  onChange={(e) => update("dateOfBirth", e.target.value)}
                />
              </div>
              <div>
                <Label>Marital Status</Label>
                <Select
                  value={form.maritalStatus}
                  onValueChange={(v) => update("maritalStatus", v)}
                >
                  <SelectTrigger className="mt-2 bg-background">
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Single">Single</SelectItem>
                    <SelectItem value="Married">Married</SelectItem>
                    <SelectItem value="Divorced">Divorced</SelectItem>
                    <SelectItem value="Widowed">Widowed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Phone Number</Label>
                <Input
                  className="mt-2 bg-background"
                  value={form.phoneNumber}
                  onChange={(e) => update("phoneNumber", e.target.value)}
                  placeholder="+234..."
                />
              </div>
              <div className="md:col-span-2">
                <Label>Email Address</Label>
                <Input
                  type="email"
                  className="mt-2 bg-background"
                  value={form.emailAddress}
                  onChange={(e) => update("emailAddress", e.target.value)}
                />
              </div>
              <div className="md:col-span-2">
                <Label>Residential Address</Label>
                <Textarea
                  className="mt-2 bg-background"
                  rows={2}
                  value={form.residentialAddress}
                  onChange={(e) => update("residentialAddress", e.target.value)}
                />
              </div>
              <div>
                <Label>Occupation</Label>
                <Input
                  className="mt-2 bg-background"
                  value={form.occupation}
                  onChange={(e) => update("occupation", e.target.value)}
                />
              </div>
              <div>
                <Label>Highest Educational Qualification</Label>
                <Input
                  className="mt-2 bg-background"
                  value={form.highestEducationalQualification}
                  onChange={(e) => update("highestEducationalQualification", e.target.value)}
                />
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-brand-brown">Emergency Contact</h3>
            <div className="mt-4 grid gap-5 md:grid-cols-2">
              <div>
                <Label>Full Name</Label>
                <Input
                  className="mt-2 bg-background"
                  value={form.emergencyContactFullName}
                  onChange={(e) => update("emergencyContactFullName", e.target.value)}
                />
              </div>
              <div>
                <Label>Relationship</Label>
                <Input
                  className="mt-2 bg-background"
                  value={form.emergencyContactRelationship}
                  onChange={(e) => update("emergencyContactRelationship", e.target.value)}
                />
              </div>
              <div className="md:col-span-2">
                <Label>Phone Number</Label>
                <Input
                  className="mt-2 bg-background"
                  value={form.emergencyContactPhoneNumber}
                  onChange={(e) => update("emergencyContactPhoneNumber", e.target.value)}
                  placeholder="+234..."
                />
              </div>
            </div>
          </div>

          <Button type="submit" disabled={submitting}>
            {submitting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Submitting…
              </>
            ) : (
              "Submit application"
            )}
          </Button>
          <p className="text-center text-xs text-muted-foreground">
            Already a member?{" "}
            <Link to="/donate" hash="membership" className="text-primary underline">
              Pay your dues
            </Link>
            .
          </p>
        </form>
      </section>

      <Dialog open={!!result} onOpenChange={(open) => !open && setResult(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              {result?.success ? (
                <>
                  <CheckCircle2 className="h-5 w-5 text-primary" /> Success
                </>
              ) : (
                <>
                  <AlertCircle className="h-5 w-5 text-destructive" /> Unable to submit
                </>
              )}
            </DialogTitle>
            <DialogDescription className="pt-2 text-foreground">
              {result?.message}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button onClick={() => setResult(null)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </SiteLayout>
  );
}
