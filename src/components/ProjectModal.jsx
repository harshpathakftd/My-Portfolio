import PropTypes from "prop-types";
import Modal from "./common/Modal";
import Button from "./common/Button";

const ProjectModal = ({ project, onClose }) => (
  <Modal open={Boolean(project)} onClose={onClose} labelledBy="project-modal-title">
    {project && (
      <>
        <figure className="relative w-full aspect-[21/9] min-h-[200px] overflow-hidden bg-slate-100">
          <img src={project.imgSrc} alt={project.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
        </figure>

        <div className="px-6 sm:px-8 lg:px-10 pt-6 pb-8">
          <div className="mb-6">
            <h3 id="project-modal-title" className="headline-2 text-2xl sm:text-3xl mb-3">
              {project.title}
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs sm:text-sm text-blue-700 bg-blue-50 ring-1 ring-blue-100 px-3 py-1.5 rounded-lg font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <p className="text-slate-600 text-base leading-relaxed mb-8 max-w-3xl">
            {project.description}
          </p>

          {project.content?.length > 0 && (
            <div className="space-y-10 mb-8">
              {project.content.map((block, i) => (
                <div key={i} className="space-y-4">
                  {block.text && (
                    <p className="text-slate-600 text-sm sm:text-base leading-relaxed">{block.text}</p>
                  )}
                  {block.images?.length > 0 && (
                    <div
                      className={
                        block.images.length === 1 ? "w-full" : "grid grid-cols-1 sm:grid-cols-2 gap-3"
                      }
                    >
                      {block.images.map((src, j) => (
                        <figure key={j} className="rounded-xl overflow-hidden ring-1 ring-slate-200 bg-slate-100">
                          <img
                            src={src}
                            alt={`${project.title} screenshot ${j + 1}`}
                            className="w-full h-auto object-cover max-h-72"
                          />
                        </figure>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {project.projectLink && (
            <div className="pt-4 border-t border-slate-200">
              <Button
                href={project.projectLink}
                target="_blank"
                label="Visit project"
                icon="arrow_outward"
                classes="w-full sm:w-auto min-w-[200px]"
              />
            </div>
          )}
        </div>
      </>
    )}
  </Modal>
);

ProjectModal.propTypes = {
  project: PropTypes.object,
  onClose: PropTypes.func.isRequired,
};

export default ProjectModal;
