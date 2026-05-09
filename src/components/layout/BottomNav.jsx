import { cn } from "../../utils/cn";

const NavItem = ({ icon, label, active }) => (
  <div
    className={cn(
      "flex flex-col items-center justify-center px-4 py-1 transition-all cursor-pointer",
      active ? "text-primary bg-primary-container/10 rounded-full scale-95" : "text-on-surface-variant hover:text-primary"
    )}
  >
    <span className={cn("material-symbols-outlined mb-1", active && "fill-1")}>
      {icon}
    </span>
    <span className="font-label-sm text-label-sm">{label}</span>
  </div>
);

const BottomNav = () => {
  return (
    <nav className="fixed bottom-0 w-full z-50 md:hidden bg-surface-container-lowest/80 backdrop-blur-xl border-t border-outline-variant flex justify-around items-center px-gutter py-2 pb-safe">
      <NavItem icon="explore" label="Explore" />
      <NavItem icon="settings_input_component" label="Specs" />
      <NavItem icon="monitor_heart" label="Health" />
      <NavItem icon="shopping_cart" label="Buy Now" active />
    </nav>
  );
};

export default BottomNav;
