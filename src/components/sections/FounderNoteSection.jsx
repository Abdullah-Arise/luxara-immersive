import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import aboutUsImage from "../../assets/aboutus.png";

function FounderNoteSection() {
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

  const cardOpacity = useTransform(smoothProgress, [0.05, 0.2, 0.92], [0, 1, 1]);
  const cardScale = useTransform(smoothProgress, [0, 0.5, 1], [0.94, 1, 1.04]);
  const cardY = useTransform(smoothProgress, [0, 1], [70, -30]);

  // Label and title animations
  const labelOpacity = useTransform(smoothProgress, [0.08, 0.18], [0, 1]);
  const portaitOpacity = useTransform(smoothProgress, [0.12, 0.28], [0, 1]);
  const closingLabelOpacity = useTransform(smoothProgress, [0.22, 0.32], [0, 1]);
  const closingHeadingOpacity = useTransform(smoothProgress, [0.26, 0.38], [0, 1]);
  const closingCopyOpacity = useTransform(smoothProgress, [0.32, 0.46], [0, 0.8]);

  const lineOneOpacity = useTransform(
    smoothProgress,
    [0.1, 0.24, 0.36, 0.46],
    [0, 1, 1, 0]
  );
  const lineTwoOpacity = useTransform(
    smoothProgress,
    [0.42, 0.56, 0.7, 0.8],
    [0, 1, 1, 0]
  );
  const lineThreeOpacity = useTransform(
    smoothProgress,
    [0.76, 0.9, 1],
    [0, 1, 1]
  );

  const progressScale = useTransform(smoothProgress, [0, 1], [0, 1]);
  const progressOpacity = useTransform(smoothProgress, [0.86, 1], [1, 0.2]);

  return (
    <section ref={sectionRef} className="relative bg-zinc-950 text-zinc-50 md:h-[190vh]">
      <div className="overflow-hidden md:sticky md:top-0 md:h-screen">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-[8%] top-[18%] h-[18rem] w-[18rem] rounded-full bg-zinc-400/10 blur-[60px]" />
          <div className="absolute bottom-[8%] right-[12%] h-[16rem] w-[16rem] rounded-full bg-zinc-700/14 blur-[56px]" />
        </div>

        <div className="relative mx-auto grid min-h-screen w-full max-w-7xl grid-cols-1 items-center gap-14 px-6 py-20 md:px-10 md:py-0 lg:grid-cols-[1.2fr_1fr] lg:px-16">
          <motion.article
            style={{ opacity: cardOpacity, scale: cardScale, y: cardY }}
            className="rounded-[2.4rem] border border-zinc-700/60 bg-zinc-900/55 p-7 shadow-[0_48px_130px_rgba(0,0,0,0.56)] backdrop-blur-[2px] md:p-10 will-change-transform"
          >
            <motion.p 
              style={{ opacity: labelOpacity }}
              className="text-[11px] uppercase tracking-[0.34em] text-zinc-500"
            >
              Founder Note
            </motion.p>

            <div className="mt-7 space-y-5 text-zinc-200">
              <motion.p style={{ opacity: lineOneOpacity }} className="text-base leading-relaxed md:text-lg">
                Luxara started with one belief: luxury should feel quiet, intentional,
                and built to last beyond a single season.
              </motion.p>

              <motion.p style={{ opacity: lineTwoOpacity }} className="text-base leading-relaxed md:text-lg">
                We shape stainless steel with discipline, so each piece carries strength,
                clarity, and confidence in daily life.
              </motion.p>

              <motion.p style={{ opacity: lineThreeOpacity }} className="text-base leading-relaxed md:text-lg">
                Thank you for being part of this journey. The next chapter is crafted for you.
              </motion.p>
            </div>

            <div className="mt-10 flex items-center gap-4 border-t border-zinc-700/70 pt-6">
              <motion.img
                style={{ opacity: portaitOpacity }}
                src={aboutUsImage}
                alt="Abdullah founder portrait"
                loading="lazy"
                decoding="async"
                className="h-12 w-12 rounded-full border border-zinc-600/70 object-cover"
              />
              <motion.div style={{ opacity: portaitOpacity }}>
                <p className="text-sm uppercase tracking-[0.2em] text-zinc-200">Abdullah</p>
                <p className="text-[11px] uppercase tracking-[0.24em] text-zinc-500">
                  Founder, Luxara
                </p>
              </motion.div>
            </div>
          </motion.article>

          <div className="space-y-5">
            <motion.p 
              style={{ opacity: closingLabelOpacity }}
              className="text-[11px] uppercase tracking-[0.32em] text-zinc-500"
            >
              Closing Statement
            </motion.p>
            <motion.h2 
              style={{ opacity: closingHeadingOpacity }}
              className="text-4xl font-medium leading-[0.95] tracking-tight md:text-6xl"
            >
              Crafted For The
              <br />
              Long Run.
            </motion.h2>
            <motion.p 
              style={{ opacity: closingCopyOpacity }}
              className="max-w-md text-sm leading-relaxed text-zinc-300 md:text-base"
            >
              This final section replaces a traditional footer with an editorial sign-off,
              keeping motion, atmosphere, and narrative tempo consistent till the last scroll.
            </motion.p>

            <div className="pt-4">
              <p className="mb-2 text-[10px] uppercase tracking-[0.3em] text-zinc-500">Journey Progress</p>
              <div className="h-px w-full origin-left bg-zinc-800">
                <motion.div
                  style={{ scaleX: progressScale, opacity: progressOpacity }}
                  className="h-full origin-left bg-zinc-100"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FounderNoteSection;
