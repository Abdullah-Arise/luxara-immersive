import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import newArrivalImage from "../../assets/new-arrival-opt.webp";
import pageOneImage from "../../assets/page-1-opt.webp";
import pageTwoImage from "../../assets/page-2-opt.webp";
import pageThreeImage from "../../assets/page-3-opt.webp";

function CollectionZoomGallerySection() {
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

  const sectionTitleOpacity = useTransform(smoothProgress, [0, 0.1, 0.24], [0, 1, 1]);

  const cardOneScale = useTransform(smoothProgress, [0, 0.42, 1], [1.24, 1, 1.08]);
  const cardTwoScale = useTransform(smoothProgress, [0, 0.5, 1], [1.3, 1, 1.06]);
  const cardThreeScale = useTransform(smoothProgress, [0, 0.58, 1], [1.36, 1, 1.03]);
  const cardFourScale = useTransform(smoothProgress, [0, 0.66, 1], [1.42, 1, 1.01]);

  const cardOneY = useTransform(smoothProgress, [0, 1], [62, -16]);
  const cardTwoY = useTransform(smoothProgress, [0, 1], [78, -8]);
  const cardThreeY = useTransform(smoothProgress, [0, 1], [94, 0]);
  const cardFourY = useTransform(smoothProgress, [0, 1], [110, 6]);

  // Card title animations - staggered
  const cardOneTitleOpacity = useTransform(smoothProgress, [0.28, 0.42, 0.52], [0, 1, 1]);
  const cardTwoTitleOpacity = useTransform(smoothProgress, [0.36, 0.5, 0.62], [0, 1, 1]);
  const cardThreeTitleOpacity = useTransform(smoothProgress, [0.44, 0.58, 0.72], [0, 1, 1]);
  const cardFourTitleOpacity = useTransform(smoothProgress, [0.52, 0.66, 0.82], [0, 1, 1]);

  return (
    <section ref={sectionRef} className="relative bg-zinc-950 text-zinc-50 md:h-[220vh]">
      <div className="flex min-h-screen items-center py-20 md:sticky md:top-0 md:h-screen md:py-0">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-[14%] top-[24%] h-[22rem] w-[22rem] rounded-full bg-zinc-700/12 blur-[72px]" />
          <div className="absolute right-[10%] bottom-[12%] h-[18rem] w-[18rem] rounded-full bg-zinc-400/10 blur-[64px]" />
        </div>

        <div className="relative mx-auto w-full max-w-7xl space-y-12 px-6 md:px-10 lg:px-16">
          <motion.div style={{ opacity: sectionTitleOpacity }} className="max-w-3xl space-y-6">
            <p className="text-[11px] uppercase tracking-[0.34em] text-zinc-500">
              Signature Collections
            </p>
            <h2 className="text-3xl font-medium leading-tight tracking-tight md:text-5xl lg:text-6xl">
              Curated silhouettes designed for daily luxury.
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
            <motion.article
              style={{ scale: cardOneScale, y: cardOneY }}
              className="rounded-[2rem] border border-zinc-700/55 bg-zinc-900/50 p-5 shadow-[0_30px_80px_rgba(0,0,0,0.45)] backdrop-blur-[2px]"
            >
              <div className="relative mb-5 h-56 overflow-hidden rounded-[1.5rem] border border-zinc-700/50 bg-zinc-950/75 md:h-64">
                <img
                  src={newArrivalImage}
                  alt="Luxara new arrival visual"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <motion.p 
                style={{ opacity: cardOneTitleOpacity }}
                className="text-[10px] uppercase tracking-[0.28em] text-zinc-500"
              >
                Collection I
              </motion.p>
              <motion.h3 
                style={{ opacity: cardOneTitleOpacity }}
                className="mt-2 text-lg tracking-wide text-zinc-100"
              >
                New Arrival Edit
              </motion.h3>
            </motion.article>

            <motion.article
              style={{ scale: cardTwoScale, y: cardTwoY }}
              className="rounded-[2rem] border border-zinc-700/55 bg-zinc-900/50 p-5 shadow-[0_30px_80px_rgba(0,0,0,0.45)] backdrop-blur-[2px]"
            >
              <div className="relative mb-5 h-56 overflow-hidden rounded-[1.5rem] border border-zinc-700/50 bg-zinc-950/75 md:h-64">
                <img
                  src={pageOneImage}
                  alt="Luxara collection page one"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <motion.p 
                style={{ opacity: cardTwoTitleOpacity }}
                className="text-[10px] uppercase tracking-[0.28em] text-zinc-500"
              >
                Collection II
              </motion.p>
              <motion.h3 
                style={{ opacity: cardTwoTitleOpacity }}
                className="mt-2 text-lg tracking-wide text-zinc-100"
              >
                The Orbit Ring
              </motion.h3>
            </motion.article>

            <motion.article
              style={{ scale: cardThreeScale, y: cardThreeY }}
              className="rounded-[2rem] border border-zinc-700/55 bg-zinc-900/50 p-5 shadow-[0_30px_80px_rgba(0,0,0,0.45)] backdrop-blur-[2px]"
            >
              <div className="relative mb-5 h-56 overflow-hidden rounded-[1.5rem] border border-zinc-700/50 bg-zinc-950/75 md:h-64">
                <img
                  src={pageTwoImage}
                  alt="Luxara collection page two"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <motion.p 
                style={{ opacity: cardThreeTitleOpacity }}
                className="text-[10px] uppercase tracking-[0.28em] text-zinc-500"
              >
                Collection III
              </motion.p>
              <motion.h3 
                style={{ opacity: cardThreeTitleOpacity }}
                className="mt-2 text-lg tracking-wide text-zinc-100"
              >
                The Axis Bracelet
              </motion.h3>
            </motion.article>

            <motion.article
              style={{ scale: cardFourScale, y: cardFourY }}
              className="rounded-[2rem] border border-zinc-700/55 bg-zinc-900/50 p-5 shadow-[0_30px_80px_rgba(0,0,0,0.45)] backdrop-blur-[2px]"
            >
              <div className="relative mb-5 h-56 overflow-hidden rounded-[1.5rem] border border-zinc-700/50 bg-zinc-950/75 md:h-64">
                <img
                  src={pageThreeImage}
                  alt="Luxara collection page three"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <motion.p 
                style={{ opacity: cardFourTitleOpacity }}
                className="text-[10px] uppercase tracking-[0.28em] text-zinc-500"
              >
                Collection IV
              </motion.p>
              <motion.h3 
                style={{ opacity: cardFourTitleOpacity }}
                className="mt-2 text-lg tracking-wide text-zinc-100"
              >
                The Prism Pendant
              </motion.h3>
            </motion.article>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CollectionZoomGallerySection;
