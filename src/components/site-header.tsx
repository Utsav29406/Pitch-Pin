import Link from "next/link";
import { Suspense } from "react";
import { BrandMark } from "./brand";
import { MainLinks, MainLinksFallback } from "./main-links";
import { UserMenu } from "./user-menu";

/** Floating glass island: full width on phones, a centred pill that hugs its content on desktop. */
export function SiteHeader() {
  return (
    <header className="site-chrome sticky top-0 z-40 px-2.5 pt-2.5 md:px-6 md:pt-3.5">
      <div className="glass-island mx-auto flex h-14 max-w-6xl items-center gap-3 rounded-full pr-2 pl-3 md:h-16 lg:w-fit lg:gap-4 lg:pl-4">
        <Link href="/" className="brand-link flex items-center gap-2 font-heading text-xl font-semibold">
          <BrandMark />
          <span>
            Pitch<span className="text-gold">Pin</span>
          </span>
        </Link>
        <Suspense fallback={<MainLinksFallback />}>
          <MainLinks />
        </Suspense>
        <div className="ml-auto lg:ml-0">
          <Suspense fallback={<span className="block h-9 w-20" />}>
            <UserMenu />
          </Suspense>
        </div>
      </div>
    </header>
  );
}
