import Button from "./common/Button";
import CtaBackground from "./CtaBackground";
import { SendOutlineIcon, MailOutlineIcon } from "./common/Icon";
import { CONTACT_EMAIL } from "../data/site";

const BUTTON_CLASSES = "btn-pill !h-10 !px-7 !gap-3 !text-[15px] !font-bold !shadow-none";

const CallToAction = () => (
  <section className="section">
    <div className="container">
      <div className="reveal-up relative overflow-hidden rounded-[22px] bg-blue-600 px-6 py-7 lg:px-10 lg:py-[26px] flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between shadow-[0_12px_30px_rgba(11,99,224,0.18)]">
        <CtaBackground />

        <div className="relative text-white">
          <h2 className="text-[26px] lg:text-[29px] font-extrabold leading-tight tracking-tight">
            Let&apos;s Work Together
          </h2>
          <p className="mt-2 text-[15px] lg:text-base leading-snug max-w-[34ch]">
            Have a DevOps, Cloud or Full Stack project? Let&apos;s discuss how I can help.
          </p>
        </div>

        <div className="relative flex flex-wrap items-center gap-5 lg:mr-6">
          <Button
            href={`mailto:${CONTACT_EMAIL}`}
            label="Hire Me for a Project"
            icon={<SendOutlineIcon classes="w-[19px] h-[19px]" />}
            iconPosition="left"
            variant="light"
            classes={BUTTON_CLASSES}
          />
          <Button
            href="#contact"
            label="Contact Me"
            icon={<MailOutlineIcon classes="w-[19px] h-[19px]" />}
            iconPosition="left"
            variant="ghostLight"
            classes={BUTTON_CLASSES + " !ring-[1.5px] !ring-white/90"}
          />
        </div>
      </div>
    </div>
  </section>
);

export default CallToAction;
