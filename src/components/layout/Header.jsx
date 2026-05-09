
const Header = () => {
  return (
    <header className="fixed top-0 w-full z-50 bg-surface/60 backdrop-blur-md border-b border-outline-variant">
      <div className="flex justify-between items-center px-safe-margin w-full h-14 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary">precision_manufacturing</span>
        </div>
        <span className="font-headline-md text-headline-md font-bold tracking-tighter text-primary">
          EMERALD PRECISION
        </span>
        <button className="text-primary hover:text-primary-fixed-dim transition-colors duration-200">
          <span className="material-symbols-outlined">shopping_bag</span>
        </button>
      </div>
    </header>
  );
};

export default Header;
