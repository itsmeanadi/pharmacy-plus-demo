"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LayoutDashboard, Pill, PlusCircle, ExternalLink, LogOut } from "lucide-react";
import { pharmacy } from "@/lib/pharmacy";

const links = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Manage Medicines", href: "/admin/medicines", icon: Pill },
  { label: "Add Medicine", href: "/admin/medicines/new", icon: PlusCircle },
];

export function AdminSidebar({ email }: { email: string | null }) {
  const pathname = usePathname();
  const router = useRouter();

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <aside className="border-b border-slate-200 bg-white lg:min-h-screen lg:w-64 lg:shrink-0 lg:border-r lg:border-b-0">
      <div className="flex h-full flex-col justify-between p-4 sm:p-5">
        <div>
          <Link href="/admin" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-700 text-white">
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                <rect x="9.5" y="4" width="5" height="16" rx="1.2" />
                <rect x="4" y="9.5" width="16" height="5" rx="1.2" />
              </svg>
            </span>
            <div className="leading-tight">
              <span className="block text-sm font-bold text-slate-900">
                {pharmacy.name}
              </span>
              <span className="block text-[11px] font-semibold text-teal-700">
                Staff Admin
              </span>
            </div>
          </Link>

          <nav className="mt-6 flex flex-wrap gap-1.5 lg:flex-col">
            {links.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`inline-flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                    active
                      ? "bg-teal-700 text-white"
                      : "text-slate-600 hover:bg-stone-100 hover:text-slate-900"
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="mt-6 space-y-2 border-t border-slate-200 pt-4">
          {email && (
            <p className="truncate px-2 text-xs text-slate-500">
              Signed in as <span className="font-semibold text-slate-700">{email}</span>
            </p>
          )}
          <Link
            href="/"
            className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-stone-100 hover:text-teal-700"
          >
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            <span>View Public Website</span>
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-50"
          >
            <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>
    </aside>
  );
}
