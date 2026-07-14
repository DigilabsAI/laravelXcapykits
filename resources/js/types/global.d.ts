import type { route as routeFn } from 'ziggy-js';
declare module "*.css";
declare global {
    const route: typeof routeFn;
}

