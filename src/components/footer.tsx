import { site } from "@/content/site";

export function Footer({ showFeed }: { showFeed: boolean }) {
  return (
    <footer className="border-t border-line py-[34px] text-[14px] text-faint">
      <div className="shell flex flex-wrap justify-between gap-4">
        <span>
          © {site.copyrightYear} {site.name}
        </span>
        <span className="flex gap-4">
          {showFeed && (
            <a href="/feed.xml" className="transition-colors hover:text-lapis print:hidden">
              RSS
            </a>
          )}
          <span>{site.domain}</span>
        </span>
      </div>
    </footer>
  );
}
