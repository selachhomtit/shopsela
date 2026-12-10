import type { Metadata } from "next";
import LoginForm from "@/components/auth/LoginForm";

export const metadata: Metadata = {
  title: "Login",
  description: "Log in with email, Google or GitHub.", robots: { index: false, follow: false },
};

export default function LoginPage() {
  return <LoginForm />;
}
