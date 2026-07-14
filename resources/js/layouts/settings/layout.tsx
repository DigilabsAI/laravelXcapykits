import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { type NavItem } from '@/types';
import { Link } from '@inertiajs/react';
import { Palette, SquareUser } from 'lucide-react';
import { type PropsWithChildren } from 'react';

const navItems: NavItem[] = [
    {
        title: 'Profile',
        href: '/settings/profile',
        icon: SquareUser,
    },
    {
        title: 'Appearance',
        href: '/settings/appearance',
        icon: Palette,
    },
];

export default function SettingsLayout({ children }: PropsWithChildren) {
    if (typeof window === 'undefined') {
        return null;
    }

    const currentPath = window.location.pathname;

    return (
        <div className="space-y-6 px-6 py-4">
            <Tabs value={currentPath}>
                <div className="flex justify-center">
                    <TabsList className="h-auto rounded-lg p-1">
                        {navItems.map((item) => (
                            <TabsTrigger key={item.href} value={item.href} asChild>
                                <Link
                                    href={item.href}
                                    prefetch
                                    className="flex items-center gap-2 px-4 py-2"
                                >
                                    {item.icon && <item.icon className="h-4 w-4" />}
                                    {item.title}
                                </Link>
                            </TabsTrigger>
                        ))}
                    </TabsList>
                </div>
            </Tabs>

            <section>
                {children}
            </section>
        </div>
    );
}