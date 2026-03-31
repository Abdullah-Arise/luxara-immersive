import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import GlassNavbar from "../layout/GlassNavbar";
import { NAV_LINKS } from "../../constants/navigation";
import heroBannerImage from "../../assets/luxara-hero-opt.webp";
import newArrivalImage from "../../assets/new-arrival-opt.webp";

function HeroSection() {
  const heroSectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: heroSectionRef,
    offset: ["start start", "end end"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const jewelScale = useTransform(smoothProgress, [0, 1], [1, 1.5]);
  const jewelRotate = useTransform(smoothProgress, [0, 1], [0, 360]);
  const jewelOpacity = useTransform(smoothProgress, [0, 0.15, 0.35], [0.45, 0.8, 1]);

  const storyHeadingOneOpacity = useTransform(
    smoothProgress,
    [0.08, 0.2, 0.36, 0.46],
    [0, 1, 1, 0]
  );
  const storyHeadingTwoOpacity = useTransform(
    smoothProgress,
    [0.38, 0.5, 0.64, 0.74],
    [0, 1, 1, 0]
  );
  const storyHeadingThreeOpacity = useTransform(
    smoothProgress,
    [0.66, 0.78, 0.92, 1],
    [0, 1, 1, 0]
  );

  // Heading text staggered reveal
  const headingLineOneOpacity = useTransform(smoothProgress, [0.02, 0.14], [0, 1]);
  const headingLineTwoOpacity = useTransform(smoothProgress, [0.06, 0.18], [0, 1]);
  const subtitleOpacity = useTransform(smoothProgress, [0.04, 0.16], [0, 1]);
  const copyTextOpacity = useTransform(smoothProgress, [0.08, 0.22], [0, 0.8]);

  const progressTrackScale = useTransform(smoothProgress, [0, 1], [0, 1]);
  const progressTrackOpacity = useTransform(smoothProgress, [0.88, 1], [1, 0.3]);

  return (
    <section
      ref={heroSectionRef}
      className="relative h-[300vh] overflow-clip bg-zinc-950 text-zinc-50"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 opacity-20">
          <img
            src={heroBannerImage}
            alt="Luxara hero backdrop"
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover object-center"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/65 via-zinc-950/45 to-zinc-950" />
        <div className="absolute left-1/2 top-[22%] h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-zinc-600/10 blur-[90px]" />
        <div className="absolute bottom-[-12rem] left-1/2 h-[28rem] w-[64rem] -translate-x-1/2 rounded-full bg-zinc-400/5 blur-[72px]" />
      </div>

      <div className="sticky top-0 flex h-screen flex-col">
        <GlassNavbar links={NAV_LINKS} />

        <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col px-6 pb-12 pt-12 md:px-10 lg:px-16">
          <div className="max-w-3xl space-y-8">
            <motion.p 
              style={{ opacity: subtitleOpacity }}
              className="text-[11px] uppercase tracking-[0.35em] text-zinc-400"
            >
              Luxury Stainless Steel Jewelry
            </motion.p>

            <motion.h1 
              style={{ opacity: headingLineOneOpacity }}
              className="text-4xl font-medium leading-[0.95] tracking-tight md:text-6xl lg:text-7xl"
            >
              Quiet Luxury,
              <br />
              Cast In Steel.
            </motion.h1>

            <motion.p 
              style={{ opacity: copyTextOpacity }}
              className="max-w-xl text-sm leading-relaxed text-zinc-300 md:text-base md:leading-relaxed"
            >
              Your uploaded campaign visual now drives the center stage.
              As users scroll, the form rotates through light and shadow while
              editorial headlines fade through a luxury story arc.
            </motion.p>
          </div>

          <div className="relative flex flex-1 items-center justify-center py-14 md:py-20">
            <motion.div
              style={{
                scale: jewelScale,
                rotate: jewelRotate,
                opacity: jewelOpacity
              }}
              className="flex h-[22rem] w-full max-w-4xl items-center justify-center rounded-[2.75rem] border border-zinc-700/55 bg-zinc-900/45 px-8 text-center shadow-[0_40px_120px_rgba(0,0,0,0.55)] backdrop-blur-[2px] will-change-transform md:h-[26rem]"
            >
              <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-[2.2rem]">
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(255,255,255,0.1)_0%,rgba(24,24,27,0)_60%)]" />
                <img
                  src={newArrivalImage}
                  alt="Luxara new arrival jewelry"
                  loading="eager"
                  decoding="async"
                  className="relative h-[84%] w-auto object-contain drop-shadow-[0_26px_70px_rgba(245,247,250,0.25)]"
                />
                <div className="pointer-events-none absolute bottom-7 left-1/2 -translate-x-1/2 space-y-2">
                  <p className="text-[10px] uppercase tracking-[0.34em] text-zinc-500">
                    New Arrival Spotlight
                  </p>
                  <div className="mx-auto h-px w-28 bg-zinc-700/80" />
                </div>
              </div>
            </motion.div>

            <div className="pointer-events-none absolute inset-x-0 bottom-[8%] mx-auto h-20 max-w-5xl">
              <motion.h2
                style={{ opacity: storyHeadingOneOpacity }}
                className="absolute inset-0 flex items-center justify-center text-center text-base uppercase tracking-[0.36em] text-zinc-200 md:text-lg"
              >
                Precision In Every Curve
              </motion.h2>

              <motion.h2
                style={{ opacity: storyHeadingTwoOpacity }}
                className="absolute inset-0 flex items-center justify-center text-center text-base uppercase tracking-[0.36em] text-zinc-200 md:text-lg"
              >
                Brushed Steel, Sculpted Light
              </motion.h2>

              <motion.h2
                style={{ opacity: storyHeadingThreeOpacity }}
                className="absolute inset-0 flex items-center justify-center text-center text-base uppercase tracking-[0.36em] text-zinc-200 md:text-lg"
              >
                Built To Outlast Trends
              </motion.h2>
            </div>
          </div>

          <div className="space-y-3 pb-4">
            <p className="text-[11px] uppercase tracking-[0.3em] text-zinc-500">
              Scroll To Continue
            </p>
            <div className="h-px w-full origin-left bg-zinc-800">
              <motion.div
                style={{ scaleX: progressTrackScale, opacity: progressTrackOpacity }}
                className="h-full origin-left bg-zinc-100"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
