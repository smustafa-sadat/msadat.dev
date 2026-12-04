import { contact, site } from "@/content/site";
import { ContactForm } from "@/components/contact-form";
import { EmailLink } from "@/components/email-link";
import { Lede } from "@/components/section";

export function Contact() {
  const links = [
    { href: site.social.github, label: "GitHub" },
    { href: site.social.linkedin, label: "LinkedIn" },
  ].filter((link) => link.href);

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="border-t border-line pt-[88px] pb-[90px] md:pt-[110px] print:py-8"
    >
      <div className="shell">
        <h2
          id="contact-title"
          className="max-w-[16ch] text-[clamp(38px,6vw,68px)] leading-[1.05] font-[720] tracking-[-0.025em]"
        >
          {contact.title}
        </h2>

        <div className="mt-12 grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,540px)] lg:gap-20">
          <div>
            <Lede className="max-w-[40ch]">{contact.lede}</Lede>
            <div className="mt-8 flex flex-wrap gap-3 print:hidden">
              <EmailLink variant="secondary" label={contact.emailLabel} />
              {links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <p className="mt-6 hidden print:block">{site.email}</p>
          </div>

          <ContactForm />
        </div>
      </div>
    </section>
  );
}
