import Image from "next/image";
import Link from "next/link";
import { mockProperties } from "@/lib/mock-data";
import PropertyCard from "@/components/PropertyCard";
import AppShell from "@/components/AppShell";

export const metadata = {
  title: "Dashboard",
  description: "Your property investment dashboard",
};

export default function DashboardPage() {
  return (
    <AppShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="mt-1 text-muted-foreground">
            Welcome back. Here's what's happening with your portfolio.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Properties Tracked", value: "24" },
            { label: "Active Deals", value: "8" },
            { label: "Favorites", value: "2" },
            { label: "Portfolio Value", value: "$3.2M" },
          ].map((item) => (
            <div key={item.label} className="rounded-xl border bg-card p-5">
              <p className="text-sm text-muted-foreground">{item.label}</p>
              <p className="mt-2 text-2xl font-bold">{item.value}</p>
            </div>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-xl border bg-card">
            <div className="border-b px-4 py-3">
              <h2 className="text-lg font-semibold">Recent Activity</h2>
            </div>
            <ul className="divide-y text-sm">
              {[
                { what: "Saved bungalow", when: "2 hours ago" },
                { what: "Viewed estimate for #882", when: "1 day ago" },
                { what: "Created new deal", when: "3 days ago" },
              ].map((item) => (
                <li key={item.what} className="flex items-center justify-between px-4 py-3">
                  <span>{item.what}</span>
                  <span className="text-muted-foreground">{item.when}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border bg-card">
            <div className="border-b px-4 py-3">
              <h2 className="text-lg font-semibold">Top Opportunities</h2>
            </div>
            <div className="divide-y">
              {mockProperties.slice(0, 2).map((p) => (
                <PropertyCard key={p.id} property={p} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
