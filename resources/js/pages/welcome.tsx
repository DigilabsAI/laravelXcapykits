import { Header } from '@/components/header';
import { HeroSection } from '@/components/hero';
import { LogosSection } from '@/components/logos-section';
import { cn } from '@/lib/utils';
import { Head } from '@inertiajs/react';

export default function Welcome() {


    return (
        <>
            <Head title="Welcome">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600" rel="stylesheet" />
            </Head>
            <div className="relative flex min-h-screen flex-col overflow-hidden px-4 supports-[overflow:clip]:overflow-clip">
                <Header />
                <main
                    className={cn(
                        "relative mx-auto max-w-4xl grow",
                        // X Borders
                        "before:absolute before:-inset-y-14 before:-left-px before:w-px before:bg-border",
                        "after:absolute after:-inset-y-14 after:-right-px after:w-px after:bg-border"
                    )}
                >
                    <HeroSection />
                    <LogosSection />
                </main>
            </div>
        </>
    );
}

