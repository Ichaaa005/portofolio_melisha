import { Suspense } from "react";
import { io } from "next/cache";
import { getPortfolioContent } from "@/actions/portfolio";
import SiteHeaderClient from "./SiteHeaderClient";

export default function SiteHeader() {
  return (
    <Suspense fallback={<SiteHeaderFallback />}>
      <DynamicSiteHeader />
    </Suspense>
  );
}

function SiteHeaderFallback() {
  return (
    <header
      aria-hidden="true"
      className="sticky top-0 z-50 border-b border-transparent bg-cream/80"
    >
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-5 sm:px-6">
        <div className="flex items-center gap-2.5">
          <span className="h-10 w-10 rounded-lg bg-wine/10" />
          <span className="h-4 w-24 rounded-full bg-wine/10" />
        </div>
        <div className="hidden items-center gap-6 lg:flex">
          <span className="h-4 w-14 rounded-full bg-wine/10" />
          <span className="h-4 w-10 rounded-full bg-wine/10" />
          <span className="h-4 w-14 rounded-full bg-wine/10" />
          <span className="h-4 w-20 rounded-full bg-wine/10" />
          <span className="h-4 w-16 rounded-full bg-wine/10" />
          <span className="h-4 w-12 rounded-full bg-wine/10" />
        </div>
        <span className="h-9 w-24 rounded-full bg-wine/10" />
      </div>
    </header>
  );
}

async function DynamicSiteHeader() {
  await io();
  const { personal } = await getPortfolioContent();
  return (
    <SiteHeaderClient
      name={personal.fullName}
      profileImage={personal.profileImage}
    />
  );
}
