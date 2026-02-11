"use client";

import Link from "next/link";
import Image from "next/image";
import { cn } from "@/utils";
import { usePathname } from "next/navigation";

export function Header() {
  const pathname = usePathname();

  return (
    <header>
      <div className="main-container inner">
        <Link href="/">
          <Image
            src="/assets/logo.svg"
            width={132}
            height={40}
            alt="CoinPulse Logo"
          />{" "}
        </Link>
        <nav>
          <Link
            href="/"
            className={cn("nav-link", {
              "is-active": pathname === "/",
              "is-home": true,
            })}
          >
            Home
          </Link>
          <p>Search Modal</p>
          <Link
            href="/coins"
            className={cn("nav-link", {
              "is-active": pathname === "/coins",
            })}
          >
            All Coins
          </Link>
        </nav>
      </div>
    </header>
  );
}
