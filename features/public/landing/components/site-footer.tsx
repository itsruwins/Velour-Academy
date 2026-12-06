import { Wordmark } from "@/features/shared/brand/components/wordmark";
import { sectionLinks } from "./site-header";

export function SiteFooter() {
  return (
    <footer className="px-4 sm:px-8">
      <div className="mx-auto grid max-w-6xl gap-8 py-12 sm:grid-cols-[1fr_auto] sm:items-start">
        <div className="grid gap-4">
          <Wordmark size="sm" />
          <p className="max-w-[40rem] text-sm text-muted">
            Velour is an educational community. Nothing on this site is
            financial advice, and trading carries risk.
          </p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {sectionLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm text-ink-2 no-underline transition-colors duration-150 hover:text-ink"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
