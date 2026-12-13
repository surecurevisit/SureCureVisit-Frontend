import { getLocale } from "next-intl/server";
import { isPrelaunch } from "@/lib/launch-mode";
import { PrelaunchHeader, PrelaunchFooter } from "@/components/public/prelaunch-experience";
import type { AppLocale } from "@/i18n/routing";
import { LocationPrompt } from "@/components/public/location-prompt";
import { Footer } from "@/components/shared/footer";
import { OfflineBanner } from "@/components/shared/offline-banner";
import { PublicHeaderWithAccount } from "@/components/shared/public-header-with-account";
import { MAIN_CONTENT_ID } from "@/components/shared/skip-link";

export default async function PublicLayout({ children }: LayoutProps<"/[locale]">) {
  if (isPrelaunch()) {
    const locale = (await getLocale()) as AppLocale;
    return (
      <>
        <PrelaunchHeader locale={locale} />
        <main id={MAIN_CONTENT_ID} tabIndex={-1} className="flex-1 outline-none">{children}</main>
        <PrelaunchFooter locale={locale} />
      </>
    );
  }
  return (
    <>
      <PublicHeaderWithAccount />
      <OfflineBanner className="mx-auto w-full max-w-content px-4 empty:hidden sm:px-6 lg:px-8 [&>*]:mt-3" />
      <main id={MAIN_CONTENT_ID} tabIndex={-1} className="flex-1 outline-none">
        {children}
      </main>
      <Footer />
      <LocationPrompt />
    </>
  );
}
