import type { Metadata } from "next";
import RegisterForm from "@/components/auth/RegisterForm";

export const metadata: Metadata = {
  title: "Register",
  description: "Create a Next RTK Shop account.", robots: { index: false, follow: false },
};

export default function RegisterPage() {
  return <RegisterForm />;
}
