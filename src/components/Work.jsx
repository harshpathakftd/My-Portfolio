import { useState, useCallback } from "react";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";
import SectionHeading from "./common/SectionHeading";
import Icon from "./common/Icon";
import Reveal from "./common/Reveal";
import { projects } from "../data/projects";

const INITIAL_COUNT = 3;

const Work = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [showAll, setShowAll] = useState(false);
  const closeModal = useCallback(() => setSelectedProject(null), []);

  const visible = showAll ? projects : projects.slice(0, INITIAL_COUNT);

  return (
    <section id="work" className="section">
      <div className="container">
        <SectionHeading
          title="Projects"
          classes="reveal-up"
          action={
            projects.length > INITIAL_COUNT && (
              <button
                type="button"
                onClick={() => setShowAll((prev) => !prev)}
                className="inline-flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-700"
              >
                {showAll ? "Show Less" : "View All Projects"}
                <Icon name={showAll ? "arrow_upward" : "arrow_forward"} classes="text-lg" />
              </button>
            )
          }
        />

        <div className="grid gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((project, index) => (
            <Reveal key={project.title} delay={(index % INITIAL_COUNT) * 120} classes="h-full">
              <ProjectCard
                imgSrc={project.imgSrc}
                title={project.title}
                category={project.category}
                summary={project.summary}
                tags={project.tags}
                classes="h-full"
                onClick={() => setSelectedProject(project)}
              />
            </Reveal>
          ))}
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={closeModal} />
    </section>
  );
};

export default Work;
