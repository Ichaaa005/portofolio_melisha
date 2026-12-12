"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Heart } from "./Sparkles";
import HeaderNav from "./HeaderNav";
import MobileMenu from "./MobileMenu";

export default function SiteHeaderClient({
  name,
  profileImage,
}: {
  name: string;
  profileImage: string;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [failedImage, setFailedImage] = useState<string | null>(null);
  const initials =
    name
      .split(" ")
      .map((part) => part.charAt(0))
      .slice(0, 2)
      .join("")
      .toUpperCase() || "MA";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors ${
        scrolled
          ? "border-black/10 bg-cream/90 backdrop-blur"
          : "border-transparent bg-cream/80"
      }`}
    >
      <div className="relative mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-5 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5 rounded-full">
          <span className="relative grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-lg bg-wine font-display text-sm text-cream">
            {profileImage && failedImage !== profileImage ? (
              <Image
                src={profileImage}
                alt=""
                fill
                sizes="40px"
                className="object-cover"
                unoptimized
                onError={() => setFailedImage(profileImage)}
              />
            ) : (
              initials
            )}
          </span>
          <span className="text-sm font-semibold tracking-tight text-wine">
            {name}
            <Heart className="ml-1 inline h-3.5 w-3.5 text-rose/70" />
          </span>
        </Link>

        <HeaderNav />

        <div className="flex items-center gap-2">
          <Link
            href="/contact"
            className="hidden h-9 items-center rounded-full bg-wine px-4 text-sm font-medium text-cream transition-colors hover:bg-[#8a4856] lg:inline-flex"
          >
            Kirim pesan
          </Link>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
