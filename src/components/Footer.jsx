const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 px-[5%]">
      <div className="max-w-7xl mx-auto">
        <hr className="my-4 border-white/10" />
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 pb-6 text-xs sm:text-sm text-slate-400">
          <span>
            © {currentYear}{" "}
            <span className="font-medium text-slate-200">
              Tri Jaka Kurniawan
            </span>
            . All Rights Reserved.
          </span>
          <span className="text-slate-500">
            Sumatera Barat, Indonesia
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;