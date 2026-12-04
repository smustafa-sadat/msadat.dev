import type { Metadata } from "next";
import { allPosts } from "@/lib/posts";
import { alternates, personJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/json-ld";
import { Hero } from "@/components/hero";
import { Services } from "@/components/services";
import { Work } from "@/components/work";
import { Experience } from "@/components/experience";
import { About } from "@/components/about";
import { Writing } from "@/components/writing";
import { Contact } from "@/components/contact";

export const metadata: Metadata = {
  alternates: alternates("/"),
};

export default function Home() {
  return (
    <>
      <JsonLd data={personJsonLd()} />
      <Hero />
      <Services />
      <Work />
      <Experience />
      <About />
      <Writing posts={allPosts} />
      <Contact />
    </>
  );
}
