import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { RiLoader4Line } from "@remixicon/react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { login } from "@/lib/api";
import { setToken } from "@/lib/auth";

import { signInSchema, type SignInValues } from "@/validations/sign-in";

export const Route = createFileRoute("/sign-in")({
  component: AdminSignInPage,
  head: () => ({ meta: [{ title: "Admin Sign In — OMC Portal" }] }),
});

function AdminSignInPage() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting: loading },
  } = useForm<SignInValues>({
    resolver: zodResolver(signInSchema),
    defaultValues: { username: "", password: "" },
  });

  async function onSubmit({ username, password }: SignInValues) {
    try {
      const { ok, data } = await login(username, password);

      if (ok) {
        if (data.data?.accessToken) setToken(data.data.accessToken);
        toast.success(data.message ?? "Login successful");
        navigate({ to: "/admin" });
      } else {
        toast.error(data.message ?? "Invalid username or password");
      }
    } catch {
      toast.error("Unable to connect to the server. Please try again.");
    }
  }

  return (
    <SiteLayout>
      <div className="flex flex-1 items-center justify-center px-4 py-24">
        <div className="w-full max-w-md rounded-2xl bg-card p-8 shadow-sm">
          <h1 className="text-lg font-bold text-brand-brown">Admin Portal Sign In</h1>
          <p className="mt-0.5 text-sm text-muted-foreground">Omole Community Mosque</p>

          <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-8 space-y-5">
            <div className="space-y-1.5">
              <Label htmlFor="username">Username:</Label>
              <Input
                id="username"
                type="text"
                placeholder="admin"
                {...register("username")}
                autoComplete="username"
                aria-invalid={!!errors.username}
                aria-describedby={errors.username ? "username-error" : undefined}
                disabled={loading}
                required
              />
              {errors.username && (
                <p id="username-error" role="alert" className="text-sm text-destructive">
                  {errors.username.message}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="password">Password:</Label>
              <Input
                id="password"
                type="password"
                placeholder="···"
                {...register("password")}
                autoComplete="current-password"
                aria-invalid={!!errors.password}
                aria-describedby={errors.password ? "password-error" : undefined}
                disabled={loading}
                required
              />
              {errors.password && (
                <p id="password-error" role="alert" className="text-sm text-destructive">
                  {errors.password.message}
                </p>
              )}
            </div>

            <Button type="submit" disabled={loading} aria-busy={loading} className="mt-2 min-w-24">
              {loading ? (
                <>
                  <RiLoader4Line className="h-4 w-4 animate-spin" aria-hidden="true" />
                  <span className="sr-only">Signing in…</span>
                </>
              ) : "Sign In"}
            </Button>
          </form>
        </div>
      </div>
    </SiteLayout>
  );
}
