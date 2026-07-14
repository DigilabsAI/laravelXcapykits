import LogoIcon from "@/components/app-logo-icon";
import { DecorIcon } from "@/components/decor-icon";
import { cn } from "@/lib/utils";
import { Link } from "@inertiajs/react";
import { type PropsWithChildren } from "react";

interface AuthLayoutProps {
    name?: string;
    title?: string;
    description?: string;
}

export default function AuthSimpleLayout({
    children,
    title,
    description,
}: PropsWithChildren<AuthLayoutProps>) {
    return (
        <div className="flex min-h-svh items-center justify-center overflow-hidden bg-background px-6 py-10 md:px-8">
            <div
                className={cn(
                    "relative w-full max-w-sm p-6 md:p-8",
                    "dark:bg-[radial-gradient(50%_80%_at_20%_0%,--theme(--color-foreground/.1),transparent)]"
                )}
            >
                {/* Extended Borders */}
                <div className="absolute -inset-y-6 -left-px w-px bg-border" />
                <div className="absolute -inset-y-6 -right-px w-px bg-border" />
                <div className="absolute -inset-x-6 -top-px h-px bg-border" />
                <div className="absolute -inset-x-6 -bottom-px h-px bg-border" />

                {/* Corner Decorations */}
                <DecorIcon position="top-left" />
                <DecorIcon position="bottom-right" />

                <div className="relative z-10 flex flex-col gap-8">
                    <div className="flex flex-col items-center gap-4">
                        <Link
                            href={route("home")}
                            className="flex flex-col items-center gap-3"
                        >
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-muted/20">
                                <LogoIcon className="size-6 fill-current text-foreground" />
                            </div>

                            <span className="sr-only">{title}</span>
                        </Link>

                        <div className="space-y-2 text-center">
                            <h1 className="text-2xl font-semibold tracking-tight">
                                {title}
                            </h1>

                            <p className="text-sm text-muted-foreground">
                                {description}
                            </p>
                        </div>
                    </div>

                    {children}
                </div>
            </div>
        </div>
    );
}