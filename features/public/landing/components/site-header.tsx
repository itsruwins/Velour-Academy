import Link from "next/link";
import { Wordmark } from "@/features/shared/brand/components/wordmark";
import { buttonVariants } from "@/features/shared/ui/button";
import { ThemeToggle } from "@/features/shared/ui/theme-toggle";

export const sectionLinks = [
  { href: "#about", label: "About" },
  { href: "#how", label: "How it works" },
  { href: "#questions", label: "Questions" },
] as const;

export function SiteHeader() {
  return (
    <header className="px-4 sm:px-8">
      <a
        href="#main"
        className="sr-only rounded-md bg-ink px-4 py-2 text-sm font-medium text-canvas focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-10"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-18 max-w-6xl items-center gap-8">
        <Link href="/" aria-label="Velour home" className="rounded-sm">
          <Wordmark />
        </Link>
        <nav aria-label="Sections" className="hidden sm:block">
          <ul className="flex items-center gap-7">
            {sectionLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm font-medium text-ink-2 no-underline transition-colors duration-150 hover:text-ink"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <ThemeToggle className="ml-auto -mr-4" />
        <Link
          href="/sign-in"
          className={buttonVariants({ variant: "secondary", size: "sm" })}
        >
          Sign in
        </Link>
      </div>
    </header>
  );
}
