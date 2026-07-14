import ProfilePage from "@/components/profile-card";
import AppLayout from "@/layouts/app-layout";
import { BreadcrumbItem, User } from "@/types";
import { Head, usePage } from "@inertiajs/react";

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: "Profile",
        href: "/profile",
    },
];

export default function PublicProfile() {
    const { user } = usePage<{
        user: User;
    }>().props;

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={user.profile?.fullname} />

            <ProfilePage user={user} />
        </AppLayout>
    );
}