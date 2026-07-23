import { ChevronLeft, ChevronRight } from "lucide-react";
import { useSwiper } from "swiper/react";

const HeroNavigation = () => {
  const swiper = useSwiper();

  return (
    <>
      {/* Left */}
      <button
        onClick={() => swiper.slidePrev()}
        className="absolute left-6 top-1/2 z-30 flex h-14 w-14 -translate-y-1/2 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md transition hover:bg-[#C9A227]"
      >
        <ChevronLeft size={26} />
      </button>

      {/* Right */}
      <button
        onClick={() => swiper.slideNext()}
        className="absolute right-6 top-1/2 z-30 flex h-14 w-14 -translate-y-1/2 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md transition hover:bg-[#C9A227]"
      >
        <ChevronRight size={26} />
      </button>
    </>
  );
};

export default HeroNavigation;