import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import saleBannerImage from "../../assets/sale-banner-opt.webp";
import pageFourImage from "../../assets/page-4-opt.webp";
import smallWidthBannerImage from "../../assets/small-width-banner-opt.webp";

function ClosingCinematicSection() {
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

  const visualScale = useTransform(smoothProgress, [0, 1], [0.9, 1.28]);
  const visualRotate = useTransform(smoothProgress, [0, 1], [-14, 8]);
  const visualY = useTransform(smoothProgress, [0, 1], [80, -20]);

  const titleOpacity = useTransform(smoothProgress, [0.08, 0.22, 0.9], [0, 1, 1]);
  const copyOpacity = useTransform(smoothProgress, [0.18, 0.36, 0.9], [0, 1, 1]);
  const buttonOpacity = useTransform(smoothProgress, [0.28, 0.46, 1], [0, 1, 1]);
  const buttonScale = useTransform(smoothProgress, [0.28, 0.46, 0.68], [0.85, 1, 1.02]);
  const ctaContainerOpacity = useTransform(smoothProgress, [0.38, 0.56, 1], [0, 1, 1]);

  return (
    <section ref={sectionRef} className="relative bg-zinc-950 text-zinc-50 md:h-[170vh]">
      <div className="overflow-hidden md:sticky md:top-0">
        <div className="relative mx-auto flex min-h-screen w-full max-w-7xl items-center px-6 py-20 md:h-screen md:px-10 md:py-0 lg:px-16">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute right-[8%] top-[16%] h-[20rem] w-[20rem] rounded-full bg-zinc-500/14 blur-[64px]" />
            <div className="absolute bottom-[14%] left-[12%] h-[16rem] w-[16rem] rounded-full bg-zinc-700/12 blur-[56px]" />
          </div>

          <div className="relative z-10 grid w-full grid-cols-1 items-center gap-14 lg:grid-cols-[1fr_1.1fr]">
            <div className="space-y-7">
              <motion.p
                style={{ opacity: titleOpacity }}
                className="text-[11px] uppercase tracking-[0.34em] text-zinc-500"
              >
                Private Drop Access
              </motion.p>

              <motion.h2
                style={{ opacity: titleOpacity }}
                className="text-4xl font-medium leading-[0.96] tracking-tight md:text-6xl"
              >
                Join the Luxara
                <br />
                Inner Circle.
              </motion.h2>

              <motion.p
                style={{ opacity: copyOpacity }}
                className="max-w-xl text-sm leading-relaxed text-zinc-300 md:text-base"
              >
                Secure early access to limited runs, atelier notes, and first-look drops
                built for buyers who value precision over noise.
              </motion.p>

              <motion.div
                style={{ opacity: copyOpacity }}
                className="overflow-hidden rounded-full border border-zinc-700/70 bg-zinc-900/70"
              >
                <img
                  src={smallWidthBannerImage}
                  alt="Luxara editorial strip"
                  loading="lazy"
                  decoding="async"
                  className="h-12 w-full object-cover"
                />
              </motion.div>

              <motion.button
                type="button"
                style={{ opacity: buttonOpacity, scale: buttonScale }}
                className="rounded-full border border-zinc-200/60 bg-zinc-50 px-7 py-3 text-xs uppercase tracking-[0.28em] text-zinc-950 transition-colors duration-300 hover:bg-zinc-200 will-change-transform"
              >
                Request Invitation
              </motion.button>
            </div>

            <div className="relative flex items-center justify-center lg:justify-end">
              <motion.div
                style={{
                  scale: visualScale,
                  rotate: visualRotate,
                  y: visualY
                }}
                className="flex h-[20rem] w-full max-w-[28rem] items-center justify-center rounded-[2.4rem] border border-zinc-700/60 bg-zinc-900/55 p-8 shadow-[0_48px_130px_rgba(0,0,0,0.56)] backdrop-blur-[2px] will-change-transform md:h-[28rem]"
              >
                <img
                  src={saleBannerImage}
                  alt="Luxara sale banner visual"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full rounded-[1.6rem] object-cover object-center"
                />
              </motion.div>

              <motion.div
                style={{ opacity: copyOpacity }}
                className="pointer-events-none absolute right-0 top-2/3 hidden h-28 w-28 rotate-6 overflow-hidden rounded-2xl border border-zinc-600/80 shadow-[0_22px_50px_rgba(0,0,0,0.45)] md:block"
              >
                <img
                  src={pageFourImage}
                  alt="Luxara collection page four"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ClosingCinematicSection;
