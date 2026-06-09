import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import profileImg from "../assets/profile.jpg";

export default function Hero() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
      },
    },
  };

  return (
    <section
      id="hero"
      className="relative mx-auto max-w-6xl px-6 py-12 md:py-24 flex flex-col md:flex-row items-center justify-between gap-12 overflow-visible"
    >
      {/* Decorative scattered elements in the background */}
      <div className="absolute top-10 left-1/4 text-vhn-burgundy text-xl opacity-40 select-none animate-bounce">
        ✦
      </div>
      <div className="absolute bottom-16 left-10 text-y2k-blue text-lg select-none">
        ●
      </div>
      <div className="absolute top-1/2 right-12 text-y2k-yellow text-2xl select-none">
        ●
      </div>
      <div className="absolute bottom-10 right-1/3 text-vhn-burgundy text-2xl opacity-40 select-none">
        ✳
      </div>

      {/* Left Column - Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="w-full md:w-3/5 text-left flex flex-col justify-center relative z-10"
      >
        <motion.span
          variants={itemVariants}
          className="text-xs md:text-sm font-bold tracking-[0.2em] text-vhn-burgundy uppercase mb-4"
        >
          KẾ TOÁN TÀI CHÍNH • QUẢN LÝ DỰ ÁN • TRUYỀN THÔNG
        </motion.span>

        <motion.div variants={itemVariants} className="relative mb-6">
          <h1 className="font-serif text-5xl md:text-7xl font-black leading-[1.1] text-vhn-brown tracking-tight">
            Vũ <br />
            <span className="text-vhn-burgundy">Hồng</span> <br />
            Nhung
          </h1>
          {/* Underline divider with Y2K hand-drawn feel */}
          <div className="h-1.5 w-36 bg-vhn-burgundy mt-4 rounded-full shadow-[1px_1px_0px_0px_rgba(54,33,24,1)]" />
        </motion.div>

        <motion.p
          variants={itemVariants}
          className="font-sans text-md md:text-lg text-vhn-brown/95 leading-relaxed mb-8 max-w-lg"
        >
          Xin chào! Mình là Vũ Hồng Nhung, hiện là sinh viên ngành{" "}
          <strong className="text-vhn-burgundy font-semibold">
            Kế toán Tài chính tại UWE Bristol (K19)
          </strong>
          . Với tư duy phân tích và kĩ năng quản lý dự án hiệu quả, mình khao khát
          đóng góp giá trị và phát triển chuyên môn trong môi trường tài chính chuyên nghiệp.
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="flex flex-wrap gap-4 font-sans font-semibold"
        >
          <a
            href="#contact"
            className="border-2 border-vhn-brown bg-vhn-burgundy text-vhn-cream px-8 py-3 text-md tracking-wider shadow-[4px_4px_0px_0px_rgba(54,33,24,1)] hover:bg-vhn-brown hover:text-white transition-all duration-200 active:translate-x-1 active:translate-y-1 active:shadow-[0px_0px_0px_0px_rgba(54,33,24,1)]"
            style={{ borderRadius: "12px 4px 12px 4px" }}
          >
            Liên hệ
          </a>
          <a
            href="#experience"
            className="border-2 border-vhn-brown bg-white text-vhn-brown px-8 py-3 text-md tracking-wider shadow-[4px_4px_0px_0px_rgba(54,33,24,1)] hover:bg-vhn-blue-light transition-all duration-200 active:translate-x-1 active:translate-y-1 active:shadow-[0px_0px_0px_0px_rgba(54,33,24,1)]"
            style={{ borderRadius: "4px 12px 4px 12px" }}
          >
            Xem kinh nghiệm
          </a>
        </motion.div>
      </motion.div>

      {/* Right Column - Oval Photo Polaroid Frame */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
        animate={{ opacity: 1, scale: 1, rotate: -2 }}
        transition={{ type: "spring", stiffness: 80, delay: 0.3 }}
        className="w-full md:w-2/5 flex justify-center items-center relative py-6"
      >
        {/* Scrapbook Sticky Tape on Top */}
        <div className="scrapbook-tape -top-2 left-1/2 -translate-x-1/2 rotate-[-5deg]" />

        {/* Polaroid Style Container */}
        <div className="bg-white p-5 pb-9 border-2 border-vhn-brown shadow-[6px_6px_0px_0px_rgba(54,33,24,1)] rounded-sm relative max-w-sm w-full flex flex-col items-center">
          {/* Label sitting above */}
          <span className="text-[10px] uppercase tracking-widest text-vhn-brown/60 font-sans font-bold mb-3 self-start">
            📷 profile.jpg
          </span>

          {/* Oval Photo Frame */}
          <div
            className="w-56 h-80 overflow-hidden border-2 border-vhn-brown bg-vhn-blue-light transition-transform duration-300 hover:scale-[1.02]"
            style={{
              borderRadius: "50% / 42%",
            }}
          >
            <img
              src={profileImg}
              alt="Vũ Hồng Nhung Profile"
              className="w-full h-full object-cover transition-all duration-300 hover:contrast-[105%]"
            />
          </div>

          {/* Polaroid Note Description */}
          <p className="font-serif italic text-sm text-vhn-burgundy mt-4 text-center">
            Vũ Hồng Nhung • UWE Bristol
          </p>

          {/* Decorative icons scattered around the polaroid */}
          {/* Top-Left Asterisk */}
          <div className="absolute -top-4 -left-4 text-3xl text-vhn-burgundy font-serif select-none animate-float">
            ✳
          </div>

          {/* Top-Right Star */}
          <div
            className="absolute -top-2 -right-4 text-2xl text-vhn-burgundy font-serif select-none"
            style={{ animation: "float 4.2s ease-in-out infinite" }}
          >
            ✦
          </div>

          {/* Left Blue Dot */}
          <div className="absolute top-1/3 -left-5 w-4 h-4 rounded-full bg-y2k-blue border border-vhn-brown shadow-[1px_1px_0px_rgba(0,0,0,0.15)]" />

          {/* Right Yellow Dot */}
          <div className="absolute top-2/3 -right-3 w-3.5 h-3.5 rounded-full bg-y2k-yellow border border-vhn-brown shadow-[1px_1px_0px_rgba(0,0,0,0.15)]" />

          {/* Small Plus sign */}
          <div className="absolute bottom-4 -left-6 text-xl text-vhn-brown select-none font-bold">
            ＋
          </div>
          <div className="absolute top-12 -right-6 text-md text-vhn-burgundy select-none font-bold">
            ＋
          </div>

          {/* Bottom Corners Stars */}
          <div className="absolute -bottom-4 -right-3 text-2xl text-vhn-burgundy select-none">
            ✦
          </div>
          <div className="absolute -bottom-5 -left-2 text-xl text-vhn-brown opacity-60 select-none">
            ✳
          </div>
        </div>
      </motion.div>
    </section>
  );
}
