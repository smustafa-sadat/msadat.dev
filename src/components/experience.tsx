import { experience } from "@/content/site";
import { Section, SectionTitle } from "@/components/section";

export function Experience() {
  return (
    <Section id="experience">
      <SectionTitle id="experience">{experience.title}</SectionTitle>
      <ol className="mt-[30px]">
        {experience.items.map((item) => (
          <li
            key={item.title}
            className="grid grid-cols-[170px_1fr] gap-x-10 gap-y-2 border-b border-line py-[34px] last:border-b-0 max-[620px]:grid-cols-1"
          >
            <p className="pt-1 text-[15px] text-faint tabular-nums">{item.period}</p>
            <div>
              <h3 className="text-[21px] font-[650] tracking-[-0.01em]">{item.title}</h3>
              <p className="mt-0.5 mb-2.5 text-[15px] text-lapis">{item.org}</p>
            </div>
            <p className="col-start-2 max-w-[58ch] text-[16px] text-faint max-[620px]:col-start-1">
              {item.summary}
            </p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
