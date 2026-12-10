import type { Metadata } from "next";
import ProfileCard from "@/components/auth/ProfileCard";

export const metadata: Metadata = {
  title: "Profile",
  description: "Your account page.", robots: { index: false, follow: false },
};

export default function ProfilePage() {
  return <ProfileCard />;
}
