import { Link } from "@inertiajs/react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Mail, MapPin, Phone, SquarePen, User as UserIcon } from "lucide-react";
import { User } from "@/types";



interface ProfilePageProps {
    user: User;
    isOwner?: boolean;
}

export default function ProfilePage({
    user,
    isOwner = true,
}: ProfilePageProps) {
    return (
        <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 p-4 md:p-6">
            <ProfileCard user={user} isOwner={isOwner} />

            <ProfileContent username={user.username} />
        </div>
    );
}


interface ProfileCardProps {
    user: User;
    isOwner?: boolean;
}
export function ProfileCard({
    user,
    isOwner = false,
}: ProfileCardProps) {
    const profile = user.profile;

    const initials =
        profile?.fullname
            ?.split(" ")
            .map((word) => word[0])
            .join("")
            .slice(0, 2)
            .toUpperCase() ?? "U";

    return (
        <Card className="overflow-hidden rounded-xl border bg-background py-0 shadow-none">
            <div className="h-32 bg-linear-to-b from-muted/80 to-background" />

            <CardContent className="-mt-14 flex flex-col gap-6 p-6">
                <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                    <div className="flex flex-col items-center gap-4 md:flex-row md:items-end">
                        <Avatar className="h-28 w-28 rounded-2xl border border-background shadow-sm">
                            <AvatarImage src={profile?.avatar ?? undefined} />
                            <AvatarFallback className="rounded-2xl text-2xl">
                                {initials}
                            </AvatarFallback>
                        </Avatar>

                        <div className="space-y-2 text-center md:text-left">
                            <h1 className="text-3xl font-semibold tracking-tight">
                                {profile?.fullname}
                            </h1>

                            <div className="flex flex-wrap justify-center gap-2 md:justify-start">
                                <Badge variant="secondary">@{user.username}</Badge>

                                <Badge variant="outline">{user.email}</Badge>
                            </div>
                        </div>
                    </div>

                    {isOwner && (
                        <Button asChild >
                            <Link href={route("profile.edit")}>
                                <SquarePen className="size-4" />
                                Edit Profile
                            </Link>
                        </Button>
                    )}
                </div>

                <Separator />

                <div className="grid gap-4 md:grid-cols-2">
                    <InfoCard
                        icon={<UserIcon className="size-4" />}
                        label="Username"
                        value={user.username}
                    />

                    <InfoCard
                        icon={<MapPin className="size-4" />}
                        label="Location"
                        value={profile?.location}
                    />

                    <InfoCard
                        icon={<Phone className="size-4" />}
                        label="Mobile Number"
                        value={profile?.mobile_number}
                    />

                    <InfoCard
                        icon={<Mail className="size-4" />}
                        label="Alternative Email"
                        value={profile?.alternative_email}
                    />
                </div>
            </CardContent>
        </Card>
    );
}

interface InfoCardProps {
    icon: React.ReactNode;
    label: string;
    value?: string | null;
}

function InfoCard({ icon, label, value }: InfoCardProps) {
    return (
        <div className="rounded-lg border bg-card p-4 transition-colors hover:bg-muted/40">
            <div className="mb-3 flex items-center gap-2 text-muted-foreground">
                {icon}
                <span className="text-sm">{label}</span>
            </div>

            <p className="break-all text-sm font-medium">
                {value || (
                    <span className="text-muted-foreground">Not provided</span>
                )}
            </p>
        </div>
    );
}

interface Props {
    username: string;
}

export function ProfileContent({
    username,
}: Props) {
    return (
        <Card className="border border-dashed bg-background shadow-none">
            <CardContent className="flex min-h-112 flex-col items-center justify-center p-8 text-center">
                <div className="mb-6 rounded-xl border bg-muted/40 p-6">
                    <UserIcon className="size-10 text-muted-foreground" />
                </div>

                <h2 className="text-xl font-semibold tracking-tight">
                    {username}'s Content
                </h2>

                <p className="mt-2 max-w-md text-sm text-muted-foreground">
                    Nothing has been published yet. Content shared by this user will appear
                    here.
                </p>
            </CardContent>
        </Card>
    );
}