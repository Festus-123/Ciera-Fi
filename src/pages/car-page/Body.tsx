import {
  motion,
  useScroll,
  useTransform,
  useSpring,
} from "motion/react";
import { useRef } from "react";

const Body = () => {
  /* ----------------------------------------
     SCROLL LOGIC (GLOBAL DEPTH CONTROL)
  ----------------------------------------- */
  const pageRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: pageRef,
    offset: ["start start", "end end"],
  });

  /* ----------------------------------------
     DEPTH & PARALLAX TRANSFORMS
  ----------------------------------------- */
  const heroScale = useTransform(scrollYProgress, [0, 0.15], [1.1, 1]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.12], [1, 0.85]);
  const heroY = useTransform(scrollYProgress, [0, 0.2], [0, -120]);

  const slowFloat = useSpring(
    useTransform(scrollYProgress, [0, 1], [0, -200]),
    { stiffness: 40, damping: 20 }
  );

  const midFloat = useSpring(
    useTransform(scrollYProgress, [0, 1], [0, -400]),
    { stiffness: 55, damping: 25 }
  );

  const fastFloat = useSpring(
    useTransform(scrollYProgress, [0, 1], [0, -650]),
    { stiffness: 70, damping: 30 }
  );

  /* ----------------------------------------
     COMPONENT
  ----------------------------------------- */
  return (
    <div
      ref={pageRef}
      className="bg-black text-white overflow-x-hidden"
    >
      {/* ======================================================
         HERO SECTION (CINEMATIC DEPTH)
      ====================================================== */}
      <section className="relative h-screen w-full overflow-hidden">
        {/* BACKGROUND IMAGE (FARTHEST LAYER) */}
        <motion.div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url(/hero-car.jpg)",
            scale: heroScale,
            opacity: heroOpacity,
            y: heroY,
          }}
        />

        {/* ATMOSPHERIC OVERLAY */}
        <motion.div
          className="absolute inset-0 bg-linear-to-b from-black/40 via-black/60 to-black"
          style={{ y: slowFloat }}
        />

        {/* FOREGROUND CAR (DEPTH LAYER) */}
        <motion.img
          src="/hero-car-front.png"
          alt="BENS Hero Car"
          className="absolute bottom-0 left-1/2 w-300 max-w-none -translate-x-1/2"
          style={{ y: midFloat }}
        />

        {/* HERO CONTENT */}
        <motion.div
          className="relative z-10 flex h-full items-center justify-center text-center px-6"
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <div className="max-w-4xl">
            <motion.h1
              className="text-6xl md:text-8xl font-bold tracking-wide"
              initial={{ letterSpacing: "0.5em", opacity: 0 }}
              animate={{ letterSpacing: "0.1em", opacity: 1 }}
              transition={{ duration: 1.4 }}
            >
              BENS
            </motion.h1>

            <motion.p
              className="mt-6 text-xl text-gray-300"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              Automotive excellence, re-engineered.
            </motion.p>

            <motion.div
              className="mt-10 flex flex-col md:flex-row items-center justify-center gap-6"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 }}
            >
              <motion.button
                className="px-10 py-4 rounded-full bg-white text-black font-semibold"
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.75 }}
              >
                Explore Models
              </motion.button>

              <motion.button
                className="px-10 py-4 rounded-full border border-white"
                whileHover={{
                  scale: 1.15,
                  backgroundColor: "rgba(255,255,255,0.15)",
                }}
              >
                Book Test Drive
              </motion.button>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* ======================================================
         BRAND PHILOSOPHY (FLOATING TEXT DEPTH)
      ====================================================== */}
      <section className="relative py-40 bg-linear-to-b from-black to-slate-900"> 
        <motion.div
          className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-20 items-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
        >
          <motion.div style={{ y: slowFloat }}>
            <h2 className="text-5xl font-bold mb-6">
              Design meets intelligence
            </h2>
            <p className="text-gray-300 leading-relaxed">
              Every BENS vehicle is sculpted with aerodynamic
              precision, intelligent systems, and emotional
              design language that speaks power.
            </p>
          </motion.div>

          <motion.img
            src="/interior-luxury.jpg"
            className="rounded-3xl shadow-2xl"
            style={{ y: fastFloat }}
          />
        </motion.div>
      </section>

      {/* ======================================================
         MODELS (STAGGER + DEPTH)
      ====================================================== */}
      <section className="py-40 bg-linear-to-r from-indigo-900 via-blue-900 to-slate-900">
        <motion.h2
          className="text-center text-5xl font-bold mb-24"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          Our Machines
        </motion.h2>

        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-16">
          {[
            { name: "BENS X1", img: "/model-x1.png" },
            { name: "BENS GT", img: "/model-gt.png" },
            { name: "BENS ELITE", img: "/model-elite.png" },
          ].map((car, i) => (
            <motion.div
              key={car.name}
              className="relative bg-black/40 backdrop-blur rounded-3xl p-10"
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: i * 0.2,
                duration: 1,
                type: "spring",
              }}
              whileHover={{ y: -20 }}
            >
              <motion.img
                src={car.img}
                className="mb-8"
                whileHover={{ scale: 1.05 }}
              />
              <h3 className="text-2xl font-semibold">{car.name}</h3>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ======================================================
         FINAL CINEMATIC CTA
      ====================================================== */}
      <section className="relative py-52 bg-black overflow-hidden">
        <motion.img
          src="/cta-car.png"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
          style={{ y: midFloat }}
        />

        <motion.div
          className="relative z-10 max-w-4xl mx-auto text-center px-6"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
        >
          <h2 className="text-6xl font-bold mb-6">
            Drive the Future
          </h2>
          <p className="text-gray-300 mb-10">
            Experience the next generation of luxury mobility.
          </p>
          <motion.button
            className="px-12 py-5 bg-white text-black rounded-full font-semibold"
            whileHover={{ scale: 1.2 }}
          >
            Start Your Journey
          </motion.button>
        </motion.div>
      </section>
    </div>
  );
};

export default Body;
