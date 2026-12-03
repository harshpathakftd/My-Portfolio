import { useRef } from "react";
import ReviewCard from "./ReviewCard";
import SectionHeading from "./common/SectionHeading";
import Icon from "./common/Icon";
import Reveal from "./common/Reveal";
import { reviews } from "../data/reviews";

const CHEVRON_CLASSES = "text-[26px] [font-variation-settings:'FILL'_0,'wght'_600]";

const Review = () => {
  const trackRef = useRef(null);

  // Scroll one "page" (visible width) left/right
  const scrollBy = (direction) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({ left: direction * track.clientWidth, behavior: "smooth" });
  };

  return (
    <section id="reviews" className="section">
      <div className="container">
        <SectionHeading title="What Clients Say" classes="reveal-up" />

        <Reveal classes="flex items-center gap-[15px] lg:-mx-[21px]">
          <button type="button" className="round-btn shrink-0 max-md:hidden" onClick={() => scrollBy(-1)} aria-label="Previous reviews">
            <Icon name="chevron_left" classes={CHEVRON_CLASSES} />
          </button>

          <div
            ref={trackRef}
            className="flex gap-7 flex-1 min-w-0 overflow-x-auto snap-x snap-mandatory scroll-smooth px-4 scroll-px-4 -mx-3 py-10 -my-10 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {reviews.map((review) => (
              <ReviewCard key={review.name} {...review} />
            ))}
          </div>

          <button type="button" className="round-btn shrink-0 max-md:hidden" onClick={() => scrollBy(1)} aria-label="Next reviews">
            <Icon name="chevron_right" classes={CHEVRON_CLASSES} />
          </button>
        </Reveal>
      </div>
    </section>
  );
};

export default Review;
