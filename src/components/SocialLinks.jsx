import { useEffect } from "react";
import {
  Linkedin,
  Github,
  Instagram,
  MapPin,
  ExternalLink,
} from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";

const socialLinks = [
  {
    name: "Instagram",
    displayName: "Instagram",
    subText: "Tri Jaka Kurniawan",
    icon: Instagram,
    url: "https://www.instagram.com/",
    color: "#38bdf8",
    gradient: "from-sky-500 via-cyan-400 to-emerald-400",
  },
  {
    name: "LinkedIn",
    displayName: "LinkedIn",
    subText: "Profil Profesional",
    icon: Linkedin,
    url: "https://www.linkedin.com/",
    color: "#0ea5e9",
    gradient: "from-sky-500 to-blue-500",
  },
  {
    name: "GitHub",
    displayName: "GitHub",
    subText: "Eksplorasi Kode",
    icon: Github,
    url: "https://github.com/",
    color: "#34d399",
    gradient: "from-emerald-500 to-teal-400",
  },
];

const SocialLinks = () => {
  useEffect(() => {
    AOS.init({
      offset: 10,
    });
  }, []);

  return (
    <div className="w-full bg-gradient-to-br from-white/[0.07] to-white/[0.02] border border-white/10 rounded-2xl p-5 py-6 backdrop-blur-xl">
      <h3
        className="font-display text-lg font-semibold text-white mb-4 flex items-center gap-2.5"
        data-aos="fade-down"
      >
        <span className="inline-block w-7 h-1 bg-gradient-to-r from-sky-400 to-emerald-400 rounded-full"></span>
        Profil &amp; Koneksi
      </h3>

      <div className="flex flex-col gap-3.5">
        {/* Origin Highlight Row */}
        <div
          className="relative flex items-center justify-between p-4 rounded-xl bg-gradient-to-r from-sky-500/10 to-emerald-500/10 border border-sky-400/25 overflow-hidden"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          <div className="relative flex items-center gap-3.5">
            <div className="p-2.5 rounded-xl bg-emerald-500/20 border border-emerald-400/30">
              <MapPin className="w-5 h-5 text-emerald-300" />
            </div>
            <div className="flex flex-col">
              <span className="text-base font-bold text-white leading-tight">
                Tri Jaka Kurniawan
              </span>
              <span className="text-xs sm:text-sm text-emerald-300 mt-0.5">
                Asal Sumatera Barat, Indonesia
              </span>
            </div>
          </div>
        </div>

        {/* Platform Links Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {socialLinks.map((link, index) => (
            <a
              key={link.name}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex items-center gap-3 p-3.5 rounded-xl bg-white/5 border border-white/10 overflow-hidden hover:border-sky-400/35 transition-all duration-300"
              data-aos="fade-up"
              data-aos-delay={150 + index * 80}
            >
              <div
                className={`absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-300 bg-gradient-to-r ${link.gradient}`}
              />

              <div className="relative p-2 rounded-lg bg-white/5">
                <link.icon
                  className="w-4 h-4 transition-transform duration-300 group-hover:scale-110"
                  style={{ color: link.color }}
                />
              </div>

              <div className="flex flex-col min-w-0">
                <span className="text-sm font-semibold text-slate-200 group-hover:text-white transition-colors">
                  {link.displayName}
                </span>
                <span className="text-[11px] text-slate-400 truncate group-hover:text-slate-300">
                  {link.subText}
                </span>
              </div>

              <ExternalLink className="w-3.5 h-3.5 text-slate-500 group-hover:text-white ml-auto opacity-0 group-hover:opacity-100 transition-all duration-300" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SocialLinks;
