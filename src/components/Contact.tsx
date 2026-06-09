import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, MapPin, Send, CheckCircle2 } from "lucide-react";

// Define the validation schema using Zod in Vietnamese
const contactFormSchema = z.object({
  name: z.string().min(2, { message: "Vui lòng nhập họ tên của bạn (tối thiểu 2 ký tự)" }),
  company: z.string().optional(),
  email: z.string().email({ message: "Địa chỉ email không đúng định dạng" }),
  message: z.string().min(10, { message: "Nội dung tin nhắn phải có ít nhất 10 ký tự" }),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

export default function Contact() {
  const [showToast, setShowToast] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      company: "",
      email: "",
      message: "",
    },
  });

  const onSubmit = (data: ContactFormValues) => {
    setSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      console.log("Form submitted successfully:", data);
      setSubmitting(false);
      setShowToast(true);
      reset();
      
      // Auto-hide toast after 5 seconds
      setTimeout(() => {
        setShowToast(false);
      }, 5000);
    }, 1200);
  };

  return (
    <section id="contact" className="relative bg-white py-24 px-6 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-12 left-12 text-vhn-burgundy text-3xl select-none opacity-20">
        ✦
      </div>
      <div className="absolute bottom-12 right-12 text-vhn-burgundy text-2xl select-none opacity-20">
        ✳
      </div>
      <div className="absolute top-1/2 right-10 text-y2k-yellow text-md select-none opacity-40">
        ●
      </div>

      <div className="mx-auto max-w-6xl relative z-10">
        {/* Section Headings */}
        <div className="text-center mb-16">
          <span className="text-[10px] font-bold tracking-[0.3em] text-vhn-burgundy uppercase block mb-2">
            KẾT NỐI
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-black text-vhn-brown">
            Contact
          </h2>
          <div className="h-1 w-16 bg-vhn-burgundy mx-auto mt-3 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Contact details */}
          <div className="lg:col-span-5 text-left flex flex-col gap-8">
            <div>
              <h3 className="font-serif text-2xl font-bold text-vhn-brown mb-4">
                Kết Nối Với Nhung
              </h3>
              <p className="font-sans text-sm md:text-md text-vhn-brown/80 leading-relaxed max-w-md">
                Mình luôn sẵn sàng đón nhận những ý kiến đóng góp, lời mời cộng tác,
                thực tập hoặc trao đổi chuyên môn về lĩnh vực tài chính, kế toán và
                truyền thông sự kiện. Hãy gửi tin nhắn cho mình nhé!
              </p>
            </div>

            {/* Visual Cutout details */}
            <div className="flex flex-col gap-4 font-sans">
              {/* Email Card */}
              <div
                className="bg-vhn-blue-light/55 border-2 border-vhn-brown p-4 flex items-center gap-4 shadow-[2px_2px_0px_0px_rgba(54,33,24,1)] hover:shadow-[3px_3px_0px_0px_rgba(54,33,24,1)] hover:-translate-y-0.5 transition-all duration-200"
                style={{ borderRadius: "8px 2px 8px 2px" }}
              >
                <div className="p-3 bg-white border border-vhn-brown rounded-md text-vhn-burgundy">
                  <Mail size={18} />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-vhn-burgundy/80">
                    Địa chỉ Email
                  </span>
                  <p className="text-md font-bold text-vhn-brown">
                    hongnhung29012007@gmail.com
                  </p>
                </div>
              </div>

              {/* Phone Card */}
              <div
                className="bg-vhn-cream/60 border-2 border-vhn-brown p-4 flex items-center gap-4 shadow-[2px_2px_0px_0px_rgba(54,33,24,1)] hover:shadow-[3px_3px_0px_0px_rgba(54,33,24,1)] hover:-translate-y-0.5 transition-all duration-200"
                style={{ borderRadius: "2px 8px 2px 8px" }}
              >
                <div className="p-3 bg-white border border-vhn-brown rounded-md text-vhn-burgundy">
                  <Phone size={18} />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-vhn-burgundy/80">
                    Số Điện Thoại
                  </span>
                  <p className="text-md font-bold text-vhn-brown">0981684106</p>
                </div>
              </div>

              {/* Location Card */}
              <div
                className="bg-vhn-blue-light/55 border-2 border-vhn-brown p-4 flex items-center gap-4 shadow-[2px_2px_0px_0px_rgba(54,33,24,1)] hover:shadow-[3px_3px_0px_0px_rgba(54,33,24,1)] hover:-translate-y-0.5 transition-all duration-200"
                style={{ borderRadius: "8px 2px 8px 2px" }}
              >
                <div className="p-3 bg-white border border-vhn-brown rounded-md text-vhn-burgundy">
                  <MapPin size={18} />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-vhn-burgundy/80">
                    Khu Vực Học Tập
                  </span>
                  <p className="text-md font-bold text-vhn-brown">Hà Nội, Việt Nam</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact form inside light-blue card */}
          <div className="lg:col-span-7 w-full relative">
            {/* Scrapbook Sticky Tape */}
            <div className="scrapbook-tape -top-3 right-1/4 rotate-[-3deg] w-24" />

            <div
              className="bg-vhn-blue-light/30 border-2 border-vhn-brown p-6 md:p-8 shadow-[6px_6px_0px_0px_rgba(54,33,24,1)] text-left relative"
              style={{
                borderRadius: "16px 4px 16px 4px",
              }}
            >
              <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5 font-sans">
                {/* Form fields: Name */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="name" className="text-xs font-black uppercase tracking-wider text-vhn-brown">
                    Họ Tên <span className="text-vhn-burgundy">*</span>
                  </label>
                  <input
                    id="name"
                    type="text"
                    {...register("name")}
                    placeholder="Nguyễn Văn A"
                    className={`w-full px-4 py-2.5 rounded-md border-2 border-vhn-brown bg-white font-medium text-vhn-brown placeholder-vhn-brown/40 focus:outline-none focus:ring-1 focus:ring-vhn-burgundy shadow-[2px_2px_0px_0px_rgba(54,33,24,0.15)] ${
                      errors.name ? "border-vhn-burgundy" : "border-vhn-brown"
                    }`}
                  />
                  {errors.name && (
                    <span className="text-xs font-semibold text-vhn-burgundy mt-1">
                      {errors.name.message}
                    </span>
                  )}
                </div>

                {/* Form fields: Company */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="company" className="text-xs font-black uppercase tracking-wider text-vhn-brown">
                    Cơ quan / Tổ chức
                  </label>
                  <input
                    id="company"
                    type="text"
                    {...register("company")}
                    placeholder="Tên trường học hoặc doanh nghiệp"
                    className="w-full px-4 py-2.5 rounded-md border-2 border-vhn-brown bg-white font-medium text-vhn-brown placeholder-vhn-brown/40 focus:outline-none focus:ring-1 focus:ring-vhn-burgundy shadow-[2px_2px_0px_0px_rgba(54,33,24,0.15)]"
                  />
                </div>

                {/* Form fields: Email */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="email" className="text-xs font-black uppercase tracking-wider text-vhn-brown">
                    Địa chỉ Email <span className="text-vhn-burgundy">*</span>
                  </label>
                  <input
                    id="email"
                    type="text"
                    {...register("email")}
                    placeholder="viethongnhung@example.com"
                    className={`w-full px-4 py-2.5 rounded-md border-2 border-vhn-brown bg-white font-medium text-vhn-brown placeholder-vhn-brown/40 focus:outline-none focus:ring-1 focus:ring-vhn-burgundy shadow-[2px_2px_0px_0px_rgba(54,33,24,0.15)] ${
                      errors.email ? "border-vhn-burgundy" : "border-vhn-brown"
                    }`}
                  />
                  {errors.email && (
                    <span className="text-xs font-semibold text-vhn-burgundy mt-1">
                      {errors.email.message}
                    </span>
                  )}
                </div>

                {/* Form fields: Message */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="message" className="text-xs font-black uppercase tracking-wider text-vhn-brown">
                    Nội dung tin nhắn <span className="text-vhn-burgundy">*</span>
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    {...register("message")}
                    placeholder="Nhập tin nhắn chi tiết của bạn tại đây..."
                    className={`w-full px-4 py-2.5 rounded-md border-2 border-vhn-brown bg-white font-medium text-vhn-brown placeholder-vhn-brown/40 focus:outline-none focus:ring-1 focus:ring-vhn-burgundy shadow-[2px_2px_0px_0px_rgba(54,33,24,0.15)] resize-none ${
                      errors.message ? "border-vhn-burgundy" : "border-vhn-brown"
                    }`}
                  />
                  {errors.message && (
                    <span className="text-xs font-semibold text-vhn-burgundy mt-1">
                      {errors.message.message}
                    </span>
                  )}
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={submitting}
                  className="mt-2 w-full border-2 border-vhn-brown bg-vhn-burgundy text-vhn-cream font-bold py-3 px-6 shadow-[4px_4px_0px_0px_rgba(54,33,24,1)] hover:bg-vhn-brown hover:text-white transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50 active:translate-x-0.5 active:translate-y-0.5 active:shadow-[2px_2px_0px_0px_rgba(54,33,24,1)] cursor-pointer"
                  style={{ borderRadius: "8px" }}
                >
                  {submitting ? "Đang xử lý..." : "Gửi thông tin"}
                  <Send size={15} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Retro Styled Scrapbook Toast Alert */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-6 right-6 z-50 flex items-center gap-3 border-2 border-vhn-brown bg-vhn-cream p-4 pr-6 shadow-[6px_6px_0px_0px_rgba(54,33,24,1)] max-w-sm"
            style={{ borderRadius: "12px 2px 12px 2px" }}
          >
            {/* Stamp decorative outline */}
            <div className="absolute top-1 left-1/2 -translate-x-1/2 w-8 h-2 bg-y2k-blue/40 border-x border-dashed border-vhn-brown/30" />
            <div className="p-2 bg-white border border-vhn-brown rounded-full text-vhn-burgundy flex-shrink-0">
              <CheckCircle2 size={24} />
            </div>
            <div>
              <h4 className="font-serif text-sm font-black text-vhn-brown">
                Gửi thông tin thành công!
              </h4>
              <p className="font-sans text-xs text-vhn-brown/80 leading-snug mt-1">
                Cảm ơn bạn đã liên hệ. Vũ Hồng Nhung sẽ phản hồi lại email sớm nhất!
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
