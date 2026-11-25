import { NavigationLinks } from "./navigation-links";

export function MobileNavigation() {
  return (
    <nav aria-label="Navegação móvel" className="grid grid-cols-4 gap-1 border-b border-white/10 px-4 py-2 sm:grid-cols-8 lg:hidden">
      <NavigationLinks compact />
    </nav>
  );
}
