import SkillCard from "./SkillCard";
import SectionHeading from "./common/SectionHeading";
import { skills } from "../data/skills";

const Skill = () => (
  <section id="skills" className="section">
    <div className="container">
      <SectionHeading title="Tech Stack" classes="reveal-up" />

      <div className="grid gap-3.5 grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-[repeat(10,minmax(0,1fr))]">
        {skills.map(({ imgSrc, label }, index) => (
          <SkillCard
            key={label}
            imgSrc={imgSrc}
            label={label}
            classes="skill-item"
            style={{ animationDelay: `${index * 40}ms` }}
          />
        ))}
      </div>
    </div>
  </section>
);

export default Skill;
