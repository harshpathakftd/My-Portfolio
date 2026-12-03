import PropTypes from "prop-types";
import Modal from "./common/Modal";
import ExpertiseList from "./common/ExpertiseList";
import { aboutDetails, coreExpertise } from "../data/site";

const AboutModal = ({ open, onClose }) => (
  <Modal open={open} onClose={onClose} labelledBy="about-modal-title">
    <div className="px-6 sm:px-8 lg:px-10 pt-16 pb-8">
      <h3 id="about-modal-title" className="headline-2 text-2xl sm:text-3xl mb-5">
        About Me
      </h3>

      <div className="space-y-4 text-slate-700 text-[15px] leading-relaxed">
        {aboutDetails.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      <h4 className="text-lg font-bold text-slate-900 mt-8 mb-4">Core Expertise</h4>
      <ExpertiseList items={coreExpertise} />
    </div>
  </Modal>
);

AboutModal.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
};

export default AboutModal;
