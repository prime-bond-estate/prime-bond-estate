import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { AdminHeader, StatusBadge } from "@/components/admin/status-badge";
import { getClients } from "@/lib/queries";

export const dynamic = "force-dynamic";

const th = "text-[10px] uppercase tracking-[0.15em] text-muted-foreground";

export default async function AdminClientsPage() {
  const clients = await getClients();
  return (
    <>
      <AdminHeader title="Clients" />
      <div className="overflow-hidden rounded-md border border-border bg-card">
        {clients.length === 0 ? (
          <p className="p-8 text-sm text-muted-foreground">No clients yet.</p>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className={`px-5 ${th}`}>Name</TableHead>
                <TableHead className={th}>Phone</TableHead>
                <TableHead className={th}>Property</TableHead>
                <TableHead className={th}>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {clients.map((c) => (
                <TableRow key={c.id}>
                  <TableCell className="px-5 font-semibold">{c.name}</TableCell>
                  <TableCell className="text-muted-foreground">
                    {c.phone || "—"}
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {c.property_name || "—"}
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={c.status} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </div>
    </>
  );
}

