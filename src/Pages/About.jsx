import React, { useEffect, useState, memo, useMemo } from "react";
import { Code, Sparkles, MapPin, Layers, ArrowUpRight, Mail } from "lucide-react";

const Header = memo(() => (
  <div className="text-center lg:mb-10 mb-4 px-[5%]">
    <div className="inline-block relative group">
      <h2
        className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-cyan-300 to-emerald-400"
        data-aos="zoom-in-up"
        data-aos-duration="600"
      >
        About Me
      </h2>
    </div>
    <p
      className="mt-2.5 text-slate-400 max-w-2xl mx-auto text-sm sm:text-base md:text-lg flex items-center justify-center gap-2"
      data-aos="zoom-in-up"
      data-aos-duration="800"
    >
      <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-400 flex-shrink-0" />
      <span>Fresh perspective, clean code, and modern design</span>
      <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-sky-400 flex-shrink-0" />
    </p>
  </div>
));

const ProfileImage = memo(() => (
  <div className="flex justify-center lg:justify-end items-center py-2">
    <div
      className="relative group w-full max-w-lg"
      data-aos="fade-up"
      data-aos-duration="900"
    >
      {/* Fresh Aurora Backdrop */}
      <div className="absolute -inset-4 opacity-35 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-sky-500 via-cyan-400 to-emerald-500 rounded-3xl blur-2xl animate-pulse-slow" />
      </div>

      <div className="relative rounded-3xl p-2 bg-white/[0.06] backdrop-blur-xl border border-white/15 shadow-[0_0_50px_rgba(14,165,233,0.18)] transition-all duration-500 group-hover:scale-[1.02]">
        <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden">
          <img
            src={`${import.meta.env.BASE_URL}Photo.jpeg`}
            alt="Tri Jaka Kurniawan - Sumatera Barat"
            className="w-full h-full object-cover object-[75%_center] transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#060913]/80 via-transparent to-transparent" />

          {/* Location Pill */}
          <div className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 px-3.5 py-2 rounded-2xl bg-slate-950/70 backdrop-blur-md border border-white/15 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs sm:text-sm font-medium text-white">
              Tri Jaka Kurniawan • Sumatera Barat
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
));

const StatCard = memo(({ icon: Icon, color, value, label, description, animation }) => (
  <div data-aos={animation} data-aos-duration={1100} className="relative group">
    <div className="relative z-10 bg-slate-900/55 backdrop-blur-xl rounded-2xl p-6 border border-white/10 overflow-hidden transition-all duration-300 hover:scale-[1.03] hover:border-sky-400/30 hover:shadow-2xl h-full flex flex-col justify-between">
      <div
        className={`absolute -z-10 inset-0 bg-gradient-to-br ${color} opacity-10 group-hover:opacity-20 transition-opacity duration-300`}
      ></div>

      <div className="flex items-center justify-between mb-4">
        <div className="w-14 h-14 rounded-2xl flex items-center justify-center bg-white/10 border border-white/10 transition-transform group-hover:rotate-6">
          <Icon className="w-7 h-7 text-sky-300" />
        </div>
        <span className="font-display text-3xl sm:text-4xl font-bold text-white">
          {value}
        </span>
      </div>

      <div>
        <p className="text-sm uppercase tracking-wider text-slate-200 font-semibold mb-1.5">
          {label}
        </p>
        <div className="flex items-center justify-between">
          <p className="text-xs text-slate-400">{description}</p>
          <ArrowUpRight className="w-4 h-4 text-white/50 group-hover:text-emerald-300 transition-colors" />
        </div>
      </div>
    </div>
  </div>
));

const AboutPage = () => {
  const [stats, setStats] = useState({
    totalProjects: 3,
    totalCertificates: 0,
  });

  useEffect(() => {
    const updateStats = () => {
      const storedProjects = JSON.parse(localStorage.getItem("projects") || "[]");
      const storedCertificates = JSON.parse(localStorage.getItem("certificates") || "[]");

      setStats({
        totalProjects: storedProjects.length > 0 ? storedProjects.length : 3,
        totalCertificates: storedCertificates.length,
      });
    };

    updateStats();

    window.addEventListener("storage", updateStats);
    window.addEventListener("portfolioDataUpdated", updateStats);

    return () => {
      window.removeEventListener("storage", updateStats);
      window.removeEventListener("portfolioDataUpdated", updateStats);
    };
  }, []);

  const { totalProjects, totalCertificates } = stats;

  const statsData = useMemo(
    () => [
      {
        icon: Code,
        color: "from-sky-500 to-cyan-400",
        value: totalProjects,
        label: "Featured Projects",
        description: "Karya web & antarmuka modern",
        animation: "fade-right",
      },
      {
        icon: Layers,
        color: "from-cyan-400 to-emerald-400",
        value: totalCertificates > 0 ? totalCertificates : 12,
        label: totalCertificates > 0 ? "Certificates" : "Tech Stack",
        description:
          totalCertificates > 0
            ? "Sertifikasi & pencapaian"
            : "Teknologi modern yang dikuasai",
        animation: "fade-up",
      },
      {
        icon: MapPin,
        color: "from-emerald-400 to-sky-500",
        value: "Sumbar",
        label: "Asal Daerah",
        description: "Sumatera Barat, Indonesia",
        animation: "fade-left",
      },
    ],
    [totalProjects, totalCertificates]
  );

  return (
    <div
      className="h-auto pb-[10%] text-white overflow-hidden px-[5%] sm:px-[5%] lg:px-[10%] mt-10 sm:mt-0"
      id="About"
      itemScope
      itemType="https://schema.org/Person"
    >
      <Header />

      <div className="w-full mx-auto pt-6 sm:pt-10 relative">
        <div className="flex flex-col-reverse lg:grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="space-y-6 text-center lg:text-left">
            <div className="space-y-3">
              <div
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-400/25 text-emerald-300 text-xs sm:text-sm font-medium"
                data-aos="fade-right"
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>Asal Sumatera Barat</span>
              </div>

              <h2
                className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold"
                data-aos="fade-right"
                data-aos-duration="900"
              >
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-emerald-400">
                  Hello, I&apos;m
                </span>
                <span
                  className="block mt-2 text-slate-100"
                  data-aos="fade-right"
                  data-aos-duration="1100"
                  itemProp="name"
                >
                  Tri Jaka Kurniawan
                </span>
              </h2>
            </div>

            <p
              className="text-base sm:text-lg text-slate-300/90 leading-relaxed text-center lg:text-justify pb-2"
              data-aos="fade-right"
              data-aos-duration="1300"
            >
              Saya <span className="text-white font-medium">Tri Jaka Kurniawan</span>, berasal dari{" "}
              <span className="text-emerald-300 font-medium">Sumatera Barat</span>. Saya fokus
              membangun tampilan website yang segar, modern, cepat, dan nyaman diakses di
              smartphone maupun laptop dengan sentuhan visual yang bersih dan elegan.
            </p>

            {/* Quote Section */}
            <div
              className="relative bg-gradient-to-br from-sky-500/10 via-slate-900/40 to-emerald-500/10 border border-sky-400/25 rounded-2xl p-4 sm:p-5 my-4 backdrop-blur-md shadow-xl overflow-hidden"
              data-aos="fade-up"
              data-aos-duration="1400"
            >
              <div className="absolute top-2 right-4 w-16 h-16 bg-gradient-to-r from-sky-400/20 to-emerald-400/20 rounded-full blur-xl"></div>
              <blockquote className="text-slate-200 text-center lg:text-left italic font-medium text-sm sm:text-base relative z-10">
                &ldquo;Terinspirasi dari indahnya alam Sumatera Barat, terus berkarya menghadirkan pengalaman digital yang segar, cepat, dan bermakna.&rdquo;
              </blockquote>
            </div>

            <div className="flex flex-col sm:flex-row items-center lg:items-start gap-3.5 w-full">
              <a href="#Portofolio" className="w-full sm:w-auto">
                <button
                  data-aos="fade-up"
                  data-aos-duration="800"
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-sky-500 to-emerald-500 text-white font-medium transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2 shadow-lg shadow-sky-500/20 hover:shadow-xl"
                >
                  <Code className="w-4 h-4 sm:w-5 sm:h-5" /> Lihat Portofolio
                </button>
              </a>
              <a href="#Contact" className="w-full sm:w-auto">
                <button
                  data-aos="fade-up"
                  data-aos-duration="1000"
                  className="w-full sm:w-auto px-6 py-3 rounded-xl border border-sky-400/40 text-sky-300 font-medium transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2 hover:bg-sky-500/10"
                >
                  <Mail className="w-4 h-4 sm:w-5 sm:h-5" /> Hubungi Saya
                </button>
              </a>
            </div>
          </div>

          <ProfileImage />
        </div>

        <a href="#Portofolio">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-14 cursor-pointer">
            {statsData.map((stat) => (
              <StatCard key={stat.label} {...stat} />
            ))}
          </div>
        </a>
      </div>
    </div>
  );
};

export default memo(AboutPage);
