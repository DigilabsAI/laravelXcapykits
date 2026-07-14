import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Card, CardAction, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeft, Loader2, UserPlus } from 'lucide-react';
import React from 'react';

const breadcrumbs: BreadcrumbItem[] = [
	{
		title: 'Create User',
		href: '/users/create',
	},
];

export default function CreateUsers({ roles }: { roles: string[] }) {
	const { data, setData, post, errors, processing } = useForm({
		username: '',
		email: '',
		password: '',
		roles: [] as string[],
	});

	function submit(e: React.FormEvent<HTMLFormElement>) {
		e.preventDefault();
		post('/users');
	}

	return (
		<AppLayout breadcrumbs={breadcrumbs}>
			<Head title="Create User" />

			<form onSubmit={submit} >
				<div className="mx-auto flex h-full w-full max-w-5xl flex-1 p-6">
					<Card className="w-full overflow-hidden border-border/50 shadow-none">
						<CardHeader className="flex flex-row items-start justify-between border-b">
							<div className="space-y-1">
								<CardTitle className="text-xl font-semibold tracking-tight">
									Create User
								</CardTitle>

								<p className="text-sm text-muted-foreground">
									Create a new user and assign one or more roles.
								</p>
							</div>

							<CardAction className="flex items-center gap-2">
								<TooltipProvider>
									<Tooltip>
										<TooltipTrigger asChild>
											<Link href="/users">
												<Button
													disabled={processing}
													variant="outline"
													className="gap-2 px-2 sm:px-4"
												>
													<ArrowLeft className="h-4 w-4" />
													<span className="hidden sm:inline">
														Go Back
													</span>
												</Button>
											</Link>
										</TooltipTrigger>

										<TooltipContent className="sm:hidden">
											Go Back
										</TooltipContent>
									</Tooltip>

									<Tooltip>
										<TooltipTrigger asChild>
											<Button
												type="submit"
												disabled={processing}
												className="gap-2 px-2 sm:px-4"
											>
												{processing ? (
													<Loader2 className="h-4 w-4 animate-spin" />
												) : (
													<UserPlus className="h-4 w-4" />
												)}
												<span className="hidden sm:inline">
													{processing ? "Creating..." : "Create User"}
												</span>
											</Button>
										</TooltipTrigger>

										<TooltipContent className="sm:hidden">
											{processing ? "Creating..." : "Create User"}
										</TooltipContent>
									</Tooltip>
								</TooltipProvider>
							</CardAction>
						</CardHeader>

						<CardContent className="p-6 space-y-8">
							{/* User Information */}
							<div className="space-y-6">
								<div className="space-y-2">
									<Label htmlFor="username">Username</Label>

									<Input
										id="name"
										type="text"
										placeholder="John Doe"
										value={data.username}
										onChange={(e) => setData('username', e.target.value)}
										aria-invalid={!!errors.username}
									/>

									<InputError message={errors.username} />
								</div>

								<div className="space-y-2">
									<Label htmlFor="email">Email</Label>

									<Input
										id="email"
										type="email"
										placeholder="john@example.com"
										value={data.email}
										onChange={(e) => setData('email', e.target.value)}
										aria-invalid={!!errors.email}
									/>

									<InputError message={errors.email} />
								</div>

								<div className="space-y-2">
									<Label htmlFor="password">Password</Label>

									<Input
										id="password"
										type="password"
										placeholder="••••••••"
										value={data.password}
										onChange={(e) => setData('password', e.target.value)}
										aria-invalid={!!errors.password}
									/>

									<InputError message={errors.password} />
								</div>
							</div>

							{/* Roles */}
							<div className="space-y-4">
								<div className="flex items-center justify-between">
									<div>
										<h3 className="font-medium">Roles</h3>

										<p className="text-sm text-muted-foreground">
											Assign one or more roles to this user.
										</p>
									</div>

									<span className="text-sm text-muted-foreground">
										{data.roles.length} selected
									</span>
								</div>

								<div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
									{roles.map((role) => (
										<label
											key={role}
											htmlFor={role}
											className="flex cursor-pointer items-center gap-3 rounded-lg border border-border p-3 transition-colors hover:bg-muted/40"
										>
											<Checkbox
												id={role}
												checked={data.roles.includes(role)}
												onCheckedChange={(checked) => {
													if (checked) {
														if (!data.roles.includes(role)) {
															setData('roles', [...data.roles, role]);
														}
													} else {
														setData(
															'roles',
															data.roles.filter((r) => r !== role),
														);
													}
												}}
											/>

											<span className="text-sm font-normal">{role}</span>
										</label>
									))}
								</div>

								<InputError message={errors.roles} />
							</div>


						</CardContent>
					</Card>
				</div>
			</form>
		</AppLayout>
	);
}