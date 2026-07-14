import { cn } from "@/lib/utils";
import { DecorIcon } from "@/components/decor-icon";

type Logo = {
	src?: string;
	alt: string;
	label?: string;
	className?: string;
};

export function LogoCloud() {
	return (
		<div className="grid grid-cols-2 border md:grid-cols-4">
			<LogoCard
				className="relative border-r border-b bg-secondary dark:bg-secondary/30"
				logo={{ src: "/logo/laravel.png", alt: "Laravel", label: "Laravel", className: "h-5 w-5", }}
			>
				<DecorIcon className="z-10" position="bottom-right" />
			</LogoCard>

			<LogoCard
				className="border-b md:border-r"
				logo={{ src: "/logo/react.svg", alt: "React", label: "React", className: "h-5 w-5", }}
			/>

			<LogoCard
				className="relative border-r border-b md:bg-secondary dark:md:bg-secondary/30"
				logo={{ src: "/logo/typescript.svg", alt: "TypeScript", label: "TypeScript", className: "h-5 w-5", }}
			>
				<DecorIcon className="z-10" position="bottom-right" />
				<DecorIcon className="z-10 hidden md:block" position="bottom-left" />
			</LogoCard>

			<LogoCard
				className="relative border-b bg-secondary md:bg-background dark:bg-secondary/30 md:dark:bg-background"
				logo={{ src: "/logo/tailwind.svg", alt: "Tailwind CSS", label: "Tailwind CSS", className: "h-5 w-5", }}
			/>

			<LogoCard
				className="border-r"
				logo={{ src: "/logo/vite.svg", alt: "Vite", label: "Vite", className: "h-5 w-5", }}
			/>

			<LogoCard
				className="border-b bg-background md:border-r md:border-b-0 md:bg-secondary dark:md:bg-secondary/30"
				logo={{ src: "/logo/shadcn.svg", alt: "shadcn/ui", label: "Shadcn/ui", className: "h-5 w-5 text-foreground", }}
			/>
			<LogoCard
				className="relative border-r border-b bg-secondary md:border-b-0 md:bg-background dark:bg-secondary/30 md:dark:bg-background"

				logo={{ src: "/logo/mysql.svg", alt: "MySQL", label: "MySQL", className: "h-5 w-5", }}
			>
				<DecorIcon className="z-10 md:hidden" position="bottom-right" />
			</LogoCard>

			<LogoCard
				className="bg-secondary dark:bg-secondary/30"
				logo={{ label: "Inertia.js", alt: "Inertia" }}
			/>
		</div>
	);
}

type LogoCardProps = React.ComponentProps<"div"> & {
	logo: Logo;
};

function LogoCard({
	logo,
	className,
	children,
	...props
}: LogoCardProps) {
	return (
		<div
			className={cn(
				"flex items-center justify-center bg-background px-4 py-8 md:p-8",
				className
			)}
			{...props}
		>
			<div className="flex items-center gap-2.5">
				{logo.src && (
					<img
						src={logo.src}
						alt={logo.alt}
						className={cn(
							"pointer-events-none shrink-0 select-none ",
							logo.className ?? "h-5 w-5"
						)}
					/>
				)}

				<span className="pointer-events-none select-none text-sm font-medium tracking-tight text-foreground">
					{logo.label ?? logo.alt}
				</span>
			</div>

			{children}
		</div>
	);
}
