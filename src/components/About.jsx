import { useCallback, useState } from "react";
import Button from "./common/Button";
import SectionHeading from "./common/SectionHeading";
import ExpertiseList from "./common/ExpertiseList";
import AboutModal from "./AboutModal";
import { TargetIcon } from "./common/Icon";
import { coreExpertise } from "../data/site";

const About = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const closeModal = useCallback(() => setModalOpen(false), []);

  return (
    <section id="about" className="section">
      <div className="container grid gap-8 lg:grid-cols-[1fr,1.15fr] lg:gap-16 items-center">
        <div className="reveal-up">
          <SectionHeading title="About Me" classes="!mb-4" />
          <p className="text-slate-800 text-[15px] leading-[1.5] max-w-[42ch]">
            I&apos;m Harsh Pathak — a DevOps Engineer with a strong Full Stack background. I
            specialize in cloud infrastructure, CI/CD automation, containerization and scalable
            application deployment.
          </p>
          <Button
            label="Know More"
            icon="arrow_forward"
            variant="outline"
            onClick={() => setModalOpen(true)}
            classes="btn-pill !h-10 !px-7 mt-5"
          />
        </div>

        <div className="card reveal-up px-6 py-6 lg:px-8">
          <h3 className="flex items-center gap-3 text-xl font-bold text-slate-900 mb-4">
            <TargetIcon classes="w-8 h-8 text-blue-600" />
            Core Expertise
          </h3>
          <ExpertiseList items={coreExpertise} />
        </div>
      </div>

      <AboutModal open={modalOpen} onClose={closeModal} />
    </section>
  );
};

export default About;
