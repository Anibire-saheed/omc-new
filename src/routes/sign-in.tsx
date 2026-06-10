import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { login } from "@/lib/api";
import { setToken } from "@/lib/auth";

export const Route = createFileRoute("/sign-in")({
  component: AdminSignInPage,
  head: () => ({ meta: [{ title: "Admin Sign In — OMC Portal" }] }),
});

function AdminSignInPage() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!username.trim() || !password.trim()) {
      toast.error("Please enter your username and password.");
      return;
    }

    setLoading(true);
    try {
      const { ok, data } = await login(username.trim(), password);

      if (ok) {
        if (data.data?.accessToken) setToken(data.data.accessToken);
        toast.success(data.message ?? "Login successful");
        navigate({ to: "/admin" });
      } else {
        toast.error(data.message ?? "Invalid username or password");
      }
    } catch {
      toast.error("Unable to connect to the server. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <SiteLayout>
      <div className="flex flex-1 items-center justify-center px-4 py-24">
        <div className="w-full max-w-md rounded-2xl bg-card p-8 shadow-sm">
          <h1 className="text-lg font-bold text-brand-brown">Admin Portal Sign In</h1>
          <p className="mt-0.5 text-sm text-muted-foreground">Omole Community Mosque</p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div className="space-y-1.5">
              <Label htmlFor="username">Username:</Label>
              <Input
                id="username"
                type="text"
                placeholder="admin"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                disabled={loading}
                required
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="password">Password:</Label>
              <Input
                id="password"
                type="password"
                placeholder="···"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={loading}
                required
              />
            </div>

            <Button type="submit" disabled={loading} className="mt-2">
              {loading ? "Signing in…" : "Sign In"}
            </Button>
          </form>
        </div>
      </div>
    </SiteLayout>
  );
}
