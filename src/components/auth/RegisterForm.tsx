"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import AuthCard, { Divider, Field, PasswordField } from "./AuthCard";
import SocialButtons from "./SocialButtons";

export default function RegisterForm() {
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const [error, setError] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState(false);

  React.useEffect(() => {
    if (session) router.replace("/profile");
  }, [session, router]);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    const form = new FormData(e.currentTarget);
    const password = String(form.get("password"));

    if (password !== String(form.get("confirmPassword"))) {
      setError("Passwords do not match");
      return;
    }

    setLoading(true);
    const { error } = await authClient.signUp.email({
      name: String(form.get("name")),
      email: String(form.get("email")),
      password,
    });
    setLoading(false);

    if (error) {
      setError(error.message ?? "Registration failed");
      return;
    }
    // the new user is signed in automatically
    router.push("/profile");
  };

  return (
    <AuthCard
      title="Create an account"
      description="Register to get started"
      footer={
        <>
          Already have an account?{" "}
          <Link href="/login" className="font-medium text-foreground underline">
            Login
          </Link>
        </>
      }
    >
      <SocialButtons onError={setError} />
      <Divider />
      <form onSubmit={onSubmit} className="space-y-4">
        <Field id="name" label="Name" placeholder="Your name" required />
        <Field id="email" label="Email" type="email" placeholder="you@example.com" required />
        <PasswordField id="password" label="Password" placeholder="At least 8 characters" minLength={8} required />
        <PasswordField id="confirmPassword" label="Confirm password" placeholder="Repeat your password" minLength={8} required />
        {error && <p className="text-sm text-destructive">{error}</p>}
        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? "Creating account..." : "Register"}
        </Button>
      </form>
    </AuthCard>
  );
}
