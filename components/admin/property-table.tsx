import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { DeletePropertyButton } from "@/components/admin/property-actions";
import { StatusBadge } from "@/components/admin/status-badge";
import type { Property } from "@/lib/types";

const th =
  "text-[10px] uppercase tracking-[0.15em] text-muted-foreground";

export function PropertyTable({ properties }: { properties: Property[] }) {
  if (properties.length === 0) {
    return (
      <p className="p-8 text-sm text-muted-foreground">
        No properties yet. Connect your Supabase database (see README) or add
        one with the button above.
      </p>
    );
  }
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className={`px-5 ${th}`}>Property</TableHead>
          <TableHead className={th}>Category</TableHead>
          <TableHead className={th}>Price</TableHead>
          <TableHead className={th}>Location</TableHead>
          <TableHead className={th}>Status</TableHead>
          <TableHead className={th}>Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {properties.map((p) => (
          <TableRow key={p.id}>
            <TableCell className="px-5 font-semibold">{p.name}</TableCell>
            <TableCell className="text-muted-foreground">
              {p.cat_label}
            </TableCell>
            <TableCell className="text-primary">{p.price}</TableCell>
            <TableCell className="text-muted-foreground">{p.location}</TableCell>
            <TableCell>
              <StatusBadge status={p.status} />
            </TableCell>
            <TableCell>
              <DeletePropertyButton id={p.id} name={p.name} />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
