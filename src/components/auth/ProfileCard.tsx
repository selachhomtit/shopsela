"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";

export default function ProfileCard() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  // not logged in -> go to the login page
  React.useEffect(() => {
    if (!isPending && !session) router.replace("/login");
  }, [isPending, session, router]);

  if (isPending || !session) {
    return (
      <main className="flex min-h-[calc(100vh-3.5rem)] items-center justify-center">
        <p className="text-muted-foreground">Loading ...</p>
      </main>
    );
  }

  const { user } = session;

  return (
    <main className="flex min-h-[calc(100vh-3.5rem)] items-center justify-center p-4">
      <div className="w-full max-w-sm space-y-4 rounded-xl border bg-card p-6 text-center shadow-sm">
        {user.image && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={user.image}
            alt={user.name}
            referrerPolicy="no-referrer"
            className="mx-auto size-20 rounded-full border object-cover"
          />
        )}
        <div>
          <h1 className="text-xl font-semibold">{user.name}</h1>
          <p className="text-sm text-muted-foreground">{user.email}</p>
        </div>
        <Button
          variant="outline"
          className="w-full"
          onClick={() =>
            authClient.signOut({
              fetchOptions: { onSuccess: () => router.push("/login") },
            })
          }
        >
          Sign out
        </Button>
      </div>
    </main>
  );
}
