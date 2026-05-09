const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="hidden md:flex flex-col md:flex-row justify-between items-center px-safe-margin py-stack-lg gap-stack-md w-full bg-surface-dim border-t border-outline-variant max-w-7xl mx-auto">
      <div className="font-body-md text-body-md text-on-surface-variant uppercase tracking-wider">
        © {currentYear} EMERALD PRECISION. ENGINEERED FOR PERFORMANCE.
      </div>
      <div className="flex gap-6">
        {["Privacy", "Terms", "Support", "Global Fleet"].map((link) => (
          <a
            key={link}
            href="#"
            className="font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors"
          >
            {link}
          </a>
        ))}
      </div>
    </footer>
  );
};

export default Footer;
