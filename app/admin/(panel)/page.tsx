import { Banknote, Home, Inbox, Users, type LucideIcon } from "lucide-react";
import { AddPropertyDialog } from "@/components/admin/add-property-dialog";
import { PropertyTable } from "@/components/admin/property-table";
import { AdminHeader } from "@/components/admin/status-badge";
import { getAdminStats, getProperties } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const [stats, properties] = await Promise.all([
    getAdminStats(),
    getProperties(),
  ]);

  const cards: { icon: LucideIcon; val: string | number; label: string }[] = [
    { icon: Home, val: stats.properties, label: "Total Properties" },
    { icon: Users, val: stats.clients, label: "Total Clients" },
    { icon: Inbox, val: stats.inquiries, label: "Inquiries" },
    { icon: Banknote, val: "₦85M", label: "Total Sales" },
  ];

  return (
    <>
      <AdminHeader title="Dashboard">
        <AddPropertyDialog />
      </AdminHeader>

      <div className="mb-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c) => {
          const Icon = c.icon;
          return (
            <div
              key={c.label}
              className="relative overflow-hidden rounded-md border border-border bg-card p-7"
            >
              <Icon className="mb-3 size-6 text-primary/70" />
              <div className="font-display text-4xl text-primary">{c.val}</div>
              <div className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">
                {c.label}
              </div>
            </div>
          );
        })}
      </div>

      <div className="overflow-hidden rounded-md border border-border bg-card">
        <div className="flex items-center justify-between border-b border-border px-6 py-5">
          <h3 className="font-heading text-xl font-semibold">
            Recent Properties
          </h3>
          <AddPropertyDialog />
        </div>
        <PropertyTable properties={properties} />
      </div>
    </>
  );
}

