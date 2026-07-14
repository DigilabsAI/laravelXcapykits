import AppLogoIcon from './app-logo-icon';

export default function AppLogo() {
    return (
        <>
            <div>
                <AppLogoIcon className="size-6 ring-1 rounded-sm" />
            </div>
            <div className="ml-1 grid flex-1 text-left text-sm">
                <p className="mb-0.5 truncate leading-tight text-base">Capykit X <span className="text-[#f53003]  dark:text-[#FF4433]">Laravel</span></p>
            </div>
        </>
    );
}
