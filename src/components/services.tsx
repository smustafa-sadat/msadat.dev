import { services } from "@/content/site";
import { Lede, Section, SectionTitle } from "@/components/section";

export function Services() {
  return (
    <Section id="services">
      <SectionTitle id="services">{services.title}</SectionTitle>
      <Lede>{services.lede}</Lede>
      <ul className="mt-14 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-10">
        {services.items.map((item) => (
          <li key={item.title}>
            <h3 className="mb-2.5 border-t-2 border-ink pt-[18px] text-[19px] font-[650] tracking-[-0.01em]">
              {item.title}
            </h3>
            <p className="text-[15.5px] text-faint">{item.body}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
