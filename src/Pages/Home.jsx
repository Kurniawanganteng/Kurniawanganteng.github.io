import React, { useState, useEffect, useCallback, memo } from "react";
import { Helmet } from "react-helmet-async";
import { Mail, ExternalLink, MapPin, Sparkles, Compass, ArrowDownRight } from "lucide-react";
import AOS from "aos";

const StatusBadge = memo(() => (
  <div className="inline-block animate-float lg:mx-0" data-aos="zoom-in" data-aos-delay="300">
    <div className="relative group">
      <div className="absolute -inset-0.5 bg-gradient-to-r from-sky-400 to-emerald-400 rounded-full blur opacity-30 group-hover:opacity-60 transition duration-700"></div>
      <div className="relative px-3.5 sm:px-4 py-2 rounded-full bg-slate-950/75 backdrop-blur-xl border border-white/10">
        <span className="text-sky-200 sm:text-sm text-xs font-medium flex items-center gap-2">
          <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-400" />
          Asal Sumatera Barat • Indonesia
        </span>
      </div>
    </div>
  </div>
));

const MainTitle = memo(() => (
  <div className="space-y-2" data-aos="fade-up" data-aos-delay="450">
    <h1 className="font-display text-4xl sm:text-6xl lg:text-6xl xl:text-7xl font-bold tracking-tight leading-[1.08]">
      <span className="relative inline-block">
        <span className="absolute -inset-2 bg-gradient-to-r from-sky-500 to-emerald-400 blur-2xl opacity-20"></span>
        <span className="relative bg-gradient-to-r from-white via-sky-100 to-cyan-200 bg-clip-text text-transparent">
          Tri Jaka
        </span>
      </span>
      <br />
      <span className="relative inline-block mt-1">
        <span className="absolute -inset-2 bg-gradient-to-r from-sky-500 to-emerald-500 blur-2xl opacity-20"></span>
        <span className="relative bg-gradient-to-r from-sky-400 via-cyan-300 to-emerald-400 bg-clip-text text-transparent">
          Kurniawan
        </span>
      </span>
    </h1>
  </div>
));

const TechStack = memo(({ tech }) => (
  <div className="px-3.5 py-1.5 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 text-xs sm:text-sm text-slate-300 hover:text-white hover:border-sky-400/40 hover:bg-sky-500/10 transition-all duration-300">
    {tech}
  </div>
));

const CTAButton = memo(({ href, text, icon: Icon, primary = false }) => (
  <a href={href} className="flex-1 sm:flex-none">
    <button className="group relative w-full sm:w-[170px]">
      <div
        className={`absolute -inset-0.5 rounded-xl blur-md transition-all duration-500 ${
          primary
            ? "bg-gradient-to-r from-sky-500 to-emerald-500 opacity-60 group-hover:opacity-95"
            : "bg-gradient-to-r from-sky-400/40 to-emerald-400/40 opacity-30 group-hover:opacity-70"
        }`}
      ></div>
      <div
        className={`relative h-11 rounded-xl border leading-none overflow-hidden flex items-center justify-center gap-2 text-sm font-medium transition-all duration-300 ${
          primary
            ? "bg-gradient-to-r from-sky-500 to-emerald-500 border-white/20 text-white"
            : "bg-slate-950/90 backdrop-blur-xl border-white/15 text-slate-100 hover:border-sky-400/40"
        }`}
      >
        <span className="relative z-10">{text}</span>
        <Icon
          className={`w-4 h-4 relative z-10 ${
            text === "Hubungi" ? "group-hover:translate-x-1" : "group-hover:rotate-12"
          } transition-transform duration-300`}
        />
      </div>
    </button>
  </a>
));

const TYPING_SPEED = 90;
const ERASING_SPEED = 45;
const PAUSE_DURATION = 1800;
const WORDS = [
  "Asal Sumatera Barat",
  "Web & Digital Creator",
  "Modern UI Enthusiast",
];
const TECH_STACK = ["Web Design", "ReactJS", "Tailwind CSS", "UI/UX Modern"];

const Home = () => {
  const [text, setText] = useState("");
  const [isTyping, setIsTyping] = useState(true);
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const handleResize = () => AOS.refresh();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    setIsLoaded(true);
    return () => setIsLoaded(false);
  }, []);

  const handleTyping = useCallback(() => {
    if (isTyping) {
      if (charIndex < WORDS[wordIndex].length) {
        setText((prev) => prev + WORDS[wordIndex][charIndex]);
        setCharIndex((prev) => prev + 1);
      } else {
        setTimeout(() => setIsTyping(false), PAUSE_DURATION);
      }
    } else {
      if (charIndex > 0) {
        setText((prev) => prev.slice(0, -1));
        setCharIndex((prev) => prev - 1);
      } else {
        setWordIndex((prev) => (prev + 1) % WORDS.length);
        setIsTyping(true);
      }
    }
  }, [charIndex, isTyping, wordIndex]);

  useEffect(() => {
    const timeout = setTimeout(
      handleTyping,
      isTyping ? TYPING_SPEED : ERASING_SPEED
    );
    return () => clearTimeout(timeout);
  }, [handleTyping]);

  return (
    <>
      <Helmet>
        <title>Tri Jaka Kurniawan — Portofolio | Sumatera Barat</title>
        <meta
          name="description"
          content="Website portofolio resmi Tri Jaka Kurniawan, berasal dari Sumatera Barat. Menghadirkan desain web modern, responsif, dan segar."
        />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content="Tri Jaka Kurniawan — Portofolio" />
        <meta
          property="og:description"
          content="Portofolio resmi Tri Jaka Kurniawan, asal Sumatera Barat."
        />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="/Photo.jpeg" />
        <script type="application/ld+json">{`
          {
            "@context": "https://schema.org",
            "@type": "Person",
            "name": "Tri Jaka Kurniawan",
            "jobTitle": "Digital Creator & Web Enthusiast",
            "homeLocation": {
              "@type": "Place",
              "name": "Sumatera Barat, Indonesia"
            }
          }
        `}</script>
      </Helmet>

      <div
        className="min-h-screen bg-transparent overflow-hidden px-[5%] sm:px-[5%] lg:px-[10%]"
        id="Home"
      >
        <div
          className={`relative z-10 transition-all duration-1000 ${
            isLoaded ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="container mx-auto min-h-screen flex items-center pt-24 pb-12 lg:py-0">
            <div className="w-full flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-14">
              {/* Left Column */}
              <div
                className="w-full lg:w-[52%] space-y-6 text-left order-1"
                data-aos="fade-right"
                data-aos-delay="200"
              >
                <div className="space-y-4 sm:space-y-5">
                  <StatusBadge />
                  <MainTitle />

                  {/* Typing Effect */}
                  <div
                    className="h-8 flex items-center"
                    data-aos="fade-up"
                    data-aos-delay="600"
                  >
                    <span className="text-lg sm:text-xl md:text-2xl bg-gradient-to-r from-slate-100 to-sky-200 bg-clip-text text-transparent font-medium">
                      {text}
                    </span>
                    <span className="w-[3px] h-6 bg-gradient-to-t from-sky-400 to-emerald-400 ml-1.5 animate-pulse"></span>
                  </div>

                  {/* Description */}
                  <p
                    className="text-sm sm:text-base md:text-lg text-slate-300/90 max-w-xl leading-relaxed font-light"
                    data-aos="fade-up"
                    data-aos-delay="750"
                  >
                    Berasal dari <span className="text-emerald-300 font-medium">Sumatera Barat</span>. Berfokus pada pengembangan antarmuka web modern, desain yang segar, serta solusi digital yang nyaman diakses di smartphone maupun desktop.
                  </p>

                  {/* Tech Stack Pills */}
                  <div
                    className="flex flex-wrap gap-2.5 justify-start"
                    data-aos="fade-up"
                    data-aos-delay="900"
                  >
                    {TECH_STACK.map((tech, index) => (
                      <TechStack key={index} tech={tech} />
                    ))}
                  </div>

                  {/* CTA Buttons */}
                  <div
                    className="flex flex-row gap-3 w-full sm:w-auto pt-1 justify-start"
                    data-aos="fade-up"
                    data-aos-delay="1050"
                  >
                    <CTAButton
                      href="#Portofolio"
                      text="Lihat Karya"
                      icon={ExternalLink}
                      primary
                    />
                    <CTAButton
                      href="#Contact"
                      text="Hubungi"
                      icon={Mail}
                    />
                  </div>
                </div>
              </div>

              {/* Right Column - Fresh Scenic Photo Card */}
              <div
                className="w-full lg:w-[48%] relative flex items-center justify-center order-2"
                onMouseEnter={() => setIsHovering(true)}
                onMouseLeave={() => setIsHovering(false)}
                data-aos="fade-left"
                data-aos-delay="450"
              >
                <div className="relative w-full max-w-xl">
                  {/* Aurora Glow */}
                  <div
                    className={`absolute -inset-3 bg-gradient-to-tr from-sky-500/30 via-cyan-400/20 to-emerald-500/30 rounded-3xl blur-2xl transition-all duration-700 ${
                      isHovering ? "opacity-80 scale-105" : "opacity-45 scale-100"
                    }`}
                  ></div>

                  {/* Glass Photo Frame */}
                  <div className="relative rounded-3xl p-2 sm:p-3 bg-white/[0.06] backdrop-blur-xl border border-white/15 shadow-2xl overflow-hidden transition-transform duration-500 hover:scale-[1.015]">
                    <div className="relative overflow-hidden rounded-2xl aspect-[16/10]">
                      <img
                        src={`${import.meta.env.BASE_URL}Photo.jpeg`}
                        alt="Tri Jaka Kurniawan - Sumatera Barat"
                        fetchPriority="high"
                        decoding="async"
                        className={`w-full h-full object-cover object-[75%_center] transition-transform duration-700 ${
                          isHovering ? "scale-105" : "scale-100"
                        }`}
                      />

                      {/* Subtle Gradient Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#060913]/85 via-[#060913]/15 to-transparent"></div>

                      {/* Top Chip */}
                      <div className="absolute top-3 left-3 sm:top-4 sm:left-4 px-3 py-1.5 rounded-full bg-slate-950/60 backdrop-blur-md border border-white/15 flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-sky-300" />
                        <span className="text-[11px] sm:text-xs font-medium text-white">
                          Fresh Portfolio
                        </span>
                      </div>

                      {/* Bottom Info Bar */}
                      <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 flex items-end justify-between gap-2">
                        <div>
                          <p className="text-white font-display font-semibold text-sm sm:text-base leading-tight">
                            Tri Jaka Kurniawan
                          </p>
                          <p className="text-emerald-300 text-xs flex items-center gap-1 mt-0.5">
                            <Compass className="w-3.5 h-3.5" />
                            Sumatera Barat, Indonesia
                          </p>
                        </div>
                        <a
                          href="#About"
                          className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/15 text-xs text-white font-medium flex items-center gap-1 transition-colors"
                        >
                          Profil
                          <ArrowDownRight className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default memo(Home);
