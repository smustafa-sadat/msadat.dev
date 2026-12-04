import { about } from "@/content/site";
import { Section, SectionTitle } from "@/components/section";

export function About() {
  return (
    <Section id="about">
      <SectionTitle id="about">{about.title}</SectionTitle>
      <div className="mt-10 grid grid-cols-[1.2fr_1fr] gap-[60px] max-[720px]:grid-cols-1">
        <div className="space-y-4">
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph} className="max-w-[54ch] text-[17px] text-faint">
              {paragraph}
            </p>
          ))}
        </div>
        <dl>
          {about.stack.map((group) => (
            <div key={group.label} className="mt-[22px] first:mt-0">
              <dt className="mb-2 text-[15px] font-semibold text-faint">{group.label}</dt>
              <dd className="text-[15.5px] leading-[1.7]">{group.items}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
