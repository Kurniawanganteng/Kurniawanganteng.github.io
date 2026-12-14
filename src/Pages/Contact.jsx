import React, { useState } from "react";
import { Share2, User, Mail, MessageSquare, Send } from "lucide-react";
import SocialLinks from "../components/SocialLinks";
import Komentar from "../components/Commentar";
import Swal from "sweetalert2";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const existingMessages = JSON.parse(
        localStorage.getItem("contact_messages") || "[]"
      );
      existingMessages.unshift({
        ...formData,
        sentAt: new Date().toISOString(),
      });
      localStorage.setItem(
        "contact_messages",
        JSON.stringify(existingMessages.slice(0, 20))
      );

      await Swal.fire({
        title: "Pesan Tercatat!",
        text: `Terima kasih ${formData.name}, pesan Anda untuk Tri Jaka Kurniawan telah tersimpan.`,
        icon: "success",
        confirmButtonColor: "#0ea5e9",
        background: "#0b1120",
        color: "#f8fafc",
        timer: 2500,
        timerProgressBar: true,
      });

      setFormData({
        name: "",
        email: "",
        message: "",
      });
    } catch {
      Swal.fire({
        title: "Gagal!",
        text: "Terjadi kesalahan. Silakan coba lagi nanti.",
        icon: "error",
        confirmButtonColor: "#0ea5e9",
        background: "#0b1120",
        color: "#f8fafc",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="px-[5%] sm:px-[5%] lg:px-[10%]">
      <div className="text-center lg:mt-[5%] mt-10 mb-2 sm:px-0 px-[5%]">
        <h2
          data-aos="fade-down"
          data-aos-duration="900"
          className="font-display inline-block text-3xl md:text-5xl font-bold text-center mx-auto text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-cyan-300 to-emerald-400"
        >
          Hubungi Saya
        </h2>
        <p
          data-aos="fade-up"
          data-aos-duration="1000"
          className="text-slate-400 max-w-2xl mx-auto text-sm md:text-base mt-2"
        >
          Punya pertanyaan atau ingin berkolaborasi dengan Tri Jaka Kurniawan? Kirimi pesan melalui form di bawah ini.
        </p>
      </div>

      <div
        className="h-auto py-10 flex items-center justify-center md:px-0"
        id="Contact"
      >
        <div className="container px-[1%] grid grid-cols-1 lg:grid-cols-[45%_55%] 2xl:grid-cols-[38%_62%] gap-8 lg:gap-12">
          <div className="bg-slate-900/55 backdrop-blur-xl rounded-3xl border border-white/10 shadow-2xl p-6 py-8 sm:p-10 transform transition-all duration-500 hover:border-sky-400/25">
            <div className="flex justify-between items-start mb-8">
              <div>
                <h2 className="font-display text-3xl sm:text-4xl font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-emerald-400">
                  Hubungi
                </h2>
                <p className="text-slate-400 text-sm sm:text-base">
                  Ada yang ingin didiskusikan? Kirim pesan dan mari terhubung.
                </p>
              </div>
              <Share2 className="w-9 h-9 text-sky-400 opacity-60 flex-shrink-0" />
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div data-aos="fade-up" data-aos-delay="100" className="relative group">
                <User className="absolute left-4 top-4 w-5 h-5 text-slate-400 group-focus-within:text-sky-400 transition-colors" />
                <input
                  type="text"
                  name="name"
                  placeholder="Nama Anda"
                  value={formData.name}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  className="w-full p-4 pl-12 bg-white/5 rounded-xl border border-white/15 placeholder-slate-500 text-white focus:outline-none focus:ring-2 focus:ring-sky-400/40 focus:border-sky-400/50 transition-all duration-300 hover:border-sky-400/30 disabled:opacity-50"
                  required
                />
              </div>
              <div data-aos="fade-up" data-aos-delay="200" className="relative group">
                <Mail className="absolute left-4 top-4 w-5 h-5 text-slate-400 group-focus-within:text-sky-400 transition-colors" />
                <input
                  type="email"
                  name="email"
                  placeholder="Email Anda"
                  value={formData.email}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  className="w-full p-4 pl-12 bg-white/5 rounded-xl border border-white/15 placeholder-slate-500 text-white focus:outline-none focus:ring-2 focus:ring-sky-400/40 focus:border-sky-400/50 transition-all duration-300 hover:border-sky-400/30 disabled:opacity-50"
                  required
                />
              </div>
              <div data-aos="fade-up" data-aos-delay="300" className="relative group">
                <MessageSquare className="absolute left-4 top-4 w-5 h-5 text-slate-400 group-focus-within:text-sky-400 transition-colors" />
                <textarea
                  name="message"
                  placeholder="Pesan Anda"
                  value={formData.message}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  className="w-full resize-none p-4 pl-12 bg-white/5 rounded-xl border border-white/15 placeholder-slate-500 text-white focus:outline-none focus:ring-2 focus:ring-sky-400/40 focus:border-sky-400/50 transition-all duration-300 hover:border-sky-400/30 h-[9.9rem] disabled:opacity-50"
                  required
                />
              </div>
              <button
                data-aos="fade-up"
                data-aos-delay="400"
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-sky-500 to-emerald-500 text-white py-4 rounded-xl font-semibold transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-sky-500/20 active:scale-[0.98] flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
              >
                <Send className="w-5 h-5" />
                {isSubmitting ? "Mengirim..." : "Kirim Pesan"}
              </button>
            </form>

            <div className="mt-8 pt-6 border-t border-white/10">
              <SocialLinks />
            </div>
          </div>

          <div className="bg-slate-900/55 backdrop-blur-xl rounded-3xl border border-white/10 p-3 py-4 md:p-8 md:py-8 shadow-2xl transform transition-all duration-500 hover:border-sky-400/25">
            <Komentar />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
