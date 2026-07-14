import InertiaPagination from '@/components/inertia-pagination';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, router, usePage } from '@inertiajs/react';
import debounce from 'lodash/debounce';
import { Search, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { toast } from 'sonner';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Posts',
        href: '/posts',
    },
];

interface LinksType {
    url: string;
    label: string;
    active: boolean;
}

interface PostType {
    id: number;
    title: string;
    content: string;
    category: string;
    status: string;
    image: string;
}

interface PostsType {
    data: PostType[];
    links: LinksType[];
    from: number;
    to: number;
    total: number;
}

type Filters = Record<string, string | undefined>;

export default function Dashboard({ posts, filters = {}, sort = '-created_at' }: { posts: PostsType; filters?: Filters; sort?: string }) {
    const { flash } = usePage<{ flash: { message?: string } }>().props;

    useEffect(() => {
        if (flash.message) {
            toast.success(flash.message);
        }
    }, [flash.message]);

    // Search functionality
    const updateQuery = (nextFilters: Filters = filters, nextSort = sort) => {
        router.get('/posts', { filter: nextFilters, sort: nextSort }, { preserveState: true, preserveScroll: true, replace: true });
    };

    const handleSearch = useRef(
        debounce((query: string) => {
            const nextFilters = { ...filters };
            if (query) nextFilters.search = query;
            else delete nextFilters.search;
            updateQuery(nextFilters);
        }, 500),
    ).current;

    useEffect(() => () => handleSearch.cancel(), [handleSearch]);

    // serach method
    function onSearchChange(e: React.ChangeEvent<HTMLInputElement>) {
        const query = e.target.value;
        handleSearch(query);
    }

    // delete post method
    function deletePost(id: number) {
        if (confirm('Are you sure you want to delete this post?')) {
            router.delete(`/posts/${id}`);
            toast.success('Post deleted successfully');
        }
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Posts" />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                <div className="rounded border p-6 shadow-xl">
                    <div className="mb-5 flex flex-col gap-3 rounded-lg border bg-muted/20 p-3 lg:flex-row lg:items-center">
                        <div className="relative flex-1">
                            <Input id={'search'} defaultValue={filters.search} className="peer ps-9" placeholder="Search title or content…" type="search" onChange={onSearchChange} />
                            <div className="text-muted-foreground/80 pointer-events-none absolute inset-y-0 start-0 flex items-center justify-center ps-3 peer-disabled:opacity-50">
                                <Search size={16} aria-hidden="true" />
                            </div>
                        </div>
                        <Select value={filters.category ?? 'all'} onValueChange={(value) => { const next = { ...filters }; if (value === 'all') delete next.category; else next.category = value; updateQuery(next); }}>
                            <SelectTrigger className="w-full lg:w-36"><SelectValue placeholder="Category" /></SelectTrigger>
                            <SelectContent><SelectItem value="all">All categories</SelectItem><SelectItem value="Marvel">Marvel</SelectItem><SelectItem value="DC">DC</SelectItem></SelectContent>
                        </Select>
                        <Select value={filters.status ?? 'all'} onValueChange={(value) => { const next = { ...filters }; if (value === 'all') delete next.status; else next.status = value; updateQuery(next); }}>
                            <SelectTrigger className="w-full lg:w-32"><SelectValue placeholder="Status" /></SelectTrigger>
                            <SelectContent><SelectItem value="all">All status</SelectItem><SelectItem value="1">Active</SelectItem><SelectItem value="0">Inactive</SelectItem></SelectContent>
                        </Select>
                        <Select value={sort} onValueChange={(value) => updateQuery(filters, value)}>
                            <SelectTrigger className="w-full lg:w-44"><SelectValue placeholder="Sort posts" /></SelectTrigger>
                            <SelectContent><SelectItem value="-created_at">Newest first</SelectItem><SelectItem value="created_at">Oldest first</SelectItem><SelectItem value="title">Title A–Z</SelectItem><SelectItem value="-title">Title Z–A</SelectItem></SelectContent>
                        </Select>
                        {Object.keys(filters).length > 0 && <Button variant="ghost" size="sm" className="gap-1" onClick={() => updateQuery({}, '-created_at')}><X className="size-4" />Clear</Button>}
                        <Button className="lg:ml-auto">
                            <Link href="/posts/create" prefetch>
                                Create Post
                            </Link>
                        </Button>
                    </div>

                    <Card>
                        <CardContent>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>#</TableHead>
                                        <TableHead>Image</TableHead>
                                        <TableHead>Title</TableHead>
                                        <TableHead>Content</TableHead>
                                        <TableHead>Category</TableHead>
                                        <TableHead>Status</TableHead>
                                        <TableHead>Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {posts.data?.map((post, index) => (
                                        <TableRow key={post.id}>
                                            <TableCell>{index + 1}</TableCell>
                                            <TableCell>
                                                <img src={`/storage/${post.image}`} alt={post.title} className="w-14 rounded" />
                                            </TableCell>
                                            <TableCell>{post.title}</TableCell>
                                            <TableCell>{post.content.substring(0, 50)}</TableCell>
                                            <TableCell>{post.category}</TableCell>

                                            <TableCell>
                                                {post.status == '0' ? (
                                                    <Badge className="bg-red-500">Inactive</Badge>
                                                ) : (
                                                    <Badge className="bg-green-500">Active</Badge>
                                                )}
                                            </TableCell>
                                            <TableCell className="space-x-1">
                                                <Button asChild size={'sm'}>
                                                    <Link href={`/posts/${post.id}/edit`} prefetch>
                                                        Edit
                                                    </Link>
                                                </Button>
                                                <Button onClick={() => deletePost(post.id)} size={'sm'} variant={'destructive'}>
                                                    Delete
                                                </Button>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                    <InertiaPagination posts={posts} />
                </div>
            </div>
        </AppLayout>
    );
}
