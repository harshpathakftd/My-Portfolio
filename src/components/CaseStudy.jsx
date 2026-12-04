import PropTypes from "prop-types";
import Icon from "./common/Icon";
import ExpertiseList from "./common/ExpertiseList";
import SectionTitle from "./common/SectionTitle";

/**
 * Problem -> Approach -> Results -> Lessons write-up for a project.
 * Only fields that exist on `caseStudy` are rendered.
 */
const CaseStudy = ({ caseStudy }) => {
  const blocks = [
    { key: "problem", title: "Problem", icon: "report_problem", text: caseStudy.problem },
    { key: "approach", title: "Approach", icon: "build_circle", items: caseStudy.approach },
    { key: "results", title: "Results", icon: "trending_up", items: caseStudy.results },
    { key: "lessons", title: "Lessons Learned", icon: "lightbulb", items: caseStudy.lessons },
  ].filter((block) => block.text || block.items?.length);

  return (
    <section className="mt-8">
      <SectionTitle icon="auto_stories">Case Study</SectionTitle>

      {caseStudy.architecture && (
        <figure className="mb-4 rounded-xl overflow-hidden ring-1 ring-slate-200 bg-white p-3">
          <img
            src={caseStudy.architecture}
            alt="Architecture diagram"
            loading="lazy"
            className="w-full h-auto"
          />
        </figure>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        {blocks.map(({ key, title, icon, text, items }) => (
          <div key={key} className="rounded-2xl ring-1 ring-slate-200 bg-white p-5">
            <h5 className="flex items-center gap-2 text-[15px] font-bold text-slate-900 mb-3">
              <Icon name={icon} classes="text-lg text-blue-600" />
              {title}
            </h5>
            {text ? (
              <p className="text-[15px] leading-relaxed text-slate-700">{text}</p>
            ) : (
              <ExpertiseList items={items} />
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

CaseStudy.propTypes = {
  caseStudy: PropTypes.shape({
    problem: PropTypes.string,
    approach: PropTypes.arrayOf(PropTypes.string),
    results: PropTypes.arrayOf(PropTypes.string),
    lessons: PropTypes.arrayOf(PropTypes.string),
    architecture: PropTypes.string,
  }).isRequired,
};

export default CaseStudy;
