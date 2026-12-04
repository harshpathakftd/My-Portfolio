import PropTypes from "prop-types";
import Modal from "./common/Modal";
import Button from "./common/Button";
import ExpertiseList from "./common/ExpertiseList";
import SectionTitle from "./common/SectionTitle";
import CaseStudy from "./CaseStudy";

const ProjectModal = ({ project, onClose }) => {
  // The cover already shows the first image, so the gallery lists the rest
  const gallery = project?.images?.slice(1) ?? [];

  return (
    <Modal open={Boolean(project)} onClose={onClose} labelledBy="project-modal-title">
      {project && (
        <>
          <figure className="relative w-full aspect-[21/9] min-h-[200px] overflow-hidden bg-slate-100">
            <img src={project.imgSrc} alt={project.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 via-transparent to-transparent pointer-events-none" />
            {project.category && (
              <span className="absolute left-5 bottom-4 px-3.5 py-1.5 rounded-full bg-white text-blue-600 text-[13px] font-bold shadow-[0_4px_14px_rgba(15,23,42,0.2)]">
                {project.category}
              </span>
            )}
          </figure>

          <div className="px-6 sm:px-8 lg:px-10 pt-7 pb-9">
            <h3 id="project-modal-title" className="headline-2 text-2xl sm:text-3xl mb-3">
              {project.title}
            </h3>

            <div className="flex flex-wrap gap-2 mb-5">
              {project.tags.map((tag) => (
                <span key={tag} className="tag">
                  {tag}
                </span>
              ))}
            </div>

            <p className="text-slate-700 text-[15px] leading-relaxed max-w-3xl">{project.description}</p>

            <section className="mt-7 rounded-2xl bg-blue-50/70 ring-1 ring-blue-100 p-5 sm:p-6">
              <SectionTitle icon="rocket_launch">What I Delivered</SectionTitle>
              <ExpertiseList items={project.highlights} twoColumns />
            </section>

            {project.caseStudy && <CaseStudy caseStudy={project.caseStudy} />}

            {gallery.length > 0 && (
              <section className="mt-8">
                <SectionTitle icon="photo_library">Screenshots</SectionTitle>
                <div className="grid gap-3 sm:grid-cols-2 items-start">
                  {gallery.map((src, i) => (
                    <figure
                      key={src}
                      className="rounded-xl overflow-hidden ring-1 ring-slate-200 bg-slate-100 shadow-[0_6px_18px_rgba(37,99,235,0.08)]"
                    >
                      <img
                        src={src}
                        alt={`${project.title} screenshot ${i + 2}`}
                        loading="lazy"
                        className="w-full h-auto object-cover max-h-72"
                      />
                    </figure>
                  ))}
                </div>
              </section>
            )}

            {(project.projectLink || project.githubLink) && (
              <div className="mt-8 pt-6 border-t border-slate-200 flex flex-col sm:flex-row gap-3">
                {project.projectLink && (
                  <Button
                    href={project.projectLink}
                    target="_blank"
                    label="Visit project"
                    icon="arrow_outward"
                    classes="btn-pill !px-7 w-full sm:w-auto min-w-[200px]"
                  />
                )}
                {project.githubLink && (
                  <Button
                    href={project.githubLink}
                    target="_blank"
                    label="View on GitHub"
                    icon="code"
                    variant="outline"
                    classes="!px-7 w-full sm:w-auto min-w-[200px]"
                  />
                )}
              </div>
            )}
          </div>
        </>
      )}
    </Modal>
  );
};

ProjectModal.propTypes = {
  project: PropTypes.object,
  onClose: PropTypes.func.isRequired,
};

export default ProjectModal;
