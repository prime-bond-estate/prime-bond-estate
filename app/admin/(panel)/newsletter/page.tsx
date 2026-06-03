import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { AdminHeader, StatusBadge } from "@/components/admin/status-badge";
import { getNewsletterSubscribers } from "@/lib/queries";

export const dynamic = "force-dynamic";

const th = "text-[10px] uppercase tracking-[0.15em] text-muted-foreground";

export default async function AdminNewsletterPage() {
  const subs = await getNewsletterSubscribers();
  return (
    <>
      <AdminHeader title="Newsletter Subscribers" />
      <div className="overflow-hidden rounded-md border border-white/5 bg-card">
        {subs.length === 0 ? (
          <p className="p-8 text-sm text-muted-foreground">
            No subscribers yet.
          </p>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className={`px-5 ${th}`}>Email</TableHead>
                <TableHead className={th}>Date Subscribed</TableHead>
                <TableHead className={th}>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {subs.map((s) => (
                <TableRow key={s.id}>
                  <TableCell className="px-5 font-semibold">{s.email}</TableCell>
                  <TableCell className="text-muted-foreground">
                    {new Date(s.created_at).toLocaleDateString()}
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={s.status} />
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
