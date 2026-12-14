import React, { useEffect, useState, useCallback } from "react";
import { supabase } from "../supabase";
import PropTypes from "prop-types";
import SwipeableViews from "react-swipeable-views";
import { useTheme } from "@mui/material/styles";
import AppBar from "@mui/material/AppBar";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import CardProject from "../components/CardProject";
import TechStackIcon from "../components/TechStackIcon";
import Certificate from "../components/Certificate";
import { Code, Award, Boxes } from "lucide-react";

const DEFAULT_PROJECTS = [
  {
    id: 1,
    Title: "Fresh Personal Portfolio",
    Description:
      "Website portofolio modern dengan tampilan glassmorphism, responsif penuh untuk akses cepat lewat smartphone maupun desktop.",
    Img: `${import.meta.env.BASE_URL}Photo.jpeg`,
    Link: "#Home",
    Github: "Private",
    TechStack: ["React", "Tailwind", "Javascript"],
    Features: [
      "Desain responsif mobile-first",
      "Tema aurora cyan-emerald yang segar",
      "Optimasi performa ringan di HP",
    ],
  },
  {
    id: 2,
    Title: "Pesona Sumatera Barat",
    Description:
      "Konsep landing page pariwisata dan budaya Sumatera Barat dengan visual lanskap danau serta pegunungan yang bersih dan interaktif.",
    Img: `${import.meta.env.BASE_URL}Photo.jpeg`,
    Link: "#About",
    Github: "Private",
    TechStack: ["React", "Tailwind", "HTML", "CSS"],
    Features: [
      "Tipografi editorial modern",
      "Tata letak panorama & card adaptif",
      "Navigasi cepat dan ramah pengguna",
    ],
  },
  {
    id: 3,
    Title: "Interactive Digital Profile",
    Description:
      "Profil digital interaktif dengan showcase teknologi, detail proyek dinamis, dan formulir kontak yang praktis.",
    Img: `${import.meta.env.BASE_URL}Coding.gif`,
    Link: "#Contact",
    Github: "Private",
    TechStack: ["React", "Javascript", "Tailwind"],
    Features: [
      "Detail proyek dinamis dengan routing",
      "Showcase tech stack modern",
      "Integrasi kontak responsif",
    ],
  },
];

const ToggleButton = ({ onClick, isShowingMore }) => (
  <button
    onClick={onClick}
    className="px-4 py-2 text-slate-300 hover:text-white text-sm font-medium transition-all duration-300 ease-in-out flex items-center gap-2 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 hover:border-sky-400/40 backdrop-blur-sm group relative overflow-hidden"
  >
    <span className="relative z-10 flex items-center gap-2">
      {isShowingMore ? "See Less" : "See More"}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`transition-transform duration-300 ${
          isShowingMore ? "group-hover:-translate-y-0.5" : "group-hover:translate-y-0.5"
        }`}
      >
        <polyline points={isShowingMore ? "18 15 12 9 6 15" : "6 9 12 15 18 9"}></polyline>
      </svg>
    </span>
    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-emerald-400/60 transition-all duration-300 group-hover:w-full"></span>
  </button>
);

function TabPanel({ children, value, index, ...other }) {
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`full-width-tabpanel-${index}`}
      aria-labelledby={`full-width-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: { xs: 1, sm: 3 } }}>
          <Typography component="div">{children}</Typography>
        </Box>
      )}
    </div>
  );
}

TabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired,
};

function a11yProps(index) {
  return {
    id: `full-width-tab-${index}`,
    "aria-controls": `full-width-tabpanel-${index}`,
  };
}

const techStacks = [
  { icon: "html.svg", language: "HTML" },
  { icon: "css.svg", language: "CSS" },
  { icon: "javascript.svg", language: "JavaScript" },
  { icon: "tailwind.svg", language: "Tailwind CSS" },
  { icon: "reactjs.svg", language: "ReactJS" },
  { icon: "vite.svg", language: "Vite" },
  { icon: "nodejs.svg", language: "Node JS" },
  { icon: "bootstrap.svg", language: "Bootstrap" },
  { icon: "firebase.svg", language: "Firebase" },
  { icon: "MUI.svg", language: "Material UI" },
  { icon: "vercel.svg", language: "Vercel" },
  { icon: "SweetAlert.svg", language: "SweetAlert2" },
];

export default function FullWidthTabs() {
  const theme = useTheme();
  const [value, setValue] = useState(0);
  const [projects, setProjects] = useState(DEFAULT_PROJECTS);
  const [certificates, setCertificates] = useState([]);
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [showAllCertificates, setShowAllCertificates] = useState(false);
  const [isMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth < 768 : false
  );
  const initialItems = isMobile ? 4 : 6;

  const fetchData = useCallback(async () => {
    try {
      const [projectsResponse, certificatesResponse] = await Promise.all([
        supabase.from("projects").select("*").order("id", { ascending: false }),
        supabase.from("certificates").select("*").order("id", { ascending: false }),
      ]);

      if (projectsResponse.error) throw projectsResponse.error;
      if (certificatesResponse.error) throw certificatesResponse.error;

      const projectData =
        projectsResponse.data && projectsResponse.data.length > 0
          ? projectsResponse.data
          : DEFAULT_PROJECTS;
      const certificateData = certificatesResponse.data || [];

      setProjects(projectData);
      setCertificates(certificateData);

      localStorage.setItem("projects", JSON.stringify(projectData));
      localStorage.setItem("certificates", JSON.stringify(certificateData));

      window.dispatchEvent(new Event("portfolioDataUpdated"));
    } catch (error) {
      console.warn("Using default showcase data:", error.message);
      const cachedProjects = localStorage.getItem("projects");
      if (!cachedProjects || JSON.parse(cachedProjects).length === 0) {
        setProjects(DEFAULT_PROJECTS);
        localStorage.setItem("projects", JSON.stringify(DEFAULT_PROJECTS));
      }
      window.dispatchEvent(new Event("portfolioDataUpdated"));
    }
  }, []);

  useEffect(() => {
    const cachedProjects = localStorage.getItem("projects");
    const cachedCertificates = localStorage.getItem("certificates");

    if (cachedProjects) {
      const parsed = JSON.parse(cachedProjects);
      setProjects(parsed.length > 0 ? parsed : DEFAULT_PROJECTS);
    } else {
      localStorage.setItem("projects", JSON.stringify(DEFAULT_PROJECTS));
    }

    if (cachedCertificates) {
      setCertificates(JSON.parse(cachedCertificates));
    }

    fetchData();
  }, [fetchData]);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const toggleShowMore = useCallback((type) => {
    if (type === "projects") {
      setShowAllProjects((prev) => !prev);
    } else {
      setShowAllCertificates((prev) => !prev);
    }
  }, []);

  const displayedProjects = showAllProjects ? projects : projects.slice(0, initialItems);
  const displayedCertificates = showAllCertificates
    ? certificates
    : certificates.slice(0, initialItems);

  return (
    <div
      className="md:px-[10%] px-[5%] w-full sm:mt-0 mt-[3rem] bg-transparent overflow-hidden"
      id="Portofolio"
    >
      <div className="text-center pb-10" data-aos="fade-up" data-aos-duration="900">
        <h2 className="font-display inline-block text-3xl md:text-5xl font-bold text-center mx-auto text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-cyan-300 to-emerald-400">
          Portfolio Showcase
        </h2>
        <p className="text-slate-400 max-w-2xl mx-auto text-sm md:text-base mt-2.5">
          Jelajahi karya proyek, sertifikasi, dan teknologi modern yang digunakan dalam membangun solusi digital yang segar.
        </p>
      </div>

      <Box sx={{ width: "100%" }}>
        <AppBar
          position="static"
          elevation={0}
          sx={{
            bgcolor: "transparent",
            border: "1px solid rgba(255, 255, 255, 0.1)",
            borderRadius: "20px",
            position: "relative",
            overflow: "hidden",
            "&::before": {
              content: '""',
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background:
                "linear-gradient(180deg, rgba(14, 165, 233, 0.06) 0%, rgba(16, 185, 129, 0.04) 100%)",
              backdropFilter: "blur(12px)",
              zIndex: 0,
            },
          }}
          className="md:px-4"
        >
          <Tabs
            value={value}
            onChange={handleChange}
            textColor="inherit"
            indicatorColor="primary"
            variant="fullWidth"
            sx={{
              minHeight: "70px",
              "& .MuiTab-root": {
                fontSize: { xs: "0.85rem", md: "1rem" },
                fontWeight: "600",
                color: "#94a3b8",
                textTransform: "none",
                transition: "all 0.35s cubic-bezier(0.4, 0, 0.2, 1)",
                padding: "16px 0",
                zIndex: 1,
                margin: "8px",
                borderRadius: "14px",
                "&:hover": {
                  color: "#ffffff",
                  backgroundColor: "rgba(56, 189, 248, 0.1)",
                  transform: "translateY(-2px)",
                  "& .lucide": {
                    transform: "scale(1.1) rotate(5deg)",
                  },
                },
                "&.Mui-selected": {
                  color: "#fff",
                  background:
                    "linear-gradient(135deg, rgba(14, 165, 233, 0.24), rgba(16, 185, 129, 0.2))",
                  border: "1px solid rgba(56, 189, 248, 0.25)",
                  boxShadow: "0 4px 16px -3px rgba(14, 165, 233, 0.2)",
                  "& .lucide": {
                    color: "#38bdf8",
                  },
                },
              },
              "& .MuiTabs-indicator": {
                height: 0,
              },
              "& .MuiTabs-flexContainer": {
                gap: "8px",
              },
            }}
          >
            <Tab
              icon={<Code className="mb-1.5 w-5 h-5 transition-all duration-300" />}
              label="Projects"
              {...a11yProps(0)}
            />
            <Tab
              icon={<Award className="mb-1.5 w-5 h-5 transition-all duration-300" />}
              label="Certificates"
              {...a11yProps(1)}
            />
            <Tab
              icon={<Boxes className="mb-1.5 w-5 h-5 transition-all duration-300" />}
              label="Tech Stack"
              {...a11yProps(2)}
            />
          </Tabs>
        </AppBar>

        <SwipeableViews
          axis={theme.direction === "rtl" ? "x-reverse" : "x"}
          index={value}
          onChangeIndex={setValue}
        >
          <TabPanel value={value} index={0} dir={theme.direction}>
            <div className="container mx-auto flex justify-center items-center overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 2xl:grid-cols-3 gap-5 w-full">
                {displayedProjects.map((project, index) => (
                  <div
                    key={project.id || index}
                    data-aos={
                      index % 3 === 0
                        ? "fade-up-right"
                        : index % 3 === 1
                        ? "fade-up"
                        : "fade-up-left"
                    }
                    data-aos-duration="900"
                  >
                    <CardProject
                      Img={project.Img}
                      Title={project.Title}
                      Description={project.Description}
                      Link={project.Link}
                      id={project.id}
                    />
                  </div>
                ))}
              </div>
            </div>
            {projects.length > initialItems && (
              <div className="mt-6 w-full flex justify-start">
                <ToggleButton
                  onClick={() => toggleShowMore("projects")}
                  isShowingMore={showAllProjects}
                />
              </div>
            )}
          </TabPanel>

          <TabPanel value={value} index={1} dir={theme.direction}>
            <div className="container mx-auto flex justify-center items-center overflow-hidden">
              {displayedCertificates.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-3 md:gap-5 gap-4 w-full">
                  {displayedCertificates.map((certificate, index) => (
                    <div
                      key={certificate.id || index}
                      data-aos={
                        index % 3 === 0
                          ? "fade-up-right"
                          : index % 3 === 1
                          ? "fade-up"
                          : "fade-up-left"
                      }
                      data-aos-duration="900"
                    >
                      <Certificate ImgSertif={certificate.Img} />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="w-full py-14 px-6 rounded-2xl bg-slate-900/50 border border-white/10 text-center">
                  <Award className="w-10 h-10 text-sky-400 mx-auto mb-3 opacity-80" />
                  <h3 className="text-white font-semibold text-base sm:text-lg">
                    Koleksi Sertifikat
                  </h3>
                  <p className="text-slate-400 text-sm mt-1 max-w-md mx-auto">
                    Belum ada sertifikat yang ditambahkan ke database. Bagian ini siap menampilkan sertifikat terbaru Anda.
                  </p>
                </div>
              )}
            </div>
            {certificates.length > initialItems && (
              <div className="mt-6 w-full flex justify-start">
                <ToggleButton
                  onClick={() => toggleShowMore("certificates")}
                  isShowingMore={showAllCertificates}
                />
              </div>
            )}
          </TabPanel>

          <TabPanel value={value} index={2} dir={theme.direction}>
            <div className="container mx-auto flex justify-center items-center overflow-hidden pb-[5%]">
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 lg:gap-6 gap-4 w-full">
                {techStacks.map((stack, index) => (
                  <div
                    key={index}
                    data-aos="fade-up"
                    data-aos-duration="800"
                  >
                    <TechStackIcon
                      TechStackIcon={stack.icon}
                      Language={stack.language}
                    />
                  </div>
                ))}
              </div>
            </div>
          </TabPanel>
        </SwipeableViews>
      </Box>
    </div>
  );
}
