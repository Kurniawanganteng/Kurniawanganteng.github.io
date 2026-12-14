import React from "react";
import { Link } from "react-router-dom";
import { ExternalLink, ArrowRight } from "lucide-react";
import { toSlug } from "../utils/slug";

const CardProject = ({ Img, Title, Description, Link: ProjectLink, id }) => {
  const handleLiveDemo = (e) => {
    if (!ProjectLink) {
      console.log("ProjectLink kosong");
      e.preventDefault();
      alert("Live demo link is not available");
    }
  };

  const handleDetails = (e) => {
    if (!id) {
      console.log("ID kosong");
      e.preventDefault();
      alert("Project details are not available");
    }
  };

  const isInternalLink = ProjectLink && ProjectLink.startsWith("#");

  return (
    <div className="group relative w-full h-full">
      <div className="relative h-full overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-lg border border-white/10 shadow-2xl transition-all duration-300 hover:shadow-sky-500/15 hover:border-sky-400/35">
        <div className="absolute inset-0 bg-gradient-to-br from-sky-500/10 via-cyan-500/5 to-emerald-500/10 opacity-40 group-hover:opacity-70 transition-opacity duration-300"></div>

        <div className="relative p-5 z-10 flex flex-col h-full">
          <div className="relative overflow-hidden rounded-xl border border-white/10">
            <img
              src={Img}
              alt={Title}
              className="w-full h-full object-cover aspect-[16/9] transform group-hover:scale-105 transition-transform duration-500"
            />
          </div>

          <div className="mt-4 space-y-3 flex-1 flex flex-col justify-between">
            <div className="space-y-2">
              <h3 className="font-display text-xl font-semibold bg-gradient-to-r from-white via-sky-200 to-emerald-200 bg-clip-text text-transparent">
                {Title}
              </h3>

              <p className="text-slate-300/85 text-sm leading-relaxed line-clamp-2">
                {Description}
              </p>
            </div>

            <div className="pt-4 flex items-center justify-between">
              {ProjectLink ? (
                <a
                  href={ProjectLink || "#"}
                  target={isInternalLink ? undefined : "_blank"}
                  rel={isInternalLink ? undefined : "noopener noreferrer"}
                  onClick={handleLiveDemo}
                  className="inline-flex items-center space-x-2 text-sky-400 hover:text-emerald-300 transition-colors duration-200"
                >
                  <span className="text-sm font-medium">Preview</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              ) : (
                <span className="text-slate-500 text-sm">
                  Demo Not Available
                </span>
              )}

              {id ? (
                <Link
                  to={`/project/${toSlug(Title)}`}
                  onClick={handleDetails}
                  className="inline-flex items-center space-x-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-sky-500/15 border border-white/10 hover:border-sky-400/30 text-white/90 transition-all duration-200 hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-sky-400/50"
                >
                  <span className="text-sm font-medium">Details</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              ) : (
                <span className="text-slate-500 text-sm">
                  Details Not Available
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardProject;
