import { site } from "@/content/site";
import { cx } from "@/lib/cx";

/** Opens the visitor's mail app with Mustafa's address as the recipient. No JavaScript. */
export function EmailLink({
  label = site.emailLabel,
  variant = "primary",
  className,
}: {
  label?: string;
  variant?: "primary" | "secondary";
  className?: string;
}) {
  return (
    <a
      href={`mailto:${site.email}`}
      className={cx("btn", variant === "primary" && "btn-primary", className)}
    >
      {label}
      <span className="sr-only">, send an email</span>
    </a>
  );
}
