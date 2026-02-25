import { Link, Outlet, useLocation } from "react-router";
import { Home, Building2, User } from "lucide-react";

export function Layout() {
  const location = useLocation();

  const navItems = [
    { path: "/", icon: Home, label: "Главная" },
    { path: "/dormitories", icon: Building2, label: "Все общежития" },
    { path: "/profile", icon: User, label: "Профиль" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-blue-600 to-cyan-500">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-white/5 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2">
              <div className="rounded-xl border border-white/20 bg-white/10 p-2 backdrop-blur-lg">
                <Building2 className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold text-white">
                Рейтинг Общежитий
              </span>
            </Link>

            <nav className="flex gap-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center gap-2 rounded-xl border px-4 py-2 transition-all ${
                      isActive
                        ? "border-white/30 bg-white/20 text-white shadow-lg backdrop-blur-lg"
                        : "border-white/10 bg-white/5 text-white/70 backdrop-blur-lg hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    <span className="hidden font-medium sm:inline">
                      {item.label}
                    </span>
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-8">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="mt-16 border-t border-white/10 bg-white/5 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-4 py-8">
          <p className="text-center text-white/60">
            © 2026 Рейтинг Общежитий. Все права защищены.
          </p>
        </div>
      </footer>
    </div>
  );
}
