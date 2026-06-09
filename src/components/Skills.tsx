import { motion } from "framer-motion";
import type { Variants } from "framer-motion";

export default function Skills() {
  const skillGroups = [
    {
      num: "01",
      englishLabel: "Financial Management",
      bullets: [
        "Lập kế hoạch phân bổ ngân sách chi tiết, quản lý hiệu quả thu - chi cho dự án và hoạt động câu lạc bộ.",
        "Kiểm soát chi phí hoạt động chặt chẽ, đảm bảo sử dụng nguồn vốn minh bạch, rõ ràng và hiệu quả.",
      ],
    },
    {
      num: "02",
      englishLabel: "Project Management",
      bullets: [
        "Lập kế hoạch dự án tổng thể, theo dõi tiến độ các hoạt động và chủ động quản trị rủi ro dự án phát sinh.",
        "Tổ chức và điều phối nguồn lực tối ưu, đảm bảo các sự kiện lớn diễn ra trơn tru và đúng tiến trình.",
      ],
    },
    {
      num: "03",
      englishLabel: "Leadership",
      bullets: [
        "Điều phối nhân sự, phân chia công việc hợp lý và trực tiếp quản lý đội nhóm hoàn thành mục tiêu.",
        "Giải quyết xung đột nội bộ khéo léo, thúc đẩy tinh thần đoàn kết và truyền cảm hứng làm việc trong đội nhóm nhỏ.",
      ],
    },
    {
      num: "04",
      englishLabel: "Technical Skills",
      bullets: [
        "Thành thạo bộ công cụ Microsoft Office (MOS) và các công cụ cộng tác trực tuyến (Google Workspace).",
        "Có nền tảng vững vàng về Inbound Marketing và Digital Advertising từ HubSpot Academy hỗ trợ quảng bá và tuyển sinh.",
      ],
    },
    {
      num: "05",
      englishLabel: "Problem Solving",
      bullets: [
        "Khả năng thích nghi nhanh nhạy với môi trường học tập và làm việc mới, tư duy linh hoạt xử lý vấn đề.",
        "Chủ động học hỏi các kiến thức và công cụ mới để nâng cao hiệu suất công việc và chuyên môn.",
      ],
    },
  ];

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const rowVariants: Variants = {
    hidden: { opacity: 0, y: 25 },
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
      id="skills"
      className="relative bg-vhn-cream border-y-2 border-vhn-brown py-24 px-6 overflow-hidden"
    >
      {/* Scattered background accents */}
      <div className="absolute top-12 left-12 text-vhn-burgundy text-3xl select-none opacity-20 animate-spin" style={{ animationDuration: '8s' }}>
        ✳
      </div>
      <div className="absolute bottom-12 right-12 text-vhn-burgundy text-2xl select-none opacity-20">
        ✦
      </div>
      <div className="absolute top-1/4 right-16 text-y2k-blue text-sm select-none opacity-40">
        ●
      </div>
      <div className="absolute bottom-1/3 left-8 text-y2k-yellow text-md select-none opacity-40">
        ●
      </div>

      <div className="mx-auto max-w-6xl">
        {/* Section Headings */}
        <div className="text-center mb-20">
          <span className="text-[10px] font-bold tracking-[0.3em] text-vhn-burgundy uppercase block mb-2">
            NĂNG LỰC
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-black text-vhn-brown">
            Skills
          </h2>
          <div className="h-1 w-16 bg-vhn-burgundy mx-auto mt-3 rounded-full" />
        </div>

        {/* Rows of Skills */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col gap-6"
        >
          {skillGroups.map((group, idx) => (
            <motion.div
              key={idx}
              variants={rowVariants}
              className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start py-8 px-6 bg-white border-2 border-vhn-brown shadow-[4px_4px_0px_0px_rgba(54,33,24,1)] hover:-translate-y-0.5 hover:shadow-[5px_5px_0px_0px_rgba(54,33,24,1)] transition-all duration-300 relative overflow-hidden"
              style={{
                borderRadius: idx % 2 === 0 ? "16px 4px 16px 4px" : "4px 16px 4px 16px",
              }}
            >
              {/* Highlight background strip on hover */}
              <div className="absolute top-0 left-0 h-full w-2 bg-vhn-burgundy" />

              {/* Left Column: English Label + Number */}
              <div className="md:col-span-4 flex items-center gap-4">
                <span className="font-serif text-3xl font-extrabold text-vhn-burgundy/40">
                  {group.num}
                </span>
                <h3 className="font-serif text-xl md:text-2xl font-black text-vhn-brown tracking-tight leading-tight">
                  {group.englishLabel}
                </h3>
              </div>

              {/* Right Column: Vietnamese bullet items */}
              <div className="md:col-span-8">
                <ul className="flex flex-col gap-3 font-sans text-sm md:text-md text-vhn-brown/85 leading-relaxed">
                  {group.bullets.map((bullet, bulletIdx) => (
                    <li key={bulletIdx} className="flex gap-2.5 items-start">
                      <span className="inline-flex justify-center items-center w-5 h-5 bg-vhn-blue-light border border-vhn-brown rounded-full mt-0.5 text-vhn-burgundy select-none font-bold text-xs">
                        ✓
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
