import PropTypes from "prop-types";
import Icon from "./common/Icon";

const STARS = [0, 1, 2, 3, 4];

const ReviewCard = ({ content, imgSrc, name, company }) => (
  <div className="card !ring-0 !rounded-[18px] !shadow-[0_8px_26px_rgba(37,99,235,0.1)] px-[22px] py-5 flex flex-col w-full shrink-0 snap-start md:w-[calc(50%-14px)]">
    <div className="flex items-center gap-0.5 mb-3 text-[#f5b50a]">
      {STARS.map((i) => (
        <Icon key={i} name="star" filled classes="text-[24px]" />
      ))}
    </div>

    <p className="text-slate-900 text-[15px] font-medium leading-[1.55] mb-4">&ldquo;{content}&rdquo;</p>

    <div className="flex items-center gap-3 mt-auto">
      <figure className="img-box rounded-full w-[46px] h-[46px] shrink-0">
        <img src={imgSrc} alt={name} width={46} height={46} loading="lazy" className="img-cover" />
      </figure>
      <div className="leading-tight">
        <p className="text-[15px] font-extrabold text-slate-900">{name}</p>
        <p className="text-[15px] text-slate-700 mt-0.5">{company}</p>
      </div>
    </div>
  </div>
);

ReviewCard.propTypes = {
  content: PropTypes.string.isRequired,
  imgSrc: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  company: PropTypes.string.isRequired,
};

export default ReviewCard;
