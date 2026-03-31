import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import braceletShowBannerImage from "../../assets/bracelet-show-banner-opt.webp";
import aboutUsImage from "../../assets/aboutus.png";

function MaterialStorySection() {
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const visualScale = useTransform(smoothProgress, [0, 1], [1, 1.34]);
  const visualY = useTransform(smoothProgress, [0, 1], [86, -54]);
  const visualRotate = useTransform(smoothProgress, [0, 1], [-7, 9]);
  const visualOpacity = useTransform(smoothProgress, [0, 0.2, 1], [0.5, 1, 1]);

  // Header section animations
  const headerOpacity = useTransform(smoothProgress, [0.02, 0.12], [0, 1]);
  const headingOpacity = useTransform(smoothProgress, [0.04, 0.16], [0, 1]);
  const badgeOpacity = useTransform(smoothProgress, [0.06, 0.18], [0, 1]);
  const subtextOpacity = useTransform(smoothProgress, [0.08, 0.22], [0, 0.8]);

  const lineOneOpacity = useTransform(
    smoothProgress,
    [0.08, 0.2, 0.34, 0.44],
    [0, 1, 1, 0]
  );
  const lineTwoOpacity = useTransform(
    smoothProgress,
    [0.36, 0.48, 0.62, 0.72],
    [0, 1, 1, 0]
  );
  const lineThreeOpacity = useTransform(
    smoothProgress,
    [0.66, 0.78, 0.92, 1],
    [0, 1, 1, 0]
  );

  return (
    <section ref={sectionRef} className="relative bg-zinc-950 text-zinc-50 md:h-[220vh]">
      <div className="overflow-hidden md:sticky md:top-0 md:h-screen">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute right-[12%] top-1/2 h-[30rem] w-[30rem] -translate-y-1/2 rounded-full bg-zinc-300/10 blur-[84px]" />
          <div className="absolute bottom-[-11rem] left-[12%] h-[24rem] w-[24rem] rounded-full bg-zinc-600/10 blur-[72px]" />
        </div>

        <div className="mx-auto grid min-h-screen w-full max-w-7xl grid-cols-1 gap-16 px-6 py-16 md:px-10 md:py-20 lg:grid-cols-2 lg:items-center lg:px-16">
          <div className="relative z-10 space-y-7">
            <motion.p 
              style={{ opacity: headerOpacity }}
              className="text-[11px] uppercase tracking-[0.34em] text-zinc-500"
            >
              Material Narrative
            </motion.p>

            <motion.div 
              style={{ opacity: badgeOpacity }}
              className="inline-flex items-center gap-3 rounded-full border border-zinc-700/70 bg-zinc-900/60 px-3 py-2 backdrop-blur-[2px]"
            >
              <img
                src={aboutUsImage}
                alt="Luxara atelier insignia"
                loading="lazy"
                decoding="async"
                className="h-7 w-7 rounded-full object-cover"
              />
              <span className="text-[10px] uppercase tracking-[0.28em] text-zinc-300">
                Atelier Craft Story
              </span>
            </motion.div>

            <motion.h2 
              style={{ opacity: headingOpacity }}
              className="text-4xl font-medium leading-[0.95] tracking-tight md:text-5xl lg:text-6xl"
            >
              Stainless Steel,
              <br />
              Elevated To Ritual.
            </motion.h2>

            <motion.p 
              style={{ opacity: subtextOpacity }}
              className="max-w-lg text-sm leading-relaxed text-zinc-300 md:text-base"
            >
              Every surface is engineered to keep brilliance and reject trend fatigue.
              Scroll through this scene and the form pushes forward with a measured,
              editorial rhythm.
            </motion.p>

            <div className="relative h-16 max-w-xl">
              <motion.p
                style={{ opacity: lineOneOpacity }}
                className="absolute inset-0 text-sm uppercase tracking-[0.28em] text-zinc-300"
              >
                Brushed edges for subtle contrast.
              </motion.p>

              <motion.p
                style={{ opacity: lineTwoOpacity }}
                className="absolute inset-0 text-sm uppercase tracking-[0.28em] text-zinc-300"
              >
                Precision-polished center for glow.
              </motion.p>

              <motion.p
                style={{ opacity: lineThreeOpacity }}
                className="absolute inset-0 text-sm uppercase tracking-[0.28em] text-zinc-300"
              >
                A premium finish that feels permanent.
              </motion.p>
            </div>
          </div>

          <div className="relative flex items-center justify-center">
            <motion.div
              style={{
                scale: visualScale,
                y: visualY,
                rotate: visualRotate,
                opacity: visualOpacity
              }}
              className="relative flex h-[20rem] w-full max-w-[30rem] items-center justify-center rounded-[2.4rem] border border-zinc-700/60 bg-zinc-900/50 shadow-[0_42px_120px_rgba(0,0,0,0.55)] backdrop-blur-[2px] will-change-transform md:h-[29rem]"
            >
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-zinc-950/25 via-transparent to-zinc-950/10" />
              <img
                src={braceletShowBannerImage}
                alt="Luxara bracelet show visual"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-center"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default MaterialStorySection;
