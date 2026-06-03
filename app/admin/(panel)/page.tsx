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

  const cards = [
    { icon: "🏠", val: stats.properties, label: "Total Properties" },
    { icon: "👥", val: stats.clients, label: "Total Clients" },
    { icon: "📩", val: stats.inquiries, label: "Inquiries" },
    { icon: "💰", val: "₦85M", label: "Total Sales" },
  ];

  return (
    <>
      <AdminHeader title="Dashboard">
        <AddPropertyDialog />
      </AdminHeader>

      <div className="mb-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c) => (
          <div
            key={c.label}
            className="relative overflow-hidden rounded-md border border-white/5 bg-card p-7"
          >
            <div className="mb-3 text-2xl opacity-70">{c.icon}</div>
            <div className="font-display text-4xl text-primary">{c.val}</div>
            <div className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">
              {c.label}
            </div>
          </div>
        ))}
      </div>

      <div className="overflow-hidden rounded-md border border-white/5 bg-card">
        <div className="flex items-center justify-between border-b border-white/5 px-6 py-5">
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
