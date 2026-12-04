import Link from "next/link";
import { site } from "@/content/site";
import { cx } from "@/lib/cx";
import { ThemeToggle } from "@/components/theme-toggle";

type NavItem = { href: string; label: string; hideOnSmall?: boolean };

export function Nav({ showWriting }: { showWriting: boolean }) {
  const items: NavItem[] = [
    { href: "/#work", label: "Work" },
    { href: "/#experience", label: "Experience", hideOnSmall: true },
    { href: "/#about", label: "About", hideOnSmall: true },
    ...(showWriting ? [{ href: "/blog", label: "Writing" }] : []),
    { href: "/#contact", label: "Contact" },
  ];

  return (
    <header className="sticky top-0 z-10 border-b border-line bg-paper/88 backdrop-blur-md print:hidden">
      <nav aria-label="Main" className="shell flex h-[68px] items-center justify-between">
        <Link
          href="/"
          aria-label={`${site.name}, home`}
          className="font-expanded text-[16px] font-extrabold tracking-[0.01em] uppercase"
        >
          {site.logo}
        </Link>
        <div className="flex items-center gap-[18px] sm:gap-[30px]">
          <ul className="flex gap-[18px] sm:gap-[30px]">
            {items.map((item) => (
              <li key={item.href} className={cx(item.hideOnSmall && "max-[620px]:hidden")}>
                <Link
                  href={item.href}
                  className="text-[15px] text-faint transition-colors duration-200 hover:text-lapis"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
