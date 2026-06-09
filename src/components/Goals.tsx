import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { Target, TrendingUp } from "lucide-react";

export default function Goals() {
  const containerVariants: Variants = {
    hidden: {},
    visible: {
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
        stiffness: 80,
        damping: 15,
      },
    },
  };

  return (
    <section
      id="goals"
      className="relative bg-vhn-brown py-24 px-6 text-vhn-cream overflow-hidden"
    >
      {/* Dynamic decorative elements */}
      <div className="absolute top-12 left-10 text-y2k-yellow text-2xl select-none opacity-40">
        ✦
      </div>
      <div className="absolute bottom-16 right-12 text-y2k-blue text-3xl select-none opacity-40">
        ✳
      </div>
      <div className="absolute top-1/2 left-1/4 w-3 h-3 rounded-full bg-y2k-blue border border-vhn-cream/20" />
      <div className="absolute top-1/3 right-1/4 w-4 h-4 rounded-full bg-y2k-yellow border border-vhn-cream/20" />

      <div className="mx-auto max-w-6xl">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
        >
          {/* Left Column: Heading and Subtitle */}
          <motion.div variants={itemVariants} className="lg:col-span-4 text-left">
            <span className="text-[10px] font-bold tracking-[0.3em] text-y2k-yellow uppercase block mb-3">
              ĐỊNH HƯỚNG
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-black text-white leading-tight">
              Goals
            </h2>
            <div className="h-1.5 w-20 bg-y2k-yellow mt-4 rounded-full" />
            <p className="font-sans text-sm md:text-md text-vhn-cream/70 leading-relaxed mt-6 max-w-sm">
              Tầm nhìn nghề nghiệp rõ ràng, kết hợp nỗ lực trau dồi chuyên môn kế
              toán và kỹ năng quản lý dự án nhằm đem lại những giải pháp vận hành
              tối ưu nhất.
            </p>
          </motion.div>

          {/* Right Column: Stacked Rows of Short/Long term goals */}
          <div className="lg:col-span-8 flex flex-col gap-6 w-full">
            {/* Short-term Goal Card */}
            <motion.div
              variants={itemVariants}
              className="bg-white/5 border border-vhn-cream/20 p-6 md:p-8 hover:bg-white/10 transition-all duration-300 relative overflow-hidden"
              style={{
                borderRadius: "16px 4px 16px 4px",
              }}
            >
              {/* Card Label */}
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2.5 bg-y2k-yellow text-vhn-brown rounded-md border border-vhn-cream/30">
                  <Target size={20} />
                </div>
                <span className="font-serif text-lg font-black text-white uppercase tracking-wider">
                  Mục tiêu ngắn hạn (Short-term Goals)
                </span>
              </div>

              {/* Goal List */}
              <ul className="flex flex-col gap-3 font-sans text-sm md:text-md text-vhn-cream/90 leading-relaxed">
                <li className="flex gap-3 items-start">
                  <span className="text-y2k-yellow font-bold mt-0.5 select-none">✦</span>
                  <span>
                    Vận dụng nền tảng học thuật và tư duy Inbound Marketing để hỗ trợ tối ưu các giải pháp đầu tư cho khách hàng tại SSI.
                  </span>
                </li>
                <li className="flex gap-3 items-start">
                  <span className="text-y2k-yellow font-bold mt-0.5 select-none">✦</span>
                  <span>
                    Tốt nghiệp xuất sắc chương trình Cử nhân Kế toán Tài chính liên kết quốc tế UWE Bristol.
                  </span>
                </li>
              </ul>
            </motion.div>

            {/* Long-term Goal Card */}
            <motion.div
              variants={itemVariants}
              className="bg-white/5 border border-vhn-cream/20 p-6 md:p-8 hover:bg-white/10 transition-all duration-300 relative overflow-hidden"
              style={{
                borderRadius: "4px 16px 4px 16px",
              }}
            >
              {/* Card Label */}
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2.5 bg-y2k-blue text-white rounded-md border border-vhn-cream/30">
                  <TrendingUp size={20} />
                </div>
                <span className="font-serif text-lg font-black text-white uppercase tracking-wider">
                  Mục tiêu dài hạn (Long-term Goals)
                </span>
              </div>

              {/* Goal List */}
              <ul className="flex flex-col gap-3 font-sans text-sm md:text-md text-vhn-cream/90 leading-relaxed">
                <li className="flex gap-3 items-start">
                  <span className="text-y2k-blue font-bold mt-0.5 select-none">✦</span>
                  <span>
                    Trở thành chuyên viên Tư vấn đầu tư chuyên nghiệp, cung cấp giải pháp tài chính và đầu tư hiệu quả.
                  </span>
                </li>
                <li className="flex gap-3 items-start">
                  <span className="text-y2k-blue font-bold mt-0.5 select-none">✦</span>
                  <span>
                    Đóng góp tích cực vào sự phát triển bền vững của doanh nghiệp và mang lại giá trị lâu dài cho khách hàng.
                  </span>
                </li>
              </ul>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
