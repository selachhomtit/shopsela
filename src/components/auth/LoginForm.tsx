"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import AuthCard, { Divider, Field, PasswordField } from "./AuthCard";
import SocialButtons from "./SocialButtons";

export default function LoginForm() {
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const [error, setError] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState(false);

  // already logged in -> go to the profile page
  React.useEffect(() => {
    if (session) router.replace("/profile");
  }, [session, router]);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const form = new FormData(e.currentTarget);

    const { error } = await authClient.signIn.email({
      email: String(form.get("email")),
      password: String(form.get("password")),
    });

    setLoading(false);
    if (error) {
      setError(error.message ?? "Login failed");
      return;
    }
    router.push("/profile");
  };

  return (
    <AuthCard
      title="Welcome back"
      description="Login to your account"
      footer={
        <>
          Don&apos;t have an account?{" "}
          <Link href="/register" className="font-medium text-foreground underline">
            Register
          </Link>
        </>
      }
    >
      <SocialButtons onError={setError} />
      <Divider />
      <form onSubmit={onSubmit} className="space-y-4">
        <Field id="email" label="Email" type="email" placeholder="you@example.com" required />
        <PasswordField id="password" label="Password" placeholder="••••••••" required />
        {error && <p className="text-sm text-destructive">{error}</p>}
        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </Button>
      </form>
    </AuthCard>
  );
}
