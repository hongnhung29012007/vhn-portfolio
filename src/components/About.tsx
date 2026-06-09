import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { GraduationCap, Award, BookOpen, FileCheck, Mail, School } from "lucide-react";

export default function About() {
  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 80,
        damping: 12,
      },
    },
  };

  const cardsInfo = [
    {
      title: "Trường Đại Học",
      detail: "UWE Bristol – Kế toán Tài chính",
      description: "Chương trình đào tạo tiêu chuẩn quốc tế của Đại học West of England, kết hợp kiến thức tài chính chuyên sâu và kỹ năng thực hành.",
      icon: <GraduationCap className="w-6 h-6 text-vhn-burgundy" />,
      rotation: "rotate-[-1deg]",
      tapeColor: "bg-y2k-blue/30",
    },
    {
      title: "Cơ Sở Học Tập",
      detail: "THPT HES – ĐHQGHN, 2023–2026",
      description: "Học sinh trường Trung học phổ thông Khoa học Giáo dục (HES), trường thành viên thuộc Đại học Quốc gia Hà Nội.",
      icon: <School className="w-6 h-6 text-vhn-burgundy" />,
      rotation: "rotate-[1deg]",
      tapeColor: "bg-y2k-yellow/30",
    },
    {
      title: "GPA THPT",
      detail: "~8.7 / 10 (3 Năm Học)",
      description: "Duy trì thành tích học tập xuất sắc toàn khóa học với thế mạnh vượt trội ở các môn Khoa học Xã hội và Quản trị.",
      icon: <Award className="w-6 h-6 text-vhn-burgundy" />,
      rotation: "rotate-[2deg]",
      tapeColor: "bg-vhn-burgundy/20",
    },
    {
      title: "Ngoại Ngữ",
      detail: "IELTS 6.0",
      description: "Năng lực tiếng Anh học thuật vững vàng, tự tin làm việc và nghiên cứu trực tiếp trong môi trường giáo dục liên kết quốc tế.",
      icon: <BookOpen className="w-6 h-6 text-vhn-burgundy" />,
      rotation: "rotate-[-2deg]",
      tapeColor: "bg-y2k-yellow/30",
    },
    {
      title: "Chứng Chỉ",
      detail: "HubSpot Academy",
      description: "Sở hữu 02 chứng chỉ chuyên nghiệp: Inbound Marketing & Digital Advertising, minh chứng cho tư duy truyền thông đa kênh.",
      icon: <FileCheck className="w-6 h-6 text-vhn-burgundy" />,
      rotation: "rotate-[1.5deg]",
      tapeColor: "bg-y2k-blue/30",
    },
    {
      title: "Liên Hệ Trực Tiếp",
      detail: "hongnhung29012007@gmail.com",
      description: "Cơ hội cộng tác dự án, thực tập hoặc trao đổi chuyên môn. Phản hồi nhanh chóng trong vòng 24 giờ.",
      icon: <Mail className="w-6 h-6 text-vhn-burgundy" />,
      rotation: "rotate-[-1.5deg]",
      tapeColor: "bg-vhn-burgundy/20",
    },
  ];

  return (
    <section
      id="about"
      className="relative bg-vhn-blue-light border-y-2 border-vhn-brown py-20 px-6 overflow-hidden"
    >
      {/* Scattered Corner Asterisks */}
      <div className="absolute top-8 left-8 text-vhn-burgundy text-2xl select-none opacity-40">
        ✳
      </div>
      <div className="absolute bottom-8 right-8 text-vhn-burgundy text-2xl select-none opacity-40">
        ✳
      </div>
      <div className="absolute top-12 right-12 text-y2k-blue text-lg select-none">
        ●
      </div>
      <div className="absolute bottom-12 left-12 text-y2k-yellow text-lg select-none">
        ●
      </div>

      <div className="mx-auto max-w-6xl">
        {/* Section Headings */}
        <div className="text-center mb-16">
          <span className="text-[10px] font-bold tracking-[0.3em] text-vhn-burgundy uppercase block mb-2">
            GIỚI THIỆU
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-black text-vhn-brown">
            About
          </h2>
          <div className="h-1 w-16 bg-vhn-burgundy mx-auto mt-3 rounded-full" />
        </div>

        {/* Scrapbook Clipping Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center"
        >
          {cardsInfo.map((card, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              className={`w-full max-w-[340px] p-6 pt-9 bg-white border-2 border-vhn-brown shadow-[4px_4px_0px_0px_rgba(54,33,24,1)] hover:shadow-[6px_6px_0px_0px_rgba(54,33,24,1)] hover:-translate-y-1 transition-all duration-300 relative ${card.rotation}`}
              style={{
                borderRadius: idx % 2 === 0 ? "8px 20px 8px 20px" : "20px 8px 20px 8px",
              }}
            >
              {/* Tape Effect */}
              <div
                className={`absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-6 border-x border-dashed border-vhn-brown/40 opacity-75 backdrop-blur-[0.5px] rotate-[1deg] ${card.tapeColor}`}
              />

              {/* Card Header Icon & Title */}
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-vhn-blue-light/50 border border-vhn-brown/20 rounded-md">
                  {card.icon}
                </div>
                <h3 className="font-serif text-lg font-bold text-vhn-brown">
                  {card.title}
                </h3>
              </div>

              {/* Credentials / Details */}
              <h4 className="font-sans text-md font-bold text-vhn-burgundy mb-2 leading-snug">
                {card.detail}
              </h4>

              {/* Description */}
              <p className="font-sans text-sm text-vhn-brown/80 leading-relaxed">
                {card.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
