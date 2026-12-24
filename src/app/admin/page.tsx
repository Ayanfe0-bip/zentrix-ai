
import Link from "next/link";
import { requireAdmin } from "@/lib/admin/auth";

const modules = [
  {
    title: "AI Configuration",
    description: "Manage assistant behaviour and response settings.",
    href: "/admin/configuration",
    active: true,
  },
  {
    title: "System Instructions",
    description: "Control the core instructions used by ZENTRIX AI.",
    href: "/admin/instructions",
    active: true,
  },
  {
    title: "Knowledge Base",
    description: "Manage information available to the assistant.",
    active: false,
  },
  {
    title: "Models & Providers",
    description: "Manage model configuration and provider settings.",
    active: false,
  },
  {
    title: "Research Settings",
    description: "Configure research and information retrieval.",
    active: false,
  },
  {
    title: "Users & Access",
    description: "Manage administrator roles and user access.",
    active: false,
  },
  {
    title: "Analytics",
    description: "Monitor platform activity and usage.",
    active: false,
  },
  {
    title: "System Logs",
    description: "Review administrative activity and system events.",
    active: false,
  },
  {
    title: "Security",
    description: "Review access controls and security settings.",
    active: false,
  },
];

export default async function AdminPage() {
  const admin = await requireAdmin();

  return (
    <main className="min-h-screen bg-[#090909] text-white">
      <header className="border-b border-white/10 px-6 py-5">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-wide">
              ZENTRIX <span className="text-emerald-400">CONTROL</span>
            </h1>
            <p className="mt-1 text-sm text-gray-400">
              Administration and system management
            </p>
          </div>

          <div className="text-right">
            <p className="text-sm font-medium">{admin.user.email}</p>
            <p className="text-xs uppercase tracking-wider text-emerald-400">
              {admin.role.replace("_", " ")}
            </p>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-6 py-10">
        <div className="mb-8">
          <h2 className="text-3xl font-bold">Admin Dashboard</h2>
          <p className="mt-2 text-gray-400">
            Manage ZENTRIX AI configuration, knowledge, users and system
            operations from one secure control centre.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {modules.map((item) => {
            const card = (
              <div
                className={`h-full rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition ${
                  item.active
                    ? "hover:border-emerald-400/40 hover:bg-white/[0.06]"
                    : "opacity-60"
                }`}
              >
                <h3 className="text-lg font-semibold">{item.title}</h3>

                <p className="mt-3 text-sm leading-6 text-gray-400">
                  {item.description}
                </p>

                <p className="mt-5 text-xs text-emerald-400">
                  {item.active ? "OPEN MODULE →" : "MODULE PLANNED"}
                </p>
              </div>
            );

            return item.active && item.href ? (
              <Link
                key={item.title}
                href={item.href}
                className="block rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                aria-label={`Open ${item.title}`}
              >
                {card}
              </Link>
            ) : (
              <div key={item.title}>{card}</div>
            );
          })}
        </div>

        <div className="mt-10 rounded-2xl border border-emerald-400/20 bg-emerald-400/[0.05] p-6">
          <p className="text-sm font-semibold text-emerald-400">
            AUTHENTICATED ADMIN SESSION
          </p>
          <p className="mt-2 text-sm text-gray-300">
            Your administrator identity has been verified through Supabase.
            Additional management modules will be connected progressively.
          </p>
        </div>
      </section>
    </main>
  );
}
