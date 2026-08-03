import { projects } from "@/data/portfolio";
import SectionHeading from "./SectionHeading";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  return (
    <section id="projects" className="px-6 md:px-10 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          fig="03"
          title="Featured Projects"
          note="Eight shipped systems, spanning travel, retail, and logistics"
        />

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
