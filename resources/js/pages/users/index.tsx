import TablePagination from '@/components/table-pagination';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardAction, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { User } from '@/types/users';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { toast } from 'sonner';
import {
	AlertDialog,
	AlertDialogAction,
	AlertDialogCancel,
	AlertDialogContent,
	AlertDialogDescription,
	AlertDialogFooter,
	AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { CircleAlertIcon, Loader2, Search, UserPlus, X } from "lucide-react";
import debounce from 'lodash/debounce';
import { useEffect, useRef, useState } from "react";
import { UserRoundPen, UserX } from "lucide-react";

import {
	Tooltip,
	TooltipContent,
	TooltipProvider,
	TooltipTrigger,
} from "@/components/ui/tooltip";

const breadcrumbs: BreadcrumbItem[] = [
	{
		title: 'Users',
		href: '/users',
	},
];



type Filters = Record<string, string | undefined>;

export default function Users({ users, filters = {}, sort = '-created_at', roles = [] }: { users: User; filters?: Filters; sort?: string; roles?: string[] }) {
	const { flash } = usePage<{ flash: { message?: string } }>().props;

	const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
	const [selectedUser, setSelectedUser] = useState<{
		id: number;
		name: string;
	} | null>(null);

	const [processing, setProcessing] = useState(false);
	const updateQuery = (nextFilters: Filters = filters, nextSort = sort) => {
		router.get('/users', { filter: nextFilters, sort: nextSort }, { preserveState: true, preserveScroll: true, replace: true });
	};

	const searchUsers = useRef(debounce((search: string) => {
		const nextFilters = { ...filters };
		if (search) nextFilters.search = search;
		else delete nextFilters.search;
		updateQuery(nextFilters);
	}, 350)).current;

	useEffect(() => () => searchUsers.cancel(), [searchUsers]);

	useEffect(() => {
		if (flash.message) {
			toast.success(flash.message);
		}
	}, [flash.message]);

	function deleteUser() {
		if (!selectedUser) return;

		setProcessing(true);

		router.delete(`/users/${selectedUser.id}`, {
			onFinish: () => {
				setProcessing(false);
				setOpenDeleteDialog(false);
				setSelectedUser(null);
			},
		});
	}

	return (
		<AppLayout breadcrumbs={breadcrumbs}>
			<Head title="Users" />
			<div className="flex flex-1 flex-col gap-6 p-6">
				<Card className="rounded-none border shadow-none ">
					<CardHeader className="flex flex-row items-center justify-between border-b pb-5">
						<div className="space-y-1">
							<CardTitle className="text-lg font-semibold">
								User Management
							</CardTitle>
							<p className="text-sm text-muted-foreground">
								Manage application users.
							</p>
						</div>
						<CardAction>

							<Link href={'users/create'}>
								<Button className="gap-2"
									size="sm">
									<UserPlus className="h-4 w-4" />Add User
								</Button>
							</Link>

						</CardAction>
					</CardHeader>
					<CardContent className="pt-6">
						<div className="mb-5 flex flex-col gap-3 rounded-lg border bg-muted/20 p-3 sm:flex-row sm:items-center">
							<div className="relative flex-1">
								<Search className="pointer-events-none absolute left-3 top-2.5 size-4 text-muted-foreground" />
								<Input defaultValue={filters.search} className="pl-9" placeholder="Search name or email…" onChange={(event) => searchUsers(event.target.value)} />
							</div>
							<Select value={filters['roles.name'] ?? 'all'} onValueChange={(value) => {
								const nextFilters = { ...filters };
								if (value === 'all') delete nextFilters['roles.name']; else nextFilters['roles.name'] = value;
								updateQuery(nextFilters);
							}}>
								<SelectTrigger className="w-full sm:w-40"><SelectValue placeholder="All roles" /></SelectTrigger>
								<SelectContent><SelectItem value="all">All roles</SelectItem>{roles.map((role) => <SelectItem key={role} value={role}>{role}</SelectItem>)}</SelectContent>
							</Select>
							<Select value={sort} onValueChange={(value) => updateQuery(filters, value)}>
								<SelectTrigger className="w-full sm:w-48"><SelectValue placeholder="Sort users" /></SelectTrigger>
								<SelectContent>
									<SelectItem value="-created_at">Newest first</SelectItem><SelectItem value="created_at">Oldest first</SelectItem><SelectItem value="username">Name A–Z</SelectItem><SelectItem value="-username">Name Z–A</SelectItem><SelectItem value="email">Email A–Z</SelectItem>
								</SelectContent>
							</Select>
							{Object.keys(filters).length > 0 && <Button variant="ghost" size="sm" className="gap-1" onClick={() => updateQuery({}, '-created_at')}><X className="size-4" />Clear</Button>}
						</div>
						<Table>
							<TableHeader >
								<TableRow className="hover:bg-transparent">
									<TableHead className="text-muted-foreground">ID</TableHead>
									<TableHead className="text-muted-foreground">Name</TableHead>
									<TableHead className="text-muted-foreground">Email</TableHead>
									<TableHead className="text-muted-foreground">Roles</TableHead>
									<TableHead className="text-muted-foreground">Created At</TableHead>
									<TableHead className="text-muted-foreground">Actions</TableHead>
								</TableRow>
							</TableHeader>
							<TableBody>
								{users.data.map((user, index) => (
									<TableRow key={user.id} className="hover:bg-muted/10 transition-colors">
										<TableCell>{(users.from ?? 1) + index}</TableCell>
										<TableCell>{user.username}</TableCell>
										<TableCell>{user.email}</TableCell>
										<TableCell className="flex flex-wrap items-center gap-2">
											{user.roles.map((role, index) => (
												<Badge variant={'outline'} key={index}>
													{role}
												</Badge>
											))}
										</TableCell>
										<TableCell>{user.created_at}</TableCell>
										<TableCell>
											<TooltipProvider>
												<div className="flex items-center gap-2">

													<Tooltip>
														<TooltipTrigger asChild>
															<Link href={`/users/${user.username}/edit`}>
																<Button
																	variant="outline"
																	size="sm"
																	className="gap-2 px-2 sm:px-3"
																>
																	<UserRoundPen className="h-4 w-4" />
																	<span className="hidden sm:inline">
																		Edit
																	</span>
																</Button>
															</Link>
														</TooltipTrigger>

														<TooltipContent className="sm:hidden">
															Edit
														</TooltipContent>
													</Tooltip>



													<Tooltip>
														<TooltipTrigger asChild>
															<Button
																variant="destructive"
																size="sm"
																className="gap-2 px-2 sm:px-3"
																onClick={() => {
																	setSelectedUser({
																		id: user.id,
																		name: user.username,
																	});
																	setOpenDeleteDialog(true);
																}}
															>
																<UserX className="h-4 w-4" />
																<span className="hidden sm:inline">
																	Delete
																</span>
															</Button>
														</TooltipTrigger>

														<TooltipContent className="sm:hidden">
															Delete
														</TooltipContent>
													</Tooltip>

												</div>
											</TooltipProvider>
										</TableCell>
									</TableRow>
								))}
							</TableBody>
						</Table>
					</CardContent>
					{users.data.length > 0 ? (
						<TablePagination total={users.total} from={users.from} to={users.to} links={users.links} />
					) : (
						<div className="flex flex-col items-center justify-center py-16 text-center">
							<p className="font-medium">
								No Users yet!
							</p>

							<p className="mt-1 text-sm text-muted-foreground">
								Create your first user to get started.
							</p>
						</div>
					)}
				</Card>
			</div>
			<AlertDialog
				open={openDeleteDialog}
				onOpenChange={setOpenDeleteDialog}
			>
				<AlertDialogContent>
					<div className="flex items-start gap-3 py-1">
						<div className="bg-destructive/10 rounded-full flex size-10 shrink-0 items-center justify-center">
							<CircleAlertIcon className="text-destructive size-5" />
						</div>

						<div className="flex flex-col gap-1">
							<AlertDialogTitle className="text-sm font-semibold">
								Delete user?
							</AlertDialogTitle>

							<AlertDialogDescription className="text-muted-foreground text-sm">
								This will permanently delete{" "}
								<strong>{selectedUser?.name}</strong>. This action cannot be
								undone.
							</AlertDialogDescription>
						</div>
					</div>

					<AlertDialogFooter className="border-t border-border pt-4">
						<AlertDialogCancel
							onClick={() => setSelectedUser(null)}
						>
							Cancel
						</AlertDialogCancel>

						<AlertDialogAction
							className="bg-destructive text-secondary-foreground hover:bg-destructive/90"
							onClick={deleteUser}
						>
							{processing && (
								<Loader2 className="mr-2 h-4 w-4 animate-spin" />
							)}
							Delete
						</AlertDialogAction>
					</AlertDialogFooter>
				</AlertDialogContent>
			</AlertDialog>
		</AppLayout>
	);
}
