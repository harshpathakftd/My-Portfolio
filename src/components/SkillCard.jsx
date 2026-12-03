import PropTypes from "prop-types";

const SkillCard = ({ imgSrc, label, classes = "", style }) => (
  <div
    style={style}
    className={
      "flex flex-col items-center justify-center gap-2 py-3.5 px-2 bg-white rounded-[14px] shadow-[0_6px_22px_rgba(37,99,235,0.09)] transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(37,99,235,0.16)] " +
      classes
    }
  >
    <img src={imgSrc} width={36} height={36} alt="" className="object-contain w-9 h-9" />
    <h3 className="text-[13px] font-bold text-slate-900 text-center leading-none">{label}</h3>
  </div>
);

SkillCard.propTypes = {
  imgSrc: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  classes: PropTypes.string,
  style: PropTypes.object,
};

export default SkillCard;
