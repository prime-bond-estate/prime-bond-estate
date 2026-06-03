import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { AdminHeader, StatusBadge } from "@/components/admin/status-badge";
import { getInquiries } from "@/lib/queries";

export const dynamic = "force-dynamic";

const th = "text-[10px] uppercase tracking-[0.15em] text-muted-foreground";

export default async function AdminInquiriesPage() {
  const inquiries = await getInquiries();
  return (
    <>
      <AdminHeader title="Inquiries" />
      <div className="overflow-hidden rounded-md border border-white/5 bg-card">
        {inquiries.length === 0 ? (
          <p className="p-8 text-sm text-muted-foreground">
            No inquiries yet. Submissions from the property and contact forms
            will appear here.
          </p>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className={`px-5 ${th}`}>Name</TableHead>
                <TableHead className={th}>Contact</TableHead>
                <TableHead className={th}>Property</TableHead>
                <TableHead className={th}>Date</TableHead>
                <TableHead className={th}>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {inquiries.map((i) => (
                <TableRow key={i.id}>
                  <TableCell className="px-5 font-semibold">{i.name}</TableCell>
                  <TableCell className="text-muted-foreground">
                    {i.phone || i.email || "—"}
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {i.property_name || "—"}
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {new Date(i.created_at).toLocaleDateString()}
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={i.status} />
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
