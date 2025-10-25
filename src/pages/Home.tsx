import React, { useRef, useEffect } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Building2, Award, Users } from "lucide-react";
import Navbar from "../components/Navbar";
import AnimatedCounter from "../components/AnimatedCounter";

export default function Home() { 
  const navigate = useNavigate();
  const containerRef = useRef(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { damping: 30, stiffness: 200 });
  const smoothY = useSpring(mouseY, { damping: 30, stiffness: 200 });

  const { scrollY } = useScroll();
  const yBg = useTransform(scrollY, [0, 1200], [0, -220]);
  const yMid = useTransform(scrollY, [0, 1200], [0, -110]);
  const rotateY = useTransform(smoothX, (v) => v * 0.22);
  const rotateX = useTransform(smoothY, (v) => v * -0.14);

  const isReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const onMove = (e) => {
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5 || 0;
      const y = (e.clientY - rect.top) / rect.height - 0.5 || 0;
      mouseX.set(x * 100);
      mouseY.set(y * 100);
    };
    el.addEventListener("mousemove", onMove);
    return () => el.removeEventListener("mousemove", onMove);
  }, [mouseX, mouseY]);

  const imageLoop = isReducedMotion
    ? {}
    : {
        animate: { scale: [1, 1.03, 1], x: [0, -8, 0] },
        transition: { duration: 12, repeat: Infinity, ease: "easeInOut" },
      };

  const services = [
    {
      title: "Firefighting Systems",
      text: "Expertly designed fire protection systems ensuring maximum safety and compliance.",
      icon: "🔥",
    },
    {
      title: "HVAC Solutions",
      text: "Energy-efficient heating, ventilation, and cooling systems tailored to your needs.",
      icon: "❄️",
    },
    {
      title: "Electrical Works",
      text: "Reliable electrical systems for residential, commercial, and industrial projects.",
      icon: "⚡",
    },
    {
      title: "Mechanical Installations",
      text: "Precision mechanical work for pipelines, fabrication, and heavy-duty operations.",
      icon: "⚙️",
    },
  ];

  const stats = [
    { icon: Building2, number: 500, suffix: "+", label: "Projects Completed" },
    { icon: Award, number: 20, suffix: "+", label: "Years Experience" },
    { icon: Users, number: 50, suffix: "+", label: "Expert Team Members" },
  ];

  const HERO_MIN = "86vh";
  const SECTION_MIN = "40vh";

  return (
    <div
      ref={containerRef}
      className="min-h-screen w-full overflow-x-hidden bg-[#041028] text-white"
      style={{ perspective: 1400, perspectiveOrigin: "50% 40%" }}
    >
      <Navbar companyName="FETON ALKALEJ" />

      {/* HERO SECTION */}
      <section
        className="relative flex items-center justify-center overflow-hidden"
        style={{ minHeight: HERO_MIN, maxHeight: "92vh" }}
        aria-label="Hero"
      >
        {/* Background Gradient */}
        <motion.div
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.1 }}
          style={{
            background: "linear-gradient(180deg,#041028 0%, #071b37 45%, #3d0f1a 100%)",
            transformStyle: "preserve-3d",
          }}
        />

        {/* Background Image */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=2070')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            mixBlendMode: "overlay",
            opacity: 0.18,
            y: yBg,
            transformStyle: "preserve-3d",
          }}
        />

        {/* Grid Overlay */}
        <motion.div
          className="absolute inset-0 pointer-events-none opacity-8"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
            y: yMid,
            transformStyle: "preserve-3d",
          }}
          animate={
            !isReducedMotion
              ? { backgroundPosition: ["0px 0px", "60px 60px"] }
              : {}
          }
          transition={!isReducedMotion ? { duration: 30, repeat: Infinity, ease: "linear" } : {}}
        />

        {/* Hero Content */}
        <motion.div
          className="relative z-20 px-6 text-center max-w-5xl"
          style={{ rotateX, rotateY, translateZ: 120, transformStyle: "preserve-3d", perspective: 800 }}
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
        >
          <h1 className="font-extrabold text-3xl md:text-6xl leading-tight tracking-tight">
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#c8102e] via-[#7f1d1d] to-[#ff7a4d]">
              FETON ALKALEJ
            </span>
          </h1>
          <motion.p
            className="mt-4 text-sm md:text-lg text-slate-200 max-w-3xl mx-auto font-medium"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            style={{ translateZ: 60 }}
          >
            Specialists in Firefighting, HVAC, Electrical & Mechanical Systems —{" "}
            <span className="text-red-400 font-semibold">built to US standards</span>
          </motion.p>

          {/* Buttons */}
          <div className="mt-6 flex gap-4 justify-center flex-wrap" style={{ transformStyle: "preserve-3d" }}>
            <motion.div
              className="relative"
              initial={{ scale: 1 }}
              animate={!isReducedMotion ? { boxShadow: ["0 6px 18px rgba(200,20,45,0.06)", "0 18px 48px rgba(200,20,45,0.12)", "0 6px 18px rgba(200,20,45,0.06)"] } : {}}
              transition={!isReducedMotion ? { duration: 5, repeat: Infinity, ease: "easeInOut" } : {}}
              style={{ translateZ: 80 }}
            >
              <motion.button
                type="button"
                onClick={() => navigate("/services")}
                whileHover={{ scale: 1.07, rotateX: -6, rotateY: 8, z: 60 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 300, damping: 24 }}
                className="inline-flex items-center gap-3 bg-gradient-to-r from-[#7f1d1d] to-[#c8102e] text-white px-5 md:px-9 py-2.5 md:py-3 rounded-2xl font-semibold shadow"
                style={{ transformStyle: "preserve-3d" }}
              >
                <span className="relative z-10">Explore Services</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </motion.div>

            <motion.div style={{ translateZ: 60 }}>
              <motion.button
                type="button"
                onClick={() => navigate("/contact")}
                whileHover={{ scale: 1.04, rotateX: 6, rotateY: -6, z: 30 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 300, damping: 24 }}
                className="inline-flex items-center gap-3 bg-white/8 text-white px-5 md:px-9 py-2.5 md:py-3 rounded-2xl font-semibold border border-white/20"
              >
                Get In Touch
              </motion.button>
            </motion.div>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2">
          <motion.div
            animate={!isReducedMotion ? { y: [0, 10, 0] } : {}}
            transition={{ duration: 1.6, repeat: Infinity }}
          >
            <div className="w-5 h-9 border-2 border-white/30 rounded-full flex items-start justify-center p-1">
              <motion.div
                className="w-1 h-2.5 bg-white rounded-full"
                animate={!isReducedMotion ? { y: [0, 9, 0] } : {}}
                transition={{ duration: 1.6, repeat: Infinity }}
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="bg-[#071428] py-16 md:py-20 px-6 md:px-16 text-center">
        <h2 className="text-4xl font-bold text-white mb-10">Our Core Services</h2>
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((srv, i) => (
            <motion.div
              key={i}
              whileHover={{
                scale: 1.05,
                y: -10,
                boxShadow: "0 20px 35px rgba(200, 20, 45, 0.15)",
              }}
              className="bg-white/5 border border-white/10 text-slate-100 p-6 rounded-2xl shadow-lg flex flex-col justify-between items-center min-h-[320px] transition-all"
            >
              <div className="text-5xl mb-4">{srv.icon}</div>
              <h3 className="text-xl font-semibold mb-3">{srv.title}</h3>
              <p className="text-slate-300 text-sm mb-6">{srv.text}</p>
              <motion.button
                type="button"
                whileHover={{
                  scale: 1.05,
                  backgroundColor: "#c8102e",
                  color: "white",
                  borderColor: "#c8102e",
                }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate("/services")}
                className="mt-auto px-5 py-2 rounded-full border-2 border-red-400 text-red-400 font-medium transition-colors duration-300"
              >
                Learn More
              </motion.button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* STATS SECTION */}
      <section
        className="py-6 md:py-14 bg-[#0b2957]"
        style={{ minHeight: SECTION_MIN, perspective: 1200 }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {stats.map((s, i) => {
                const Icon = s.icon;
                return (
                  <motion.div
                    key={i}
                    className="p-4 md:p-6 rounded-2xl"
                    initial={{ opacity: 0, y: 8, rotateX: 6 }}
                    whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                    viewport={{ once: true }}
                    style={{ transformStyle: "preserve-3d" }}
                  >
                    <motion.div
                      className="mx-auto w-16 h-16 rounded-full flex items-center justify-center mb-3"
                      style={{ background: "linear-gradient(135deg,#c8102e,#7f1d1d)", translateZ: 60 }}
                      animate={!isReducedMotion ? { rotateY: [0, 360] } : {}}
                      transition={!isReducedMotion ? { duration: 10 + i * 2, repeat: Infinity, ease: "linear" } : {}}
                    >
                      <Icon className="w-8 h-8 text-white" />
                    </motion.div>
                    <div className="text-2xl md:text-3xl font-extrabold text-white mb-1" style={{ translateZ: 40 }}>
                      <AnimatedCounter value={s.number} suffix={s.suffix} />
                    </div>
                    <div className="text-slate-300 text-sm md:text-base" style={{ translateZ: 30 }}>
                      {s.label}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>
       {/* WHY CHOOSE SECTION */}
      <section className="py-6 md:py-16 bg-gradient-to-b from-[#071428] to-[#041028]" style={{ minHeight: SECTION_MIN, perspective: 1400 }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <motion.div
              initial={{ opacity: 0, x: -10, rotateY: 6 }}
              whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
              viewport={{ once: true }}
              style={{ transformStyle: "preserve-3d", translateZ: 40 }}
            >
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">Why Choose Feton Alkalej?</h2>
              <p className="text-slate-300 mb-4 text-sm md:text-base">
                Since 2005 we deliver specialized engineering solutions with US-code compliance and reliable project delivery.
              </p>
              <ul className="space-y-2 text-slate-300 text-sm">
                {[
                  "ISO 9001:2015 Quality Management",
                  "Global Partnerships with Industry Leaders",
                  "Certified Professional Team",
                  "Major Project Experience (NEOM, KAFD, Aramco)",
                  "24/7 Support & Maintenance",
                ].map((item, idx) => (
                  <motion.li
                    key={idx}
                    whileHover={{ x: 6 }}
                    className="flex items-start gap-3"
                    style={{ transformStyle: "preserve-3d" }}
                  >
                    <motion.div
                      className="w-7 h-7 rounded-full bg-[#c8102e] flex items-center justify-center text-white text-xs"
                      style={{ translateZ: 36 }}
                      whileHover={{ scale: 1.05 }}
                    >
                      <ArrowRight className="w-3 h-3" />
                    </motion.div>
                    <span style={{ translateZ: 16 }}>{item}</span>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-4">
                <motion.div whileHover={{ scale: 1.03, rotateY: 6 }} transition={{ type: "spring" }}>
                  <Link
                    to="/about"
                    className="inline-flex items-center gap-2 bg-[#c8102e] px-4 py-2 rounded-xl text-white text-sm font-semibold"
                  >
                    Learn More
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </motion.div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 10, rotateY: -6 }}
              whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
              viewport={{ once: true }}
              className="relative"
              style={{ transformStyle: "preserve-3d" }}
            >
              <motion.div className="rounded-xl overflow-hidden shadow-2xl" {...imageLoop} style={{ translateZ: 60 }}>
                <motion.img
                  src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=2070"
                  alt="Engineering"
                  className="w-full h-56 object-cover md:h-72"
                  initial={{ scale: 1.03 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                />
              </motion.div>
              <motion.div
                className="absolute -bottom-6 -left-6 bg-gradient-to-br from-[#7f1d1d] to-[#c8102e] p-3 rounded-xl shadow-2xl"
                initial={{ opacity: 0, y: 20, rotateX: 6 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                whileHover={{ y: -6, scale: 1.05 }}
                style={{ transformStyle: "preserve-3d", translateZ: 80 }}
              >
                <div className="text-lg font-extrabold">20+</div>
                <div className="text-xs text-slate-100">Years of Excellence</div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
