import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { Briefcase } from "lucide-react";

export default function Experience() {
  const experiences = [
    {
      year: "2026",
      role: "Hợp tác Phát triển Giáo dục",
      org: "Viện Đào tạo Quốc tế",
      bullets: [
        "Phối hợp cùng Viện Đào tạo Quốc tế lên ý tưởng và triển khai các mô hình giáo dục sáng tạo đột phá như Business Game và Legovation.",
        "Hỗ trợ đắc lực cho đội ngũ tuyển sinh trong việc truyền tải thông tin chương trình học và tương tác, tư vấn trực tiếp với các em học sinh học viên tiềm năng.",
      ],
    },
    {
      year: "2025",
      role: "Thực tập sinh Phân tích Đầu tư",
      org: "Công ty Cổ phần Chứng khoán SSI",
      bullets: [
        "Nghiên cứu thị trường tài chính, phân tích sâu các chỉ số kinh doanh và lập báo cáo định giá chuyên nghiệp.",
        <span key="ssi-reports">
          Trực tiếp thực hiện 2 báo cáo phân tích chuyên sâu doanh nghiệp:{" "}
          <a
            href="https://docs.google.com/document/d/1rm3P9RZ7shA2WsMOKadq6696F9PCY094ow7fPdySYck/edit?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="text-vhn-burgundy underline font-bold hover:text-vhn-brown transition-colors"
          >
            Báo cáo phân tích NKG (CTCP Thép Nam Kim)
          </a>{" "}
          và{" "}
          <a
            href="https://docs.google.com/document/d/1WVsWHDMD1kKZoCc8xGUY0bVSHBbAt87gaj9w0phFGNs/edit?tab=t.0#heading=h.qa64m5r3mbyb"
            target="_blank"
            rel="noopener noreferrer"
            className="text-vhn-burgundy underline font-bold hover:text-vhn-brown transition-colors"
          >
            Báo cáo phân tích NVL (CTCP Tập đoàn Đầu tư Địa ốc NOVA)
          </a>.
        </span>,
        "Đề xuất các khuyến nghị đầu tư dựa trên mô hình định giá chi tiết, phân tích rủi ro và tiềm năng tăng trưởng ngành."
      ],
    },
    {
      year: "2025",
      role: "Intern Quản lý Dự án",
      org: "UWE Bristol",
      bullets: [
        "Hỗ trợ tổ chức chuỗi sự kiện School tour & Career fair với quy mô đa dạng, tối ưu hóa công tác hậu cần và điều phối chương trình.",
        "Trực tiếp thực hiện và vận hành lớp học trải nghiệm thực tế cho nhóm khoảng 30 học sinh cùng team tư vấn tuyển sinh của UWE Bristol.",
      ],
    },
    {
      year: "2024",
      role: "Trưởng Ban Tài chính",
      org: "CLB Truyền thông HES",
      bullets: [
        "Chịu trách nhiệm lập kế hoạch tài chính chi tiết và quản trị ngân sách toàn bộ hoạt động của Câu lạc bộ Truyền thông.",
        "Tối ưu hóa quy trình thu - chi thực tế, đảm bảo việc sử dụng nguồn vốn hiệu quả, minh bạch và rõ ràng tuyệt đối.",
        "Trực tiếp quản lý, phân bổ công việc và đào tạo nhân sự trực thuộc ban Tài chính.",
      ],
    },
    {
      year: "2023",
      role: "Ban Hậu cần – Nhân sự",
      org: "CLB Truyền thông HES",
      bullets: [
        "Tham gia CLB Truyền thông của trường trong ban Hậu cần - Nhân sự, hỗ trợ gắn kết các thành viên.",
        "Phối hợp điều phối hậu cần cho chuỗi sự kiện tiêu biểu của HES (Hội xuân, Lễ Giáng sinh, HES Open Day, Tuần lễ đọc,...).",
        "Quản lý trang thiết bị kỹ thuật và nhân lực tại hậu trường, đảm bảo các sự kiện lớn diễn ra trơn tru, đúng tiến độ.",
      ],
    },
  ];

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const rowVariants: Variants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        type: "spring",
        stiffness: 70,
        damping: 15,
      },
    },
  };

  return (
    <section id="experience" className="relative bg-white py-24 px-6 overflow-hidden">
      {/* Scattered background accents */}
      <div className="absolute top-16 right-16 text-vhn-burgundy text-3xl select-none opacity-20">
        ✦
      </div>
      <div className="absolute bottom-16 left-16 text-vhn-burgundy text-3xl select-none opacity-20">
        ✳
      </div>
      <div className="absolute top-1/3 left-10 text-y2k-yellow text-md select-none opacity-40">
        ●
      </div>

      <div className="mx-auto max-w-6xl">
        {/* Section Headings */}
        <div className="text-center mb-20">
          <span className="text-[10px] font-bold tracking-[0.3em] text-vhn-burgundy uppercase block mb-2">
            HÀNH TRÌNH
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-black text-vhn-brown">
            Experience
          </h2>
          <div className="h-1 w-16 bg-vhn-burgundy mx-auto mt-3 rounded-full" />
        </div>

        {/* 3-Column Timeline List */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col gap-1 md:gap-0"
        >
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              variants={rowVariants}
              className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-8 md:py-10 border-b border-dashed border-vhn-brown/20 hover:bg-vhn-blue-light/10 transition-colors duration-300 rounded-lg px-4"
            >
              {/* Column 1: Year (burgundy, Playfair Display) */}
              <div className="md:col-span-2 flex items-start">
                <span className="font-serif text-4xl md:text-5xl font-extrabold text-vhn-burgundy tracking-tight relative">
                  {exp.year}
                  <span className="absolute -top-1 -right-2 text-xs text-y2k-blue opacity-50">✦</span>
                </span>
              </div>

              {/* Column 2: Role & Organisation */}
              <div className="md:col-span-4 flex flex-col gap-1.5 justify-start pt-1.5">
                <span className="inline-flex items-center gap-2 text-xs font-black tracking-widest text-vhn-burgundy uppercase">
                  <Briefcase size={12} className="inline" /> Role
                </span>
                <h3 className="font-sans text-lg font-black text-vhn-brown leading-snug">
                  {exp.role}
                </h3>
                <span className="font-serif text-sm font-semibold italic text-vhn-brown/70">
                  {exp.org}
                </span>
              </div>

              {/* Column 3: Bullet points task lists */}
              <div className="md:col-span-6 pt-1.5">
                <ul className="flex flex-col gap-3 font-sans text-sm md:text-md text-vhn-brown/85 leading-relaxed">
                  {exp.bullets.map((bullet, bulletIdx) => (
                    <li key={bulletIdx} className="flex gap-2.5 items-start">
                      <span className="text-vhn-burgundy select-none mt-1 font-bold">✳</span>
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
