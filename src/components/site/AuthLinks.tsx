"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

export default function AuthLinks() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  if (isPending) return <div className="h-8 w-28" aria-hidden="true" />;

  if (session) {
    return (
      <div className="flex items-center gap-2">
        <Link
          href="/profile"
          className="max-w-32 truncate rounded-md px-3 py-1.5 text-sm font-medium hover:bg-accent"
        >
          {session.user.name}
        </Link>
        <button
          type="button"
          onClick={() =>
            authClient.signOut({
              fetchOptions: { onSuccess: () => router.push("/login") },
            })
          }
          className="rounded-md border px-3 py-1.5 text-sm font-medium hover:bg-accent"
        >
          Sign out
        </button>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <Link
        href="/login"
        className="rounded-md px-3 py-1.5 text-sm font-medium hover:bg-accent"
      >
        Login
      </Link>
      <Link
        href="/register"
        className="rounded-md bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground hover:opacity-90"
      >
        Register
      </Link>
    </div>
  );
}
