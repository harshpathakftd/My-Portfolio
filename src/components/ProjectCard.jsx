import PropTypes from "prop-types";
import Icon from "./common/Icon";

const MAX_TAGS = 4;

const ProjectCard = ({ imgSrc, title, category, summary, tags, classes = "", onClick }) => (
  <div
    role="button"
    tabIndex={0}
    onClick={onClick}
    onKeyDown={(e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        onClick();
      }
    }}
    className={
      "card card-hover group cursor-pointer overflow-hidden flex flex-col !ring-0 !rounded-[18px] !shadow-[0_10px_34px_rgba(37,99,235,0.1)] " +
      classes
    }
  >
    <figure className="relative img-box aspect-[8/3]">
      <img
        src={imgSrc}
        alt={title}
        loading="lazy"
        className="img-cover transition-transform duration-500 group-hover:scale-105"
      />
      {category && (
        <span className="absolute right-3.5 bottom-3 px-3.5 py-1.5 rounded-full bg-white text-blue-600 text-[13px] font-bold shadow-[0_4px_14px_rgba(15,23,42,0.18)]">
          {category}
        </span>
      )}
    </figure>

    <div className="flex flex-col flex-1 px-[18px] pt-4 pb-[18px]">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="text-[19px] font-extrabold text-slate-900 leading-tight">{title}</h3>
          <p className="text-sm text-slate-700 mt-2 leading-[1.4] max-w-[30ch]">{summary}</p>
        </div>
        <span className="w-8 h-8 rounded-full bg-blue-600 text-white grid place-items-center shrink-0 shadow-[0_4px_12px_rgba(37,99,235,0.35)] transition-transform duration-300 group-hover:translate-x-0.5">
          <Icon name="arrow_forward" classes="text-lg" />
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-1.5 xl:gap-2 mt-auto pt-4">
        {tags.slice(0, MAX_TAGS).map((label) => (
          <span key={label} className="tag">
            {label}
          </span>
        ))}
      </div>
    </div>
  </div>
);

ProjectCard.propTypes = {
  imgSrc: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  category: PropTypes.string,
  summary: PropTypes.string,
  tags: PropTypes.array.isRequired,
  classes: PropTypes.string,
  onClick: PropTypes.func.isRequired,
};

export default ProjectCard;
