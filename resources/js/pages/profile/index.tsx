import ProfilePage from "@/components/profile-card";
import AppLayout from "@/layouts/app-layout";
import { BreadcrumbItem, SharedData } from "@/types";
import { Head, usePage } from "@inertiajs/react";

const breadcrumbs: BreadcrumbItem[] = [
  {
    title: "Profile",
    href: "/profile",
  },
];

export default function ProfileSection() {
  const { auth } = usePage<SharedData>().props;
  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <Head title="Profile" />

      <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 p-4 md:p-6">
        <ProfilePage user={auth.user} isOwner />
      </div>
    </AppLayout>
  );
}

