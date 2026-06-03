import { AddPropertyDialog } from "@/components/admin/add-property-dialog";
import { PropertyTable } from "@/components/admin/property-table";
import { AdminHeader } from "@/components/admin/status-badge";
import { getProperties } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function AdminPropertiesPage() {
  const properties = await getProperties();
  return (
    <>
      <AdminHeader title="All Properties">
        <AddPropertyDialog />
      </AdminHeader>
      <div className="overflow-hidden rounded-md border border-border bg-card">
        <PropertyTable properties={properties} />
      </div>
    </>
  );
}

