import { work } from "@/content/site";
import { Lede, Section, SectionTitle } from "@/components/section";
import { WorkList } from "@/components/work-list";

export function Work() {
  return (
    <Section id="work">
      <SectionTitle id="work">{work.title}</SectionTitle>
      <Lede>{work.lede}</Lede>
      <WorkList items={work.items} />
    </Section>
  );
}
