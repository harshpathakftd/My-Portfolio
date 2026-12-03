import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import Button from "./common/Button";
import HeroBlob from "./HeroBlob";
import { MedalIcon } from "./common/Icon";
import { heroTech, CV_URL } from "../data/site";

const Hero = () => {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from(".hero-anim", { opacity: 0, y: 24, duration: 0.6, stagger: 0.1 })
        .from(".hero-visual", { opacity: 0, x: 40, scale: 0.96, duration: 0.8 }, "-=0.7");
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} id="home" className="relative pt-28 lg:pt-32 overflow-hidden">
      <div className="container items-center lg:grid lg:grid-cols-[minmax(0,500px),minmax(0,1fr)] lg:gap-4">
        {/* Left: content */}
        <div className="relative z-10">
          <div className="hero-anim chip mb-6">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
            </span>
            Available for Work
          </div>

          <h1 className="hero-anim headline-1 !font-extrabold lg:!text-[42px] xl:!text-[52px]">
            DevOps Engineer &amp;
            <span className="block text-blue-600">Full Stack Developer</span>
          </h1>

          <p className="hero-anim text-slate-700 text-base lg:text-[17px] max-w-[40ch] mt-4 mb-6 leading-relaxed">
            Building scalable infrastructure, CI/CD &amp; cloud automation — plus full-stack
            solutions when the project needs it.
          </p>

          <ul className="hero-anim flex flex-wrap items-center gap-2.5 mb-8">
            {heroTech.map(({ label, imgSrc, logoOnly }) => (
              <li key={label} className="chip-tech">
                {logoOnly ? (
                  // Wordmark logos already contain the name
                  <img src={imgSrc} alt={label} width={48} height={28} className="w-12 h-7 object-contain scale-[1.7]" />
                ) : (
                  <>
                    <img src={imgSrc} alt="" width={24} height={24} className="w-6 h-6 object-contain" />
                    {label}
                  </>
                )}
              </li>
            ))}
          </ul>

          <div className="hero-anim flex flex-wrap items-center gap-4">
            <Button
              href={CV_URL}
              label="Download CV"
              leadingIcon="download"
              icon="arrow_forward"
              download="Harsh_Pathak_Resume.pdf"
              classes="!px-6 !shadow-[0_6px_16px_rgba(37,99,235,0.22)]"
            />
            <Button
              href="#contact"
              label="Contact Me"
              icon="arrow_forward"
              variant="outline"
              classes="!px-8 !ring-2 !font-bold"
            />
          </div>
        </div>

        {/* Right: photo on layered blue blobs */}
        <div className="hero-visual relative mt-12 lg:mt-0">
          <div className="relative w-full max-w-[620px] ml-auto aspect-[440/305]">
            <HeroBlob />

            <img
              src="/images/sst.png"
              width={720}
              height={720}
              alt="Harsh Pathak"
              className="absolute bottom-0 left-[45%] -translate-x-1/2 w-[68%] z-10"
            />

            {/* Experience card */}
            <div className="hero-float card absolute z-20 left-[68.5%] top-[46%] flex flex-col items-center text-center px-4 py-3 !rounded-2xl">
              <div className="flex items-center gap-2">
                <MedalIcon classes="w-8 h-8 text-blue-600" />
                <span className="text-[34px] font-extrabold leading-none text-blue-700">4+</span>
              </div>
              <p className="text-[15px] font-bold leading-tight text-slate-900 mt-2">
                Years
                <br />
                Experience
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
