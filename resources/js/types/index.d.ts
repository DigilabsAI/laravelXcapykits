import { LucideIcon } from 'lucide-react';
import type { Config } from 'ziggy-js';

export interface Auth {
    user: User;
}

export interface BreadcrumbItem {
    title: string;
    href: string;
}

export interface NavGroup {
    title: string;
    items: NavItem[];
}

export interface NavItem {
    title: string;
    href: string;
    icon?: LucideIcon;
    items?: NavItem[];
}

export interface SharedData {
    name: string;
    quote: { message: string; author: string };
    auth: Auth;
    ziggy: Config & { location: string };
    sidebarOpen: boolean;
    [key: string]: unknown;
}

export interface Profile {
    id: number;
    user_id: number;
    fullname: string;
    location: string | null;
    mobile_number: string;
    alternative_email: string | null;
    avatar_url: string | null;
    avatar: string | null;
    created_at: string;
    updated_at: string;
}

export interface User {
    id: number;
    username: string | '';
    email: string;
    email_verified_at: string | null;
    created_at: string;
    updated_at: string;

    profile?: Profile;

    [key: string]: unknown;
}