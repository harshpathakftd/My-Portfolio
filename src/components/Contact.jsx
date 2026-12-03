/**
 * @copyright 2024 codewithsadee
 * @license Apache-2.0
 */

import Button from "./common/Button";
import { PaperPlaneIcon, MailOutlineIcon } from "./common/Icon";
import SectionHeading from "./common/SectionHeading";
import SocialLinks from "./common/SocialLinks";
import Reveal from "./common/Reveal";
import { CONTACT_EMAIL } from "../data/site";

const Contact = () => {
  return (
    <section id="contact" className="section">
      <div className="container">
        <Reveal classes="card !ring-0 !rounded-3xl !shadow-[0_14px_44px_rgba(37,99,235,0.1)] p-6 lg:p-10 lg:grid lg:grid-cols-2 lg:gap-14">

          <div className="mb-10 lg:mb-0 lg:flex lg:flex-col">
            <SectionHeading title="Get In Touch" classes="reveal-up" />

            <p className="text-slate-700 text-[15px] leading-relaxed max-w-[42ch] reveal-up">
              Whether it&apos;s infrastructure, CI/CD, cloud, or full-stack development — let&apos;s discuss your next project.
            </p>

            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="reveal-up mt-6 inline-flex w-fit items-center gap-3 group"
            >
              <span className="w-11 h-11 grid place-items-center rounded-xl bg-blue-50 text-blue-600 transition-colors duration-300 group-hover:bg-blue-600 group-hover:text-white">
                <MailOutlineIcon classes="w-5 h-5" />
              </span>
              <span className="leading-tight">
                <span className="block text-xs font-semibold text-slate-500">Email me at</span>
                <span className="block text-[15px] font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                  {CONTACT_EMAIL}
                </span>
              </span>
            </a>

            <SocialLinks classes="mt-8 lg:mt-auto" tileClasses="reveal-up" />
          </div>

          <form
            action={`https://formsubmit.co/${CONTACT_EMAIL}`}
            method="POST"
          >
            <input type="hidden" name="_subject" value="Portfolio contact form" />
            <input type="hidden" name="_captcha" value="false" />
            <input type="hidden" name="_template" value="table" />

            <div className="md:grid md:grid-cols-2 md:gap-3">
              <div className="mb-4">
                <label htmlFor="name" className="label">Name</label>
                <input
                  type="text"
                  name="name"
                  id="name"
                  autoComplete="name"
                  required
                  placeholder="Harsh Pathak"
                  className="text-field"
                />
              </div>

              <div className="mb-4">
                <label htmlFor="email" className="label">Email</label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  autoComplete="email"
                  required
                  placeholder="harsh@example.com"
                  className="text-field"
                />
              </div>
            </div>

            <div className="mb-5">
              <label htmlFor="message" className="label">Message</label>
              <textarea
                name="message"
                id="message"
                placeholder="Hi!"
                required
                className="text-field resize-y min-h-32 max-h-80"
              ></textarea>
            </div>

            <Button
              type="submit"
              label="Send Message"
              icon={<PaperPlaneIcon classes="w-[17px] h-[17px]" />}
              iconPosition="right"
              classes="btn-pill !h-11 !px-7 !gap-2.5 w-full sm:w-auto max-w-full"
            />
          </form>
        </Reveal>
      </div>
    </section>
  )
}

export default Contact