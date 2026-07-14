import { CheckIcon, LucideIcon, MonitorIcon, MoonIcon, SunIcon } from "lucide-react";
import { Card, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { ThemeMode, useTheme, useThemeMode } from 'shadcn-theme-switcher';
import { myCustomThemes } from '../../css/custom-themes';
import { cn } from "@/lib/utils";

type Mode = "light" | "dark" | "system";

const COLOR_PALETTE_VARS = [
    "--primary",
    "--secondary",
    "--accent",
    "--muted",
] as const;

const SCHEMES = {
    light: {
        bg: "#fafafa",
        surface: "#ffffff",
        surfaceMuted: "#f4f4f5",
        text: "#0a0a0a",
        textMuted: "#71717a",
        border: "#e4e4e7",
        rail: "#f4f4f5",
        railBorder: "#e4e4e7",
        activeWash: "rgba(0,0,0,0.05)",
    },
    dark: {
        bg: "#0a0a0a",
        surface: "#141416",
        surfaceMuted: "#101012",
        text: "#fafafa",
        textMuted: "#a1a1aa",
        border: "#27272a",
        rail: "#101012",
        railBorder: "#27272a",
        activeWash: "rgba(255,255,255,0.06)",
    },
} as const;

const MODES = [
    {
        id: "light",
        label: "Light",
        icon: SunIcon,
        scheme: "light" as const,
    },
    {
        id: "dark",
        label: "Dark",
        icon: MoonIcon,
        scheme: "dark" as const,
    },
    {
        id: "system",
        label: "System",
        icon: MonitorIcon,
        scheme: "split" as const,
    },
] satisfies {
    id: ThemeMode;
    label: string;
    icon: LucideIcon;
    scheme: "light" | "dark" | "split";
}[];

export function SettingsAppearanceShowcasePage() {
    const { mode, setMode } = useThemeMode();
    const { theme: currentTheme, setTheme } = useTheme();
    const { effectiveMode } = useThemeMode();

    return (
        <div className="min-h-svh bg-background text-foreground">
            <Card className="mx-auto max-w-3xl px-2 md:px-8 py-4 gap-4">
                <CardHeader className="my-4 w-full px-0">
                    <CardTitle className="wrap-break-word">Appearance settings</CardTitle>
                    <CardDescription className="wrap-break-word">
                        Update your account's appearance settings
                    </CardDescription>
                </CardHeader>

                <div className="pt-4 grid grid-cols-1 gap-10 border-t border-border ">
                    <div>
                        <section>
                            <SectionHeader
                                title="Mode"
                                hint="Light, dark, or follow your system."
                            />
                            <div className="mt-4 grid max-w-2xl grid-cols-3 gap-3">
                                {MODES.map(({ id, label, icon: Icon, scheme }) => (
                                    <ModeCard
                                        key={id}
                                        id={id}
                                        label={label}
                                        icon={<Icon className="size-3.5" />}
                                        active={mode === id}
                                        onSelect={setMode}
                                        scheme={scheme}
                                    />
                                ))}
                            </div>
                        </section>

                        <section className="mt-10">
                            <SectionHeader
                                title="Palette"
                                hint="Accent and primary colours."
                            />
                            <div className="mt-4 grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-2 ">
                                {myCustomThemes.map((theme) => (
                                    <button
                                        key={theme.name}
                                        type="button"
                                        onClick={() => setTheme(theme.name)}
                                        aria-pressed={currentTheme === theme.name}
                                        className={cn(
                                            "group relative overflow-hidden flex flex-col items-center gap-2 rounded-xl border p-3 text-center transition-colors",
                                            currentTheme === theme.name
                                                ? "border-foreground/60 bg-foreground/5"
                                                : "border-border/60 bg-background/40 hover:border-border"
                                        )}
                                    >
                                        <div
                                            className={cn("relative flex size-12 items-center justify-center", effectiveMode)}
                                            data-theme={theme.name}
                                        >
                                            <span
                                                className="absolute size-20 rounded-full opacity-40 blur-2xl"
                                                style={{
                                                    background: "radial-gradient(circle, var(--primary) 90%, transparent 100%)",
                                                }}
                                            />

                                            {COLOR_PALETTE_VARS.map((variable, index) => (
                                                <span
                                                    key={variable}
                                                    className="absolute size-6 rounded-full ring-1 ring-foreground"
                                                    style={{
                                                        backgroundColor: `var(${variable})`,
                                                        left: `${index * 10}px`, // Increase spacing (was 8px)
                                                        zIndex: COLOR_PALETTE_VARS.length - index,
                                                    }}
                                                />
                                            ))}
                                        </div>

                                        <div className="space-y-0.5">
                                            <p className="font-medium text-xs">{theme.title}</p>
                                            <p className="line-clamp-2 text-[11px] text-muted-foreground">
                                                {theme.description}
                                            </p>
                                        </div>

                                        {currentTheme === theme.name && (
                                            <CheckIcon className="absolute top-1.5 right-1.5 size-3 opacity-80" />
                                        )}
                                    </button>
                                ))}
                            </div>
                        </section>
                    </div>
                </div>
            </Card>
        </div>
    );
}





function SectionHeader({ title, hint }: { title: string; hint?: string }) {
    return (
        <header>
            <h2 className="font-heading text-base">{title}</h2>
            {hint ? (
                <p className="mt-1 text-muted-foreground text-xs">{hint}</p>
            ) : null}
        </header>
    );
}

function ModeCard({
    id,
    label,
    icon,
    scheme,
    active,
    onSelect,
}: {
    id: Mode;
    label: string;
    icon: React.ReactNode;
    scheme: "light" | "dark" | "split";
    active: boolean;
    onSelect: (m: Mode) => void;
}) {
    return (
        <button
            type="button"
            onClick={() => onSelect(id)}
            aria-pressed={active}
            className={`group flex flex-col gap-3 overflow-hidden rounded-xl border transition-colors ${active
                ? "border-foreground/60 bg-foreground/4"
                : "border-border/60 bg-background/40 hover:border-border"
                }`}
        >
            <ModePreview scheme={scheme} />
            <div className="flex items-center justify-between px-3 pb-3 text-sm">
                <span className="flex items-center gap-2">
                    {icon}
                    {label}
                </span>
                {active ? <CheckIcon className="size-3.5 opacity-80" /> : null}
            </div>
        </button>
    );
}

function ModePreview({ scheme }: { scheme: "light" | "dark" | "split" }) {
    if (scheme === "split") {
        return (
            <div className="relative h-24 w-full">
                <div
                    className="absolute inset-0"
                    style={{ clipPath: "polygon(0 0, 100% 0, 0 100%)" }}
                >
                    <MiniChrome scheme="light" />
                </div>
                <div
                    className="absolute inset-0"
                    style={{ clipPath: "polygon(100% 0, 100% 100%, 0 100%)" }}
                >
                    <MiniChrome scheme="dark" />
                </div>
            </div>
        );
    }
    return <MiniChrome scheme={scheme} />;
}

function MiniChrome({ scheme }: { scheme: "light" | "dark" }) {
    const s = SCHEMES[scheme];
    return (
        <div className="flex h-24" style={{ background: s.bg }}>
            <div
                className="flex w-6.5 flex-col items-center gap-1.5 border-r py-2"
                style={{ background: s.rail, borderColor: s.railBorder }}
            >
                <span
                    className="size-2.5 rounded"
                    style={{ background: "var(--primary)" }}
                />
                <span className="size-1.5 rounded-sm" style={{ background: s.textMuted, opacity: 0.45 }} />
                <span className="size-1.5 rounded-sm" style={{ background: s.textMuted, opacity: 0.25 }} />
            </div>
            <div className="flex min-w-0 flex-1 flex-col gap-1.5 p-2">
                <span
                    className="h-1 w-12 rounded-full"
                    style={{ background: s.textMuted, opacity: 0.45 }}
                />
                <div
                    className="flex flex-1 flex-col justify-between rounded-md border p-1.5"
                    style={{ background: s.surface, borderColor: s.border }}
                >
                    <span
                        className="h-1 w-10 rounded-full"
                        style={{ background: s.textMuted, opacity: 0.45 }}
                    />
                    <span
                        className="inline-flex h-3 items-center rounded px-1.5 font-semibold text-[7px] text-white"
                        style={{ background: "var(--primary)" }}
                    >
                        Go
                    </span>
                </div>
            </div>
        </div>
    );
}
