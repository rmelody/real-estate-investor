import Link from "next/link";
import { Building2, Calculator, ChevronLeft, Heart, LayoutDashboard, Kanban } from "lucide-react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const navItems = [
    { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
    { href: "/properties", label: "Properties", icon: Building2 },
    { href: "/favorites", label: "Favorites", icon: Heart },
  ];

  return (
    <div className="mx-auto max-w-7xl">
      <div className="mb-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
        >
          <ChevronLeft className="h-4 w-4" /> Home
        </Link>
      </div>
      <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
        <aside className="hidden rounded-xl border bg-card p-4 lg:block">
          <div className="mb-6">
            <h1 className="text-lg font-bold">Propwise</h1>
          </div>
          <nav className="space-y-1 text-sm">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-3 rounded-md px-3 py-2 text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </Link>
            ))}
            <Link
              href="/"
              className="mt-4 flex items-center gap-2 border-t pt-3 text-muted-foreground"
            >
              <span>Return to site</span>
            </Link>
          </nav>
        </aside>
        <div className="min-w-0">{children}</div>
      </div>
    </div>
  );
}
